"""A diák programjának futtatása és ellenőrzése a Pyodide-ban. A gyakorlófeladatok „Ellenőrzés” blokkja ezt a test függvényt hívja."""
import ast
import builtins
import importlib
import io
import json
import math
import os
import random
import shutil
import sys
import traceback

WORK = "/work"
MAX_OUTPUT = 60_000
MISSING = object()


class NeedInput(BaseException):
    """A program több bemenetet kér, mint amennyi van."""


class TooMuchOutput(BaseException):
    pass


class Failed(Exception):
    """Az ellenőrzés talált eltérést."""

    def __init__(self, message, expected=None, actual=None):
        super().__init__(message)
        self.details = {"message": message, "expected": expected, "actual": actual}


class Screen(io.TextIOBase):
    """A kiírt szöveg, a bekérő szövegek és a begépelt sorok külön jelölve, sorrendben."""

    def __init__(self):
        self.parts = []
        self.size = 0

    def add(self, kind, text):
        self.size += len(text)
        if self.size > MAX_OUTPUT:
            raise TooMuchOutput()
        if self.parts and self.parts[-1][0] == kind:
            self.parts[-1][1] += text
        else:
            self.parts.append([kind, text])

    def writable(self):
        return True

    def write(self, text):
        self.add("out", str(text))
        return len(text)

    @property
    def text(self):
        return "".join(text for kind, text in self.parts if kind == "out")


HINTS = {
    "NameError": "Ilyen nevet a program ezen a pontján még nem ismer. Elírtad, vagy később adsz neki értéket?",
    "SyntaxError": "A Python ezt a sort nem érti. Nézd meg a zárójeleket, az idézőjeleket és a sor végi kettőspontot, az előző sorban is.",
    "IndentationError": "A behúzással van baj: az egy blokkba tartozó sorok egyforma mélyen kezdődnek.",
    "TabError": "A behúzásban tabulátor és szóköz keveredik.",
    "TypeError": "Nem egymáshoz illő típusok. Az input() mindig szöveget ad: számoláshoz int() vagy float() kell.",
    "ValueError": "Az érték típusa jó, a tartalma nem: például az int() nem tud számot csinálni ebből a szövegből.",
    "ZeroDivisionError": "Nullával osztasz.",
    "IndexError": "Nincs ennyiedik elem. Az első elem indexe 0.",
    "KeyError": "Ilyen kulcs nincs a szótárban.",
    "AttributeError": "Ennek az értéknek nincs ilyen metódusa vagy mezője.",
    "FileNotFoundError": "Nincs ilyen nevű fájl a program mellett.",
    "UnboundLocalError": "A függvény saját változóként kezeli ezt a nevet, de még nem kapott benne értéket.",
    "RecursionError": "A függvény vég nélkül önmagát hívja.",
    "ModuleNotFoundError": "Ez a modul nincs meg itt.",
    "EOFError": "Elfogyott a bemenet.",
}


def describe_error(error):
    line = None
    if isinstance(error, SyntaxError):
        line = error.lineno if error.filename == "main.py" else None
        message = error.msg
    else:
        message = str(error)
        for frame in traceback.extract_tb(error.__traceback__):
            if frame.filename == "main.py":
                line = frame.lineno
    kind = type(error).__name__
    hint = next((HINTS[c.__name__] for c in type(error).__mro__ if c.__name__ in HINTS), "")
    return {"type": kind, "message": message, "line": line, "hint": hint}


def clean_work(files):
    os.makedirs(WORK, exist_ok=True)
    os.chdir(WORK)
    for entry in os.scandir(WORK):
        shutil.rmtree(entry) if entry.is_dir() else os.remove(entry)
    for name, text in files.items():
        os.makedirs(os.path.dirname(os.path.join(WORK, name)), exist_ok=True)
        with open(name, "w", encoding="utf-8", newline="") as file:
            file.write(text)
    for name, module in list(sys.modules.items()):
        if (getattr(module, "__file__", None) or "").startswith(WORK):
            del sys.modules[name]
    importlib.invalidate_caches()
    if WORK not in sys.path:
        sys.path.insert(0, WORK)


class Program:
    """A diák programjának egy futása."""

    def __init__(self, source, inputs=(), files=None, seed=1):
        self.source = source
        self.inputs = [str(x) for x in inputs]
        self.used = 0
        self.screen = Screen()
        self.names = {"__name__": "__main__", "__builtins__": builtins}
        self.error = None
        self.need_input = False
        clean_work(files or {})
        random.seed(seed)
        self.guard(lambda: exec(compile(source, "main.py", "exec"), self.names))

    def ask(self, prompt=""):
        self.screen.add("prompt", str(prompt))
        if self.used >= len(self.inputs):
            self.need_input = True
            raise NeedInput()
        line = self.inputs[self.used]
        self.used += 1
        self.screen.add("input", line + "\n")
        return line

    def guard(self, action):
        """Lefuttat valamit a program kimenetével és bemenetével; a program hibáját elteszi."""
        old = sys.stdout, sys.stderr, builtins.input
        sys.stdout = sys.stderr = self.screen
        builtins.input = self.ask
        try:
            return action()
        except NeedInput:
            pass
        except SystemExit:
            pass
        except TooMuchOutput:
            self.error = {"type": "", "message": "A program túl sokat írt ki, ezért leállítottam.", "line": None, "hint": "Nem végtelen ciklus?"}
        except BaseException as error:
            self.error = describe_error(error)
        finally:
            sys.stdout, sys.stderr, builtins.input = old

    @property
    def output(self):
        return self.screen.text

    @property
    def lines(self):
        return normalize(self.output).split("\n")

    def __getitem__(self, name):
        if name not in self.names:
            raise Failed(f"Nincs „{name}” nevű változó vagy függvény a programban.")
        return self.names[name]

    def eval(self, expression):
        """Egy kifejezés értéke a diák programjában. A kiírt szöveg ilyenkor elölről kezdődik."""
        for node in ast.walk(ast.parse(expression)):
            if isinstance(node, ast.Name) and node.id not in self.names and not hasattr(builtins, node.id):
                raise Failed(f"Nincs „{node.id}” nevű változó, függvény vagy osztály a programban.")
        self.screen = Screen()
        result = self.guard(lambda: eval(compile(expression, "<ellenőrzés>", "eval"), self.names))
        self.check_error(f"{expression} hívásakor ")
        return result

    def check_error(self, when=""):
        if self.error:
            e = self.error
            place = f" ({e['line']}. sor)" if e["line"] else ""
            failed = Failed(f"{when}A program hibával leállt{place}: {e['type']}: {e['message']}".replace(": : ", ": "))
            failed.details["crash"] = None if when else e
            raise failed


def normalize_newlines(text):
    return None if text is None else text.replace("\r\n", "\n")


def normalize(text):
    return "\n".join(line.rstrip() for line in str(text).replace("\r\n", "\n").split("\n")).strip("\n")


def dedent_expected(text):
    import textwrap
    return normalize(textwrap.dedent(str(text)))


def same(a, b):
    if isinstance(a, bool) != isinstance(b, bool):
        return False
    if isinstance(a, float) or isinstance(b, float):
        return isinstance(a, (int, float)) and isinstance(b, (int, float)) and math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)
    if isinstance(a, (list, tuple)) and type(a) is type(b):
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(same(a[k], b[k]) for k in a)
    return type(a) is type(b) and a == b or (a is None and b is None)


def fail(message, expected=None, actual=None):
    raise Failed(message, expected, actual)


def compare_text(actual, expected, what="A program mást írt ki, mint kellett volna."):
    actual, expected = normalize(actual), dedent_expected(expected)
    if actual != expected:
        raise Failed("A program nem írt ki semmit." if not actual else what, expected, actual)


def run_test(source, files, spec):
    given = {**files, **(spec.get("files") or {})}
    program = Program(source, spec.get("inputs", ()), given)
    call = spec.get("call")
    wants_functions = call or spec.get("check")
    if not (program.need_input and wants_functions):
        program.check_error()
    if program.need_input and not wants_functions:
        raise Failed(f"A program {len(program.inputs)} sornál több bemenetet kér." if program.inputs else "A program bemenetet kér, pedig ehhez a feladathoz nem kell.")
    if spec.get("inputs") and program.used < len(program.inputs):
        raise Failed(f"A program csak {program.used} sort olvasott be, pedig {len(program.inputs)} kellene. Hol van a többi input()?")
    if call:
        result = program.eval(call) if not spec.get("raises") else None
        if spec.get("raises"):
            program.screen = Screen()
            program.guard(lambda: eval(call, program.names))
            kind = (program.error or {}).get("type")
            if kind != spec["raises"]:
                raise Failed(f"{call} hívásakor {spec['raises']} kivételnek kellene keletkeznie.", spec["raises"], kind or "nem keletkezett kivétel")
        if "expect" in spec and not same(result, spec["expect"]):
            if result is None and normalize(program.output):
                raise Failed(f"{call} csak kiírja az eredményt, de nem adja vissza. A print() helyett return kell.", repr(spec["expect"]), "None")
            raise Failed(f"{call} mást ad vissza, mint kellene.", repr(spec["expect"]), repr(result))
    if spec.get("output") is not None:
        compare_text(program.output, spec["output"])
    for piece in [spec["contains"]] if isinstance(spec.get("contains"), str) else spec.get("contains") or []:
        if str(piece) not in program.output:
            raise Failed("Ez hiányzik a kimenetből.", str(piece), normalize(program.output))
    for name, expected in (spec.get("written") or {}).items():
        if not os.path.exists(name):
            raise Failed(f"A program nem hozta létre ezt a fájlt: {name}")
        with open(name, encoding="utf-8") as file:
            compare_text(file.read(), expected, f"A(z) {name} fájl tartalma más, mint kellene.")
    if spec.get("check"):
        try:
            spec["check"](program)
        except AssertionError as error:
            raise Failed(str(error) or "Nem teljesül.")


def label_of(spec, index):
    if spec.get("label"):
        return spec["label"]
    if spec.get("call"):
        return spec["call"]
    if spec.get("inputs"):
        return "Bemenet: " + ", ".join(str(x) for x in spec["inputs"])
    return f"{index}. ellenőrzés"


def practice_run(request):
    r = json.loads(request)
    files = r.get("files") or {}
    program = Program(r["code"], r.get("inputs", ()), files, r.get("seed", 1))
    written = {}
    for name in sorted(os.listdir(WORK)):
        try:
            with open(name, encoding="utf-8") as file:
                text = file.read(20_000)
        except (OSError, UnicodeDecodeError):
            continue
        if text != normalize_newlines(files.get(name)):
            written[name] = text
    return json.dumps({"parts": program.screen.parts, "error": program.error, "needInput": program.need_input, "written": written}, ensure_ascii=False)


def practice_check(request):
    r = json.loads(request)
    files = r.get("files") or {}
    try:
        compile(r["code"], "main.py", "exec")
    except SyntaxError as error:
        return json.dumps({"error": describe_error(error), "tests": []}, ensure_ascii=False)
    specs = []

    def test(label=None, **spec):
        unknown = set(spec) - {"inputs", "output", "contains", "call", "expect", "raises", "check", "files", "written"}
        if unknown:
            raise TypeError(f"ismeretlen beállítás a test()-ben: {', '.join(unknown)}")
        specs.append({"label": label, **spec})

    exec(compile(r["tests"], "<ellenőrzés>", "exec"), {"__name__": "ellenőrzés", "test": test, "fail": fail, "same": same})
    if not specs:
        raise ValueError("az Ellenőrzés blokkban nincs test()")
    results = []
    for i, spec in enumerate(specs, 1):
        try:
            run_test(r["code"], files, spec)
            results.append({"label": label_of(spec, i), "ok": True})
        except Failed as error:
            results.append({"label": label_of(spec, i), "ok": False, **error.details})
    return json.dumps({"tests": results}, ensure_ascii=False)
