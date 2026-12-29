// A futtatás közös felülete: load, run, check, stop. Python, SQL és JavaScript külön szálon, az oldalas feladatok iframe-ben.
import * as pages from './pages.js';

const base = new URL('.', import.meta.url).href;
const LIMIT = 10_000;
const workers = {};
const isPage = (kind) => ['page', 'html', 'css'].includes(kind);
const FILES = { python: 'python.worker.js', sql: 'sql.worker.js', js: 'js.worker.js', csharp: 'csharp.worker.js' };

export class Stopped extends Error {}

function workerOf(kind) {
  return workers[kind] ??= (() => {
    const worker = new Worker(base + FILES[kind], { type: 'module' });
    const waiting = new Map();
    let last = 0;
    worker.onmessage = ({ data }) => {
      const job = waiting.get(data.id);
      if (!job) return;
      if (data.progress !== undefined) { job.progress?.(data.progress); return; }
      if (data.started) { job.timer = setTimeout(() => stop(kind, 'A program 10 másodperc alatt sem ért véget, ezért leállítottam. Nem végtelen ciklus?'), LIMIT); return; }
      clearTimeout(job.timer);
      waiting.delete(data.id);
      if (data.broken) { job.reject(data.stopped ? new Stopped(data.stopped) : new Error(data.failure)); drop(new Stopped('A futtatókörnyezet leállt.')); return; }
      if (data.failure) job.reject(new Error(data.failure)); else job.resolve(data.result);
    };
    const drop = (error) => { worker.terminate(); delete workers[kind]; for (const job of waiting.values()) { clearTimeout(job.timer); job.reject(error); } waiting.clear(); };
    worker.onerror = (event) => { event.preventDefault?.(); drop(new Error(event.message || 'A futtatókörnyezet nem indult el.')); };
    return {
      drop,
      ask: (type, payload, progress) => new Promise((resolve, reject) => { waiting.set(++last, { resolve, reject, progress }); worker.postMessage({ id: last, type, payload }); }),
    };
  })();
}

export function stop(kind, reason = 'Leállítottad a programot.') { workers[kind]?.drop(new Stopped(reason)); }
export const load = (kind, progress) => (isPage(kind) ? pages.load() : workerOf(kind).ask('load', null, progress));
export const run = (exercise, code, inputs = [], seed = 1) => workerOf(exercise.kind).ask('run', { ...exercise, code, inputs, seed });
export const preview = pages.preview;

const evaluate = (exercise, code) => (isPage(exercise.kind) ? pages.check(exercise, code) : workerOf(exercise.kind).ask('check', { ...exercise, code }));

/** A kód megjegyzések nélkül. strings: a szövegek maradjanak-e. A „kell” kikötést szövegbe írva ne lehessen teljesíteni, a „tilos” viszont ott is tilos. */
export function bareCode(kind, code, strings = false) {
  if (kind === 'python') return code.replace(/("""|''')[\s\S]*?\1|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|#.*/g, (m) => (m[0] === '#' ? '' : strings ? m : '""'));
  if (kind === 'sql') return code.replace(/'(?:''|[^'])*'|--.*|\/\*[\s\S]*?\*\//g, (m) => (m[0] !== "'" ? ' ' : strings ? m : "''"));
  if (kind === 'html') return code.replace(/<!--[\s\S]*?-->/g, '');
  if (kind === 'css') return code.replace(/\/\*[\s\S]*?\*\//g, '');
  if (kind === 'csharp') return code.replace(/"""[\s\S]*?"""|\$?@\$?"(?:""|[^"])*"|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/.*|\/\*[\s\S]*?\*\//g, (m) => (m[0] === '/' ? ' ' : strings ? m : '""'));
  return code.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/.*|\/\*[\s\S]*?\*\//g, (m) => (m[0] === '/' ? ' ' : strings ? m : '""'));
}
function holds(kind, code, piece) {
  const escaped = piece.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+').replace(/(\w)\\\(/g, '$1\\s*\\(');
  return new RegExp(`${/^\w/.test(piece) ? '(?<![\\w.])' : ''}${escaped}${/\w$/.test(piece) ? '(?!\\w)' : ''}`, kind === 'sql' || kind === 'html' ? 'i' : '').test(code);
}
const readRules = (exercise, code) => (exercise.rules ?? []).filter(({ must, pieces }) => pieces.some((p) => holds(exercise.kind, bareCode(exercise.kind, code, !must), p)) !== must)
  .map(({ message }) => ({ label: 'Kikötés', ok: false, message }));

/** Ami minden rossz megoldásnál ugyanaz lehet (üres eredmény, hiányzó név, hibaüzenet), abból nem derül ki, melyik hibát követte el. */
const EMPTY = [undefined, null, '', 'None', 'undefined', 'null', '[]'];
const telling = ({ tests = [], error }) => !error && tests.some((t) => !t.ok && t.actual !== undefined && (t.actual?.rows ? t.actual.rows.length > 0 : !EMPTY.includes(t.actual)));
const tokens = (kind, code) => bareCode(kind, code, true).replace(/[\s;]+/g, kind === 'python' ? ' ' : '').trim();
// A hiba sorszáma nem számít: a diák programjában máshol van ugyanaz a hiba.
const signature = ({ tests = [], error }) => JSON.stringify([error?.message ?? null, tests.map((t) => [t.ok, t.message?.replace(/ \(\d+\. sor\)/, '') ?? null, t.actual ?? null])]);

async function attempt(exercise, code) {
  const result = await evaluate(exercise, code);
  // Ha a program már az indulásakor hibára fut, egyszer mondjuk el, ne próbánként.
  const crash = result.tests[0]?.crash;
  if (crash && result.tests.every((t) => t.crash?.message === crash.message && t.crash.line === crash.line)) { result.error = crash; result.tests = []; }
  if (!result.error) result.tests.push(...readRules(exercise, code));
  result.ok = !result.error && result.tests.length > 0 && result.tests.every((t) => t.ok);
  return result;
}

/** Ellenőrzés: a tesztek, a kikötések, és ha az eredmény egy ismert hibáéval egyezik, annak a magyarázata. */
export async function check(exercise, code) {
  const result = await attempt(exercise, code);
  if (result.ok) return result;
  const mine = signature(result), clear = telling(result);
  for (const mistake of exercise.mistakes ?? []) {
    if (mistake.pattern ? !new RegExp(mistake.pattern, 'i').test(code) : !clear && tokens(exercise.kind, code) !== tokens(exercise.kind, mistake.code)) continue;
    if (signature(await attempt(exercise, mistake.code)) === mine) { result.explanation = mistake.html; break; }
  }
  return result;
}
