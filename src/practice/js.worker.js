// JavaScript-gyakorlók oldal nélkül: a program külön szálon fut, és minden teszt friss programot kap.
import { parse } from 'acorn';
import { describe, Failed, fakeFetch, fakeStorage, format, NeedInput, readResponses, testKit } from './js-tests.js';

const MAX_LINES = 2000;
const evaluate = self.eval; // közvetett eval: globális hatókör, a diák kódja nem lát bele ebbe a modulba

function syntaxError(code) {
  try { parse(code, { ecmaVersion: 'latest', sourceType: 'script', allowAwaitOutsideFunction: true }); return null; } catch (error) {
    let native = error;
    try { evaluate(`(async () => {${code}\n})`); } catch (e) { native = e; }
    return describe({ name: 'SyntaxError', message: native.message.replace(/ \(\d+:\d+\)$/, '') }, error.loc?.line ?? null);
  }
}

/** A diák programja egyszer lefuttatva. A scope(kifejezés) a program belső neveit is látja. */
async function start(code, { prompts = [], responses, storage } = {}, source = '') {
  const program = { logs: [], parts: [], requests: [], dialogs: [], needInput: false, error: null, scope: null };
  const write = (kind) => (...args) => {
    const text = args.map((a) => format(a)).join(' ');
    program.logs.push(text);
    program.parts.push([kind, `${text}\n`]);
    if (program.logs.length > MAX_LINES) throw new Error('A program túl sokat írt ki, ezért leállítottam. Nem végtelen ciklus?');
  };
  const left = [...prompts];
  const world = {
    console: { log: write('out'), info: write('out'), debug: write('out'), warn: write('warn'), error: write('error'), table: write('out'), clear() { program.logs.length = 0; program.parts.length = 0; } },
    alert: (text) => { program.dialogs.push(String(text)); program.parts.push(['prompt', `alert: ${text}\n`]); },
    confirm: () => true,
    prompt: (text = '') => {
      program.parts.push(['prompt', `${text} `]);
      if (!left.length) { program.needInput = true; throw new NeedInput('több bemenet kell'); }
      const line = String(left.shift());
      program.parts.push(['input', `${line}\n`]);
      return line;
    },
    fetch: fakeFetch({ ...readResponses(source), ...responses }, program.requests),
    localStorage: fakeStorage(storage),
  };
  const names = Object.keys(world);
  const run = evaluate(`(async (${names.join(', ')}, __ready) => {const self = undefined, postMessage = undefined, importScripts = undefined;{__ready((__code) => eval(__code)); ${code}\n;}})\n//# sourceURL=script.js`);
  try { await run(...Object.values(world), (scope) => { program.scope = scope; }); } catch (error) {
    if (!(error instanceof NeedInput)) program.error = describe(error);
  }
  return program;
}

/** A tesztblokk beolvasása egy lefuttatott program fölé. */
async function collect(program, source) {
  const tests = [];
  const test = (label, options, action) => tests.push(typeof options === 'function' ? { label, options: {}, action: options } : { label, options, action });
  const kit = { ...testKit(program.logs), test, requests: program.requests, dialogs: program.dialogs };
  // Előbb külön, a diák nevei nélkül fordul le, hogy a feladat hibája ne a diák hibájának látszódjon.
  const define = program.scope(`(async ({ ${Object.keys(kit).join(', ')} }) => {${source}\n})`);
  await define(kit);
  return tests;
}

async function check({ code, tests: source, responses }) {
  const broken = syntaxError(code);
  if (broken) return { error: broken, tests: [] };
  const list = await collect(await start('', {}, responses), source);
  if (!list.length) throw new Error('az Ellenőrzés blokkban nincs test()');
  const results = [];
  for (const [i, { label, options }] of list.entries()) {
    let crash;
    try {
      const program = await start(code, options, responses);
      crash = program.error ?? undefined;
      if (program.error) throw new Failed(`A program hibával leállt${program.error.line ? ` (${program.error.line}. sor)` : ''}: ${program.error.type}: ${program.error.message}`);
      if (program.needInput) throw new Failed('A program több bemenetet kér a prompt()-tal, mint amennyi kellene.');
      await (await collect(program, source))[i].action();
      results.push({ label, ok: true });
    } catch (error) {
      const missing = error instanceof ReferenceError && error.message.match(/^(\S+) is not defined|variable: (\S+)/);
      results.push({ label, ok: false, crash, ...(error instanceof Failed ? error.details : { message: missing ? `Nincs „${missing[1] ?? missing[2]}” nevű függvény vagy változó a programban.` : `Futás közben hiba: ${describe(error).type}: ${describe(error).message}` }) });
    }
  }
  return { tests: results };
}

/** Ismételhető véletlen: a prompt() utáni újrafuttatás ugyanazt adja, mint az előző. */
function seedRandom(seed) {
  Math.random = () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function run({ code, inputs, responses, seed = 1 }) {
  seedRandom(seed);
  const broken = syntaxError(code);
  if (broken) return { parts: [], error: broken };
  const program = await start(code, { prompts: inputs }, responses);
  // Az időzítők és a Promise-ok még írhatnak a konzolra.
  for (let quiet = 0, count = program.parts.length, end = Date.now() + 3000; quiet < 10 && Date.now() < end;) {
    await new Promise((r) => { setTimeout(r, 30); });
    if (program.parts.length === count) quiet++; else { quiet = 0; count = program.parts.length; }
  }
  return { parts: program.parts, error: program.error, needInput: program.needInput };
}

let late = null;
self.addEventListener('unhandledrejection', (event) => { event.preventDefault(); late ??= event.reason; });
self.addEventListener('error', (event) => { event.preventDefault(); late ??= event.error ?? new Error(event.message); });
self.onmessage = async ({ data: { id, type, payload } }) => {
  if (type === 'load') return self.postMessage({ id, result: true });
  self.postMessage({ id, started: true });
  late = null;
  try {
    const result = await (type === 'run' ? run : check)(payload);
    if (late && !result.error) result.error = describe(late);
    self.postMessage({ id, result });
  } catch (error) { self.postMessage({ id, failure: String(error?.stack ?? error) }); }
};
