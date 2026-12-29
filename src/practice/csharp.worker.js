// A C#-gyakorlók külön szálon futnak: a .NET futtatókörnyezet és a C#-fordító (Roslyn) a böngészőben. A motor forrása: engines/csharp.
import { CSHARP_STORE as STORE } from './csharp-store.js';

const base = new URL(`runtime/csharp/${CSHARP_VERSION}/`, self.location.href).href;
const files = [['engine.bin.gz', 6_600_000], ['refs.bin.gz', 340_000]];

/** A letöltött fájl a böngésző tárában marad, így a következő látogatás már nem tölt le semmit. */
async function download([name, about], progress) {
  const url = base + name;
  const store = await globalThis.caches?.open(STORE).catch(() => null);
  let response = await store?.match(url);
  if (!response) {
    response = await fetch(url);
    if (!response.ok) throw new Error(`Nem sikerült letölteni: ${name} (${response.status})`);
    store?.put(url, response.clone()).catch(() => {}); // betelt tárhelynél marad a letöltés
    const total = Number(response.headers.get('content-length')) || about;
    let done = 0;
    response = new Response(response.body.pipeThrough(new TransformStream({ transform(chunk, c) { done += chunk.length; progress(done, total); c.enqueue(chunk); } })));
  }
  return new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
function unpack(bytes) {
  const view = new DataView(bytes.buffer), found = {};
  let at = 4;
  for (let i = view.getInt32(0, true); i > 0; i--) {
    const length = bytes[at], name = new TextDecoder().decode(bytes.subarray(at + 1, at += 1 + length)), size = view.getInt32(at, true);
    found[name] = bytes.subarray(at += 4, at += size);
  }
  return found;
}

// A .NET ebből tudja, hogy a szál a miénk, nem a saját segédszála.
self.dotnetSidecar = true;

// Ha maga a futtatókörnyezet hal meg (végtelen önhívás), azt csak a hibakonzolra írja ki.
let broken = false;
const { error: log } = console;
console.error = (...parts) => { broken ||= /\[MONO\]|Assertion/.test(parts.join(' ')); if (!broken) log(...parts); };

let ready;
async function start(progress) {
  for (const key of await globalThis.caches?.keys().catch(() => []) ?? []) if (key.startsWith('practice-csharp-') && key !== STORE) caches.delete(key);
  const [engine, refs] = await Promise.all(files.map((f, i) => download(f, i ? () => {} : progress)));
  const parts = unpack(engine);
  const { dotnet } = await import(/* @vite-ignore */ `${base}dotnet.js`);
  const runtime = await dotnet
    .withApplicationCulture('hu-HU')
    .withResourceLoader((type, name) => (parts[name] ? Promise.resolve(new Response(parts[name], { headers: { 'Content-Type': name.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream' } })) : undefined))
    .create();
  const { Engine } = await runtime.getAssemblyExports('PracticeRunner');
  Engine.Load(refs);
  // Az első fordítás a leglassabb: essünk túl rajta, amíg úgyis a betöltésre vár.
  Engine.Compile('List<int> x = [1, Random.Shared.Next(9), new Random().Next(9)]; foreach (int i in x.Where(i => i > 1)) Console.WriteLine($"{i:N0}");');
  await Engine.Run([], [], 1);
  return Engine;
}
const pairs = (list) => Array.from({ length: list.length / 2 }, (_, i) => [list[i * 2], list[i * 2 + 1]]);

const COMPILE_HINTS = {
  CS1002: 'Hiányzik egy pontosvessző. A jelzett sor végét nézd meg, vagy az előtte állóét.',
  CS1513: 'Hiányzik egy záró kapcsos zárójel: }.',
  CS1514: 'Hiányzik egy nyitó kapcsos zárójel: {.',
  CS1026: 'Hiányzik egy záró kerek zárójel: ).',
  CS1003: 'Itt valamilyen jel hiányzik; az üzenet idézőjelben megmondja, melyik.',
  CS1010: 'A szöveg végéről hiányzik az idézőjel.',
  CS1012: 'Az aposztróf közé pontosan egy karakter kerülhet. Szöveghez idézőjel kell.',
  CS1022: 'Felesleges kapcsos zárójel van a program végén, vagy valahol hiányzik egy nyitó.',
  CS1525: 'Ezt itt nem várja a fordító. Lehet, hogy valami kimaradt előtte.',
  CS1001: 'Ide egy névnek kellene kerülnie.',
  CS0103: 'Ilyen név itt nincs. Elírtad, még nem hoztad létre, vagy csak egy másik blokkban ({ }) létezik? A kis- és nagybetű is számít.',
  CS0117: 'Ennek a típusnak nincs ilyen tagja. Elírtad? A kis- és nagybetű is számít.',
  CS1061: 'Ennek az értéknek nincs ilyen metódusa vagy tulajdonsága. Elírtad? A kis- és nagybetű is számít.',
  CS0246: 'Ilyen típus nincs. Elírtad a nevét, vagy hiányzik egy using sor?',
  CS0029: 'A két típus nem illik össze. Szövegből az int.Parse vagy a double.Parse csinál számot, számból a ToString() szöveget.',
  CS0266: 'Itt adat veszhetne el, ezért a fordító nem alakítja át magától. Ha tényleg ezt akarod, írd elé a típust zárójelben, például (int).',
  CS0019: 'Ezzel a művelettel ez a két típus nem használható. Lehet, hogy az egyik szöveg, vagy decimal és double keveredik.',
  CS0128: 'Ilyen nevű változó már van. A második alkalommal ne írd elé a típust, vagy adj neki másik nevet.',
  CS0136: 'Ilyen nevű változó már van a külső blokkban. Adj neki másik nevet.',
  CS0122: 'Ez a tag kívülről nem érhető el. Lemaradt elé a public? Ha szándékosan private, a public tagjain keresztül használd.',
  CS1729: 'Az osztálynak nincs ennyi paraméteres konstruktora. Nézd meg, mit adsz át a new-nál, és mit vár a konstruktor.',
  CS1520: 'A metódus neve elől hiányzik a visszatérési típus (például void). Ha konstruktornak szántad, a neve pontosan az osztály neve legyen.',
  CS0506: 'Az ős metódusát csak akkor írhatod felül, ha ott virtual vagy abstract áll előtte.',
  CS0534: 'Az ős abstract tagját a leszármazottnak meg kell írnia, override szóval.',
  CS0535: 'Az interfész egyik tagja hiányzik az osztályból. Írd meg public metódusként vagy tulajdonságként, pontosan ugyanazzal a névvel és típusokkal.',
  CS0115: 'Az ősben nincs ilyen tag, ezért nincs mit felülírni. Nézd meg a nevet, a paramétereket, és hogy megadtad-e az őst az osztály neve után.',
  CS0272: 'Ezt a tulajdonságot kívülről csak olvasni lehet, mert a set része private. Az osztály egyik metódusa módosítsa.',
  CS8852: 'Az init tulajdonság csak a létrehozáskor kaphat értéket. Módosított másolat rekordból: with { … }.',
  CS8510: 'Ide sosem jut el a program: egy korábbi sor már lefedi. Cseréld meg a sorrendet.',
  CS0165: 'A változónak nem minden úton adsz értéket, mielőtt használod. Adj neki kezdőértéket.',
  CS0201: 'Ez a sor önmagában nem csinál semmit. Értékadás, hívás, ++ vagy -- állhat itt.',
  CS0131: 'Az = bal oldalán változónak kell állnia. Összehasonlításhoz == kell.',
  CS0664: 'A decimal szám végére m betű kell, például 0.3m.',
  CS0121: 'A fordító nem tudja eldönteni, melyik változatot hívja. A Math.Ceiling és a Math.Round tört számot vár: a szám elé írj (double)-t.',
  CS1503: 'A metódus más típusú értéket vár.',
  CS1501: 'Ennek a metódusnak nem ennyi értéket kell átadni.',
  CS7036: 'Hiányzik egy érték a hívásból.',
  CS0161: 'A metódusnak van olyan útja, amelyen nem ad vissza semmit. Oda is kell return.',
  CS0127: 'A void metódus nem adhat vissza értéket.',
  CS8803: 'Az osztályok és más típusok a fájl végére kerülnek, az utasítások elé nem.',
  CS0815: 'A var típusa ebből nem derül ki.',
  CS0021: 'Ez nem tömb és nem lista, ezért nincs indexe.',
  CS0200: 'Ez csak olvasható, nem kaphat új értéket.',
};
const RUN_HINTS = {
  FormatException: 'A szöveget nem lehet számmá alakítani. Tizedesjelnek itt vesszőt gépelj, mint egy magyar beállítású gépen. Tört számhoz double.Parse vagy decimal.Parse kell.',
  OverflowException: 'A szám nem fér bele ebbe a típusba.',
  DivideByZeroException: 'Nullával osztasz.',
  IndexOutOfRangeException: 'Nincs ennyiedik elem. Az első indexe 0, az utolsóé Length - 1.',
  ArgumentOutOfRangeException: 'Nincs ennyiedik elem, vagy az érték kívül esik a megengedetten. A lista utolsó elemének indexe Count - 1.',
  KeyNotFoundException: 'Ilyen kulcs nincs a szótárban. A ContainsKey vagy a TryGetValue előbb megnézi.',
  NullReferenceException: 'Egy null értékű változón hívsz metódust vagy kérsz tulajdonságot.',
  ArgumentNullException: 'Itt nem lehet null az érték.',
  InvalidOperationException: 'Ezt most nem lehet megtenni: például üres sorozatból kérsz elemet, vagy a foreach közben módosítod a listát.',
  FileNotFoundException: 'Nincs ilyen nevű fájl a program mellett.',
  InvalidCastException: 'Az érték valójában más típusú.',
};

function compile(engine, code) {
  const [line, type, ...message] = engine.Compile(code).split('\n');
  return type ? { type, message: message.join('\n'), line: Number(line) || null, hint: (type === 'CS1003' && message[0].includes("','") ? COMPILE_HINTS.CS1002 : COMPILE_HINTS[type]) ?? '' } : null;
}
async function execute(engine, inputs, given, seed) {
  try { await engine.Run(inputs.map(String), Object.entries(given).flat(), seed); } catch (error) {
    if (!/exit\(\d+\)/.test(error?.message) || broken) throw error; // az Environment.Exit is kivételként ér ide
  }
  const [type, message, line] = engine.Error();
  const parts = pairs(engine.Parts());
  const error = !type ? null : type === 'TooMuchOutput' ? { type: '', message: 'A program túl sokat írt ki, ezért leállítottam.', line: null, hint: 'Nem végtelen ciklus?' }
    : { type, message, line: Number(line) || null, hint: RUN_HINTS[type] ?? '' };
  return { parts, error, needInput: engine.NeedInput(), used: engine.Used(), output: parts.filter(([kind]) => kind !== 'input').map(([, text]) => text).join(''), files: Object.fromEntries(pairs(engine.Files())) };
}

const normalize = (text) => String(text).replace(/[\u00a0\u202f]/g, ' ').replaceAll('\r\n', '\n').split('\n').map((l) => l.trimEnd()).join('\n').replace(/^\n+|\n+$/g, '');
function dedent(text) {
  const lines = String(text).replaceAll('\r\n', '\n').split('\n'), depth = Math.min(...lines.filter((l) => l.trim()).map((l) => l.length - l.trimStart().length));
  return normalize(lines.map((l) => l.slice(depth)).join('\n'));
}
/** A kimenet a kérdések nélkül: ami a begépelt sorral egy sorban áll. above: a külön sorba írt kérdés is kimarad. */
function withoutPrompts(parts, above = false) {
  let text = '';
  for (const [kind, piece] of parts) {
    if (kind !== 'input') { text += piece; continue; }
    if (above && text.endsWith('\n')) text = text.slice(0, -1);
    text = text.slice(0, text.lastIndexOf('\n') + 1);
  }
  return normalize(text);
}
class Failed extends Error { constructor(message, details = {}) { super(message); Object.assign(this, details); } }

/** Egy próba. A beállítások: inputs, output (a bemenet kérdései nélkül), contains, files, written, colors. */
async function runTest(engine, exercise, spec) {
  const given = { ...exercise.files, ...spec.files }, inputs = spec.inputs ?? [];
  const p = await execute(engine, inputs, given, 1);
  if (p.error) throw new Failed(`A program hibával leállt${p.error.line ? ` (${p.error.line}. sor)` : ''}: ${[p.error.type, p.error.message].filter(Boolean).join(': ')}`, { crash: p.error });
  if (p.needInput) throw new Failed(inputs.length ? `A program ${inputs.length} sornál több bemenetet kér.` : 'A program bemenetet kér, pedig ehhez a feladathoz nem kell.');
  if (p.used < inputs.length) throw new Failed(`A program csak ${p.used} sort olvasott be, pedig ${inputs.length} kellene. Hol van a többi Console.ReadLine()?`);
  const actual = withoutPrompts(p.parts);
  if (spec.output !== undefined && ![actual, withoutPrompts(p.parts, true)].includes(dedent(spec.output))) throw new Failed(actual ? 'A program mást írt ki, mint kellett volna.' : 'A program nem írt ki semmit.', { expected: dedent(spec.output), actual });
  for (const piece of [spec.contains ?? []].flat()) if (!p.output.includes(piece)) throw new Failed('Ez hiányzik a kimenetből.', { expected: String(piece), actual });
  for (const [name, wanted] of Object.entries(spec.written ?? {})) {
    if (p.files[name] === undefined) throw new Failed(`A program nem hozta létre ezt a fájlt: ${name}`);
    if (normalize(p.files[name]) !== dedent(wanted)) throw new Failed(`A(z) ${name} fájl tartalma más, mint kellene.`, { expected: dedent(wanted), actual: normalize(p.files[name]) });
  }
  if (spec.colors) for (const [text, color] of Object.entries(spec.colors)) {
    if (!p.parts.some(([kind, t]) => kind === color && t.includes(text))) throw new Failed(`Ez a rész nem a kért színű: ${text}`);
  }
}
const SETTINGS = ['inputs', 'output', 'contains', 'files', 'written', 'colors'];
async function check(engine, exercise) {
  const error = compile(engine, exercise.code);
  if (error) return { error, tests: [] };
  const specs = [];
  const test = (label, spec) => {
    if (typeof label !== 'string') [label, spec] = [undefined, label];
    for (const key of Object.keys(spec)) if (!SETTINGS.includes(key)) throw new Error(`ismeretlen beállítás a test()-ben: ${key}`);
    specs.push({ label: label ?? (spec.inputs ? `Bemenet: ${spec.inputs.join(', ')}` : `${specs.length + 1}. ellenőrzés`), spec });
  };
  new Function('test', exercise.tests)(test);
  if (!specs.length) throw new Error('az Ellenőrzés blokkban nincs test()');
  const tests = [];
  for (const { label, spec } of specs) {
    try { await runTest(engine, exercise, spec); tests.push({ label, ok: true }); } catch (e) {
      if (!(e instanceof Failed)) throw e;
      tests.push({ label, ok: false, message: e.message, expected: e.expected, actual: e.actual, crash: e.crash });
    }
  }
  return { tests };
}
async function run(engine, { code, inputs, files: given = {}, seed }) {
  const error = compile(engine, code);
  if (error) return { parts: [], error, needInput: false };
  const p = await execute(engine, inputs, given, seed);
  return { parts: p.parts, error: p.error, needInput: p.needInput, written: Object.fromEntries(Object.entries(p.files).filter(([name, text]) => text !== given[name])) };
}

self.onmessage = async ({ data: { id, type, payload } }) => {
  try {
    const engine = await (ready ??= start((done, total) => self.postMessage({ id, progress: done / total })));
    if (type === 'load') return self.postMessage({ id, result: true });
    self.postMessage({ id, started: true });
    self.postMessage({ id, result: await (type === 'run' ? run : check)(engine, payload) });
  } catch (error) {
    const deep = broken || /call stack|stack overflow|too much recursion/i.test(String(error?.stack ?? error));
    self.postMessage({ id, broken: true, ...(deep ? { stopped: 'A program túl mélyre jutott: egy metódus valószínűleg vég nélkül önmagát hívja.' } : { failure: String(error?.message ?? error) }) });
  }
};
