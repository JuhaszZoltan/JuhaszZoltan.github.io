// A gyakorlók motorját a public/practice-engine mappába építi, a futtatókörnyezetekkel (Pyodide, SQLite) és a mintaadatbázisokkal együtt.
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { buildCsharp } from './build-csharp.mjs';
import { isOpen } from '../src/lib/unfinished.mjs';

const require = createRequire(import.meta.url);
const initSqlJs = require('sql.js');
const out = join('public', 'practice-engine');
const NOTE_DATABASE = join('.notes', 'SqlDatabases2027', 'data', 'pastry-shop.db');

rmSync(out, { recursive: true, force: true });
// Amíg a gyakorlók félkészek, a nyilvános változatba a motorjuk sem kerül be. A --always a feladatok ellenőrzéséhez akkor is megépíti.
if (!isOpen('practice') && !process.argv.includes('--always')) process.exit();
mkdirSync(join(out, 'runtime', 'pyodide'), { recursive: true });
const csharp = buildCsharp(join(out, 'runtime', 'csharp'));
const common = { bundle: true, minify: true, target: 'es2023', loader: { '.py': 'text' }, legalComments: 'none', logLevel: 'warning', define: { CSHARP_VERSION: JSON.stringify(csharp) } };
await build({ ...common, format: 'esm', outdir: out, entryPoints: ['main', 'runner', 'python.worker', 'sql.worker', 'js.worker', 'csharp.worker'].map((n) => `src/practice/${n}.js`), external: ['node:*', 'fs', 'path', 'crypto'] });
await build({ ...common, format: 'iife', outfile: join(out, 'frame.js'), entryPoints: ['src/practice/frame.js'] });

const pyodide = dirname(require.resolve('pyodide/package.json'));
for (const f of ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']) copyFileSync(join(pyodide, f), join(out, 'runtime', 'pyodide', f));
copyFileSync(require.resolve('sql.js/dist/sql-wasm-browser.wasm'), join(out, 'runtime', 'sql-wasm-browser.wasm'));

// A mintaadatbázisok SQL-szkriptként kerülnek ki. A jegyzeté bináris fájl, abból itt készül szkript.
const SQL = await initSqlJs();
const quote = (v) => (v === null ? 'NULL' : typeof v === 'number' ? String(v) : v instanceof Uint8Array ? `X'${Buffer.from(v).toString('hex')}'` : `'${v.replaceAll("'", "''")}'`);
function dump(file) {
  const db = new SQL.Database(readFileSync(file));
  const rows = (sql) => db.exec(sql)[0]?.values ?? [];
  const objects = rows("SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite%' ORDER BY type <> 'table', rowid");
  const lines = objects.filter(([type]) => type === 'table').flatMap(([, name, sql]) => [`${sql};`, ...rows(`SELECT * FROM "${name}"`).map((r) => `INSERT INTO "${name}" VALUES (${r.map(quote).join(', ')});`)]);
  return ['BEGIN;', ...lines, ...objects.filter(([type]) => type !== 'table').map(([, , sql]) => `${sql};`), 'COMMIT;', ''].join('\n');
}
writeFileSync(join(out, 'runtime', 'pastry-shop.sql'), dump(NOTE_DATABASE));
const folder = join('src', 'exercises', 'sql', 'databases');
for (const f of readdirSync(folder).filter((x) => x.endsWith('.sql'))) copyFileSync(join(folder, f), join(out, 'runtime', f));
console.log('a gyakorlók motorja kész:', out);
