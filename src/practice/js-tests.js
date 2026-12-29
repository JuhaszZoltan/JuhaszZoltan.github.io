// A JavaScript- és az oldalas feladatok közös ellenőrző eszközei. A worker és az iframe is ezt használja.
export class Failed extends Error {
  constructor(message, expected, actual) { super(message); this.details = { message, expected, actual }; }
}
export class NeedInput extends Error {}

const plain = (v) => Object.prototype.toString.call(v) === '[object Object]';
/** Az érték olyan alakban, ahogy a böngésző konzolja mutatja. */
export function format(v, depth = 0) {
  if (typeof v === 'string') return depth ? JSON.stringify(v) : v;
  if (typeof v === 'bigint') return `${v}n`;
  if (typeof v === 'function') return `ƒ ${v.name || '(névtelen)'}()`;
  if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '-0' : String(v);
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Date) return Number.isNaN(+v) ? 'Invalid Date' : v.toISOString();
  if (typeof v.outerHTML === 'string') return v.outerHTML.length > 200 ? `${v.outerHTML.slice(0, 200)}…` : v.outerHTML;
  if (depth > 4) return '…';
  const name = v.constructor?.name;
  if (Array.isArray(v)) return `[${Array.from(v, (x) => format(x, depth + 1)).join(', ')}]`;
  if (v instanceof Map) return `Map(${v.size}) {${[...v].map(([k, x]) => `${format(k, 1)} => ${format(x, depth + 1)}`).join(', ')}}`;
  if (v instanceof Set) return `Set(${v.size}) {${[...v].map((x) => format(x, depth + 1)).join(', ')}}`;
  if (v instanceof Promise) return 'Promise (várj rá await-tel)';
  const body = Object.entries(v).map(([k, x]) => `${/^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(k) ? k : JSON.stringify(k)}: ${format(x, depth + 1)}`).join(', ');
  return `${name && name !== 'Object' ? `${name} ` : ''}{${body}}`;
}

export function same(a, b) {
  if (Object.is(a, b) || (a === 0 && b === 0)) return true;
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i]));
  if (a instanceof Map && b instanceof Map) return a.size === b.size && [...a].every(([k, v]) => b.has(k) && same(v, b.get(k)));
  if (a instanceof Set && b instanceof Set) return a.size === b.size && [...a].every((v) => b.has(v) || [...b].some((w) => same(v, w)));
  if (a instanceof Date && b instanceof Date) return +a === +b;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((k) => Object.hasOwn(b, k) && same(a[k], b[k]));
}

export const normalize = (text) => String(text).replaceAll('\r\n', '\n').split('\n').map((l) => l.trimEnd()).join('\n').replace(/^\n+|\n+$/g, '');
export function dedent(text) {
  const lines = String(text).replace(/^\n/, '').split('\n');
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return normalize(lines.map((l) => l.slice(Number.isFinite(indent) ? indent : 0)).join('\n'));
}

export const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
export const show = (v) => (typeof v === 'string' ? JSON.stringify(v) : format(v, 1));

/** A tesztekben használható eszközök. logs: a konzolra írt sorok. */
export function testKit(logs) {
  const fail = (message, expected, actual) => { throw new Failed(message, expected, actual); };
  return {
    fail, wait, same, logs,
    ok(value, message) { if (!value) fail(message ?? 'Nem teljesül.'); },
    equal(actual, expected, message) {
      if (actual instanceof Promise && !(expected instanceof Promise)) fail('A függvény Promise-t ad vissza. Az ellenőrzésben hiányzik az await.');
      if (actual === undefined && logs.length && !message) fail('Az eredmény undefined. Ha a függvény csak kiírja az értéket, a console.log helyett return kell.', show(expected), 'undefined');
      if (!same(actual, expected)) fail(message ?? 'Más az eredmény, mint kellene.', show(expected), show(actual));
    },
    output(expected, message) {
      const actual = normalize(logs.join('\n')), wanted = dedent(expected);
      if (actual !== wanted) fail(message ?? (actual ? 'A konzolon más áll, mint kellene.' : 'A konzolra semmi nem került.'), wanted, actual);
    },
    async throws(action, text, message) {
      let error = null;
      try { await action(); } catch (e) { error = e; }
      if (!error) fail(message ?? 'Itt kivételnek kellene keletkeznie.', text ?? 'kivétel', 'nem keletkezett');
      if (text && !String(error?.message ?? error).includes(text)) fail(message ?? 'Más a kivétel szövege, mint kellene.', text, String(error?.message ?? error));
    },
    async until(condition, ms = 1500, message = 'Hiába vártam, nem történt meg.') {
      for (const end = Date.now() + ms; Date.now() < end; await wait(20)) if (await condition()) return;
      fail(message);
    },
  };
}

const HINTS = [
  [/(\S+) is not defined/, (m) => `A „${m[1]}” nevet a program nem ismeri. Elírtad, vagy később hozod létre?`],
  [/Cannot access '(.+)' before initialization/, (m) => `A „${m[1]}” változót a létrehozása előtt használod.`],
  [/Assignment to constant variable/, () => 'A const nem kaphat új értéket. Ha változnia kell, let legyen.'],
  [/(\S+) is not a function/, (m) => `A „${m[1]}” nem függvény. Jól írtad a nevét?`],
  [/(?:Cannot read properties of|can't access property .* of) (undefined|null)|(\S+) is (undefined|null)/, () => 'Üres (null vagy undefined) érték mezőjét kéred. Lehet, hogy a keresett elem nem létezik.'],
  [/has already been declared/, () => 'Ilyen nevű változó már van: másodszorra már nem kell elé let vagy const.'],
  [/Maximum call stack|too much recursion/, () => 'A függvény vég nélkül önmagát hívja.'],
  [/Unexpected end of input|Unterminated|missing \)|Unexpected token|Invalid or unexpected/i, () => 'A JavaScript ezt a részt nem érti. Nézd meg a zárójeleket és az idézőjeleket, az előző sorban is.'],
];
/** Hibaüzenet a tanulónak. offset: hány sorral csúszik el a hibakövetés sorszáma. */
export function describe(error, line = null) {
  const message = String(error?.message ?? error);
  const found = HINTS.map(([re, text]) => [message.match(re), text]).find(([m]) => m);
  const traced = String(error?.stack ?? '').match(/script\.js:(\d+)/)?.[1];
  return { type: error?.name ?? 'Hiba', message, line: line ?? (traced ? Number(traced) : null), hint: found ? found[1](found[0]) : '' };
}

/** A „Válaszok” blokk értéke: egy JavaScript-objektum (a JSON is az). */
export const readResponses = (source) => (source ? (0, eval)(`(${source}\n)`) : {});
/** A fetch pótléka: { "GET /api/records": { status, body, delay } }, vagy a kérésből választ adó függvény. A fel nem sorolt cím 404-et ad. */
export function fakeFetch(responses, requests) {
  let active = 0;
  requests.maxParallel = 0;
  return async (input, options = {}) => {
    const url = decodeURI(String(input?.url ?? input)).replace(/^\.\//, ''), method = (options.method ?? input?.method ?? 'GET').toUpperCase();
    // A böngésző a sima objektumot is szöveggé alakítja: így derül ki, ha lemaradt a JSON.stringify.
    let body = options.body ?? null;
    if (plain(body)) body = String(body);
    try { body = JSON.parse(body); } catch { /* nem JSON */ }
    const request = { method, url, body, headers: Object.fromEntries(new Headers(options.headers)) };
    requests.push(request);
    requests.maxParallel = Math.max(requests.maxParallel, ++active);
    let found = responses?.[`${method} ${url}`] ?? (method === 'GET' ? responses?.[url] : null);
    if (typeof found === 'function') found = found(request);
    await wait(found?.delay ?? 5);
    active--;
    if (found?.networkError) throw new TypeError('Failed to fetch');
    const text = found ? (typeof found.body === 'string' ? found.body : JSON.stringify(found.body ?? null)) : 'Not Found';
    const status = found ? found.status ?? 200 : 404;
    return new Response([204, 205, 304].includes(status) ? null : text, { status, headers: { 'Content-Type': typeof found?.body === 'string' ? 'text/plain' : 'application/json' } });
  };
}

/** A localStorage pótléka: csak a memóriában él. */
export function fakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial).map(([k, v]) => [k, String(v)]));
  return {
    getItem: (k) => data.get(String(k)) ?? null, setItem: (k, v) => { data.set(String(k), String(v)); }, removeItem: (k) => { data.delete(String(k)); },
    entries: () => Object.fromEntries(data), clear: () => data.clear(), key: (i) => [...data.keys()][i] ?? null, get length() { return data.size; },
  };
}
