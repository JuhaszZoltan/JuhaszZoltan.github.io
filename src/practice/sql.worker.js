// SQL-gyakorlók: SQLite a böngészőben (sql.js), külön szálon. Minden futás a kiinduló adatbázis friss másolatán dolgozik.
import initSqlJs from 'sql.js/dist/sql-wasm-browser.js';

const base = new URL('runtime/', self.location.href).href;
const files = {};
let ready;
const start = () => initSqlJs({ locateFile: () => `${base}sql-wasm-browser.wasm` });

// Amit a jegyzet MariaDB-függvényei közül az SQLite nem ismer.
const pad = (n, length = 2) => String(n).padStart(length, '0');
const date = (text) => (text == null ? null : new Date(`${String(text).replace(' ', 'T')}${String(text).length > 10 ? '' : 'T00:00:00'}Z`));
const part = (read) => (text) => { const d = date(text); return d && !Number.isNaN(+d) ? read(d) : null; };
const FUNCTIONS = {
  YEAR: part((d) => d.getUTCFullYear()),
  MONTH: part((d) => d.getUTCMonth() + 1),
  DAY: part((d) => d.getUTCDate()),
  HOUR: part((d) => d.getUTCHours()),
  MINUTE: part((d) => d.getUTCMinutes()),
  DAYOFWEEK: part((d) => d.getUTCDay() + 1),
  WEEKDAY: part((d) => (d.getUTCDay() + 6) % 7),
  DATEDIFF: (a, b) => (a == null || b == null ? null : Math.round((date(String(a).slice(0, 10)) - date(String(b).slice(0, 10))) / 864e5)),
  CHAR_LENGTH: (text) => (text == null ? null : [...String(text)].length),
  CURDATE: () => { const t = new Date(); return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`; },
  LEFT: (text, n) => (text == null || n == null ? null : [...String(text)].slice(0, Math.max(0, n)).join('')),
  RIGHT: (text, n) => (text == null || n == null ? null : n > 0 ? [...String(text)].slice(-n).join('') : ''),
  LOCATE: (part, text) => (part == null || text == null ? null : String(text).toLowerCase().indexOf(String(part).toLowerCase()) + 1),
  UPPER: (text) => (text == null ? null : String(text).toLocaleUpperCase('hu')),
  LOWER: (text) => (text == null ? null : String(text).toLocaleLowerCase('hu')),
  // Az SQLite saját CONCAT-ja a NULL-t üres szövegnek veszi, a MariaDB-é NULL-t ad.
  CONCAT: Object.defineProperty((...parts) => (parts.some((p) => p == null) ? null : parts.join('')), 'length', { value: -1 }),
  DATE_FORMAT: (text, format) => {
    const d = date(text);
    if (!d || Number.isNaN(+d)) return null;
    const map = { Y: d.getUTCFullYear(), y: pad(d.getUTCFullYear() % 100), m: pad(d.getUTCMonth() + 1), c: d.getUTCMonth() + 1, d: pad(d.getUTCDate()), e: d.getUTCDate(), H: pad(d.getUTCHours()), i: pad(d.getUTCMinutes()), s: pad(d.getUTCSeconds()) };
    return format.replace(/%(.)/g, (_, c) => map[c] ?? c);
  },
};

/** A mintaadatbázis az SQL-szkriptjéből, egyszer; a futások ennek a másolatán dolgoznak. */
async function build(SQL, name) {
  const response = await fetch(`${base}${name}.sql`);
  if (!response.ok) throw new Error(`nem tölthető le: ${name}.sql`);
  const db = new SQL.Database();
  db.exec(await response.text());
  const bytes = db.export();
  db.close();
  return bytes;
}

async function open(exercise, second) {
  const SQL = await (ready ??= start());
  const name = exercise.database ?? 'pastry-shop';
  let bytes = null;
  if (name !== 'empty') {
    files[name] ??= build(SQL, name);
    bytes = await files[name];
  }
  const db = new SQL.Database(bytes);
  for (const [key, fn] of Object.entries(FUNCTIONS)) db.create_function(key, fn);
  db.exec('PRAGMA foreign_keys = ON');
  if (exercise.setup) db.exec(exercise.setup);
  if (second) db.exec(exercise.second);
  return db;
}

const HINTS = [
  [/no such column: (.+)/, (m) => `Nincs ilyen oszlop: ${m[1]}. Elírtad, vagy másik táblában van? Ha szövegnek szántad, tedd aposztrófok közé.`],
  [/no such table: (.+)/, (m) => `Nincs ilyen tábla: ${m[1]}.`],
  [/no such function: (.+)/, (m) => `Az SQLite nem ismeri ezt a függvényt: ${m[1]}.`],
  [/ambiguous column name: (.+)/, (m) => `A(z) ${m[1]} oszlop több táblában is megvan: írd elé a tábla nevét vagy rövidítését.`],
  [/near "(.+?)": syntax error/, (m) => `A(z) „${m[1]}” környékén hibás az utasítás. A hiba sokszor közvetlenül előtte van: hiányzó vessző, zárójel vagy rossz sorrend.`],
  [/incomplete input/, () => 'Az utasítás félbemaradt: hiányzik a vége, egy zárójel vagy egy aposztróf.'],
  [/misuse of aggregate/, () => 'Összesítő függvény WHERE-ben nem állhat. A csoportok szűrésére a HAVING való.'],
  [/UNIQUE constraint failed: (.+)/, (m) => `Ilyen érték már van, pedig egyedinek kell lennie: ${m[1]}.`],
  [/NOT NULL constraint failed: (.+)/, (m) => `Ez az oszlop nem maradhat üresen: ${m[1]}.`],
  [/CHECK constraint failed/, () => 'Az érték megszeg egy CHECK feltételt.'],
  [/FOREIGN KEY constraint failed/, () => 'Az idegen kulcs nem létező sorra mutat, vagy egy másik tábla még hivatkozik a sorra.'],
];
// Ami a MariaDB-ben jó volna, az SQLite-ban viszont nem.
const DIALECT = [
  [/\bdelete\s+(?!from\b)\w+\s+from\b|\bdelete\s+from\b[^;]*\bjoin\b/i, 'A DELETE … JOIN MariaDB-ben működik, az itt futó SQLite-ban nem. Írd át DELETE FROM … WHERE … alakra.'],
  [/\bupdate\b[^;]*\bjoin\b[^;]*\bset\b/i, 'Az UPDATE … JOIN MariaDB-ben működik, az itt futó SQLite-ban nem. Írd át UPDATE … SET … WHERE … alakra.'],
  [/\bstart\s+transaction\b/i, 'A START TRANSACTION helyett az itt futó SQLite-ban BEGIN kell.'],
  [/\bauto_increment\b/i, 'Az AUTO_INCREMENT az SQLite-ban nem létezik: az INTEGER PRIMARY KEY oszlop magától számoz.'],
  [/\binterval\s+\d/i, 'Az INTERVAL nyelvtanát az itt futó SQLite nem ismeri.'],
];
function describe(error, sql = '') {
  const message = String(error.message ?? error);
  // A más nyelvtan csak szintaktikai hiba oka lehet: elírt táblanévnél félrevezetne.
  const dialect = /syntax error/.test(message) && DIALECT.find(([re]) => re.test(sql));
  if (dialect) return { type: '', message, line: null, hint: dialect[1] };
  const found = HINTS.map(([re, text]) => [message.match(re), text]).find(([m]) => m);
  return { type: '', message, line: null, hint: found ? found[1](found[0]) : '' };
}

const blank = (sql) => !sql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
/** Minden utasítás eredménye: tábla, vagy a módosított sorok száma. */
function execute(db, sql) {
  const results = [];
  for (const statement of db.iterateStatements(sql)) {
    const text = statement.getSQL();
    if (blank(text)) continue;
    const columns = statement.getColumnNames();
    const rows = [];
    while (statement.step()) {
      rows.push(statement.get());
      if (rows.length > 20000) throw new Error('Több mint 20 000 sor: nem hiányzik az összekapcsolás feltétele?');
    }
    results.push(columns.length ? { columns, rows } : { changed: /^\s*(insert|update|delete|replace)/i.test(text) ? db.getRowsModified() : null, statement: text.trim().split(/\s+/).slice(0, 2).join(' ').toUpperCase() });
  }
  return results;
}
const lastTable = (results) => results.findLast((r) => r.columns);
const round = (v) => (typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1e6) / 1e6 : v);
const key = (row) => JSON.stringify(row.map(round));

function compare(actual, expected, { order, names }) {
  if (!actual) return { message: 'A megoldásod nem ad eredménytáblát. SELECT kell a végére.' };
  if (actual.columns.length !== expected.columns.length) return { message: `${expected.columns.length} oszlop kell, a tiéd ${actual.columns.length} oszlopos.`, expected, actual };
  if (names && actual.columns.some((c, i) => c.toLowerCase() !== expected.columns[i].toLowerCase())) return { message: `Az oszlopok neve legyen: ${expected.columns.join(', ')}.`, expected, actual };
  const a = actual.rows.map(key), e = expected.rows.map(key);
  const same = (x, y) => x.length === y.length && x.every((v, i) => v === y[i]);
  if (same(a, e) || (!order && same([...a].sort(), [...e].sort()))) return null;
  if (same([...a].sort(), [...e].sort())) return { message: 'A sorok jók, a sorrendjük nem.', expected, actual };
  const swapped = a.length === e.length && a.length > 0 && actual.columns.length > 1 && [...a].sort().every((_, i) => JSON.stringify(JSON.parse([...a.map((r) => JSON.stringify(JSON.parse(r).map(String).sort()))].sort()[i])) === [...e.map((r) => JSON.stringify(JSON.parse(r).map(String).sort()))].sort()[i]);
  if (swapped) return { message: 'Az értékek jók, az oszlopok sorrendje nem.', expected, actual };
  if (!a.length) return { message: `Egyetlen sor sem jött, pedig ${e.length} kellene.`, expected, actual };
  if (!e.length) return { message: `Egy sornak sem kellene jönnie, nálad ${a.length} van.`, expected, actual };
  // Melyik sor hiányzik a várt táblából, és melyik fölösleges a tanulóéban (a sorok indexe).
  const left = e.map((r, i) => [r, i]);
  const extra = a.flatMap((r, i) => { const at = left.findIndex(([x]) => x === r); if (at < 0) return [i]; left.splice(at, 1); return []; });
  const missing = left.map(([, i]) => i);
  const parts = [missing.length && `${missing.length} sor hiányzik`, extra.length && `${extra.length} sor nem oda való`].filter(Boolean);
  const message = a.length === e.length && extra.length === a.length ? 'A sorok száma jó, az értékek mások.' : `${parts.join(', ')}.`;
  return { message, expected, actual, missing, extra };
}

/** Az „Ellenőrzés” blokk utasításai: a felettük álló megjegyzés a címkéjük; „-- hiba: …” = az utasításnak hibát kell adnia. */
function readProbes(sql) {
  return sql.split(/;\s*(?:\n|$)/).map((s) => s.trim()).filter((s) => s && !blank(s)).map((s) => {
    const label = s.match(/^--\s*(.+)/)?.[1].trim() ?? '';
    return { sql: s.replace(/^--.*\n/, ''), fails: /^hiba:/i.test(label), label: label.replace(/^hiba:\s*/i, '') };
  });
}

async function check(exercise, code) {
  if (blank(code)) return { tests: [], error: { type: '', message: 'Még nem írtál utasítást.', line: null, hint: '' } };
  const tests = [];
  for (const second of exercise.second ? [false, true] : [false]) {
    const mine = await open(exercise, second), good = await open(exercise, second);
    const where = second ? ' (más adatokkal is)' : '';
    try {
      const tables = lastTable(execute(good, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite%' ORDER BY name"))?.rows.map(([n]) => n) ?? [];
      const expected = execute(good, exercise.solution);
      let actual;
      try { actual = execute(mine, code); } catch (error) {
        return { tests, error: describe(error, code) };
      }
      const changes = expected.some((r) => !r.columns);
      if (!exercise.tests && !changes) {
        const problem = compare(lastTable(actual), lastTable(expected), exercise);
        tests.push({ label: second ? 'Más adatokkal is jó' : 'Az eredmény', ok: !problem, ...problem });
      } else {
        for (const [i, probe] of readProbes(exercise.tests ?? '').entries()) {
          const label = (probe.label || `${i + 1}. ellenőrzés`) + where;
          if (probe.fails) {
            let accepted = false;
            try { mine.exec('SAVEPOINT p'); execute(mine, probe.sql); accepted = true; } catch { /* ezt várjuk */ } finally { mine.exec('ROLLBACK TO p; RELEASE p'); }
            tests.push({ label, ok: !accepted, message: accepted ? 'Ezt az utasítást vissza kellene utasítania, mégis lefutott.' : undefined, code: accepted ? probe.sql : undefined });
            continue;
          }
          let result;
          try { result = lastTable(execute(mine, probe.sql)); } catch (error) {
            tests.push({ label, ok: false, message: describe(error).hint || describe(error).message });
            continue;
          }
          const problem = compare(result, lastTable(execute(good, probe.sql)), { order: true });
          tests.push({ label, ok: !problem, ...problem });
        }
        // A módosítás után a teljes adatbázisnak egyeznie kell, különben egy túl széles DELETE vagy UPDATE észrevétlen maradna.
        const rowsOf = (db, name) => { try { return lastTable(execute(db, `SELECT * FROM "${name}"`)) ?? { columns: [], rows: [] }; } catch { return null; } };
        const before = await open(exercise, second);
        // Az új sorok azonosítója mindegy, hiszen azt az adatbázis osztja ki.
        const contents = (db, name) => {
          const table = rowsOf(db, name), at = table?.columns.indexOf('id') ?? -1;
          if (at < 0) return table;
          const old = new Set(rowsOf(before, name)?.rows.map((r) => r[at]));
          return { columns: table.columns, rows: table.rows.map((r) => (old.has(r[at]) ? r : r.with(at, '(új)'))) };
        };
        const label = `A táblák tartalma${where}`;
        let different = null;
        for (const name of tables) {
          const wanted = contents(good, name), found = contents(mine, name);
          if (!wanted) continue;
          const problem = found ? compare(found, wanted, {}) : { message: 'Ez a tábla eltűnt.' };
          if (problem) different = different ? { ...different, message: `${different.message} ${name}: ${problem.message}` } : { ...problem, message: `${name}: ${problem.message}` };
        }
        before.close();
        tests.push({ label, ok: !different, ...different });
      }
    } finally { mine.close(); good.close(); }
  }
  return { tests };
}

async function run(exercise, code) {
  const db = await open(exercise);
  const results = [];
  try {
    results.push(...execute(db, code));
    if (exercise.tests && !lastTable(results)) {
      // Módosító feladatnál a futtatás után látszódjon is, mi lett az adatokból.
      for (const probe of readProbes(exercise.tests)) if (!probe.fails) { try { results.push({ ...lastTable(execute(db, probe.sql)), title: probe.label }); } catch { /* a futtatásnál nem baj */ } }
    }
    return { results };
  } catch (error) { return { results, error: describe(error, code) }; } finally { db.close(); }
}

self.onmessage = async ({ data: { id, type, payload } }) => {
  try {
    await (ready ??= start());
    if (type === 'load') return self.postMessage({ id, result: true });
    self.postMessage({ id, started: true });
    self.postMessage({ id, result: await (type === 'run' ? run : check)(payload, payload.code) });
  } catch (error) {
    self.postMessage({ id, failure: String(error.message ?? error) });
  }
};
