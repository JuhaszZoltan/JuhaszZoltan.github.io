// A gyakorlófeladatok próbája valódi böngészőben, az oldal motorjával. Minden feladatnál:
//   a megoldás minden teszten átmegy; a kiinduló kód és minden tipikus hiba megbukik, a tipikus hiba a saját magyarázatát kapja.
// Használat: node scripts/check-exercises.mjs [tárgy vagy tárgy/feladat …]      (előtte: npm run build-practice)
import { createReadStream, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { chromium } from 'playwright-core';
import { readExercises } from '../src/lib/exercises.mjs';

const engine = join('public', 'practice-engine');
if (!existsSync(join(engine, 'runner.js'))) throw new Error('Előbb: npm run build-practice');
const only = process.argv.slice(2);
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json' };
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  if (path === '/') { response.setHeader('Content-Type', 'text/html'); response.end('<!DOCTYPE html><title>próba</title>'); return; }
  const file = join(engine, path);
  if (!existsSync(file)) { response.statusCode = 404; response.end(); return; }
  response.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(response);
});
await new Promise((done) => { server.listen(0, '127.0.0.1', done); });
const exercises = readExercises().flatMap((s) => s.exercises).filter((e) => !only.length || only.some((o) => o === e.subject || o === `${e.subject}/${e.slug}`));

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const address = `http://127.0.0.1:${server.address().port}/`;
let bad = 0, runs = 0;
const queue = [...exercises];
await Promise.all(Array.from({ length: Math.min(4, queue.length) }, async () => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto(address);
  for (let e = queue.shift(); e; e = queue.shift()) {
    const name = `${e.subject}/${e.slug}`;
    const problems = [];
    const checked = { ...e, mistakes: e.mistakes.map((m) => ({ code: m.code, pattern: m.pattern, html: m.text })) };
    const run = (code) => { runs++; return page.evaluate(async ([exercise, source]) => {
      const { check } = await import('/runner.js');
      try { return await check(exercise, source); } catch (error) { return { ok: false, broken: String(error.message) }; }
    }, [checked, code]); };
    const good = await run(e.solution);
    if (good.broken) problems.push(`a feladat hibás: ${good.broken}`);
    else if (!good.ok) problems.push(`a megoldás megbukik: ${JSON.stringify(good.error ?? good.tests.filter((t) => !t.ok))}`);
    else {
      if ((await run(e.starter)).ok) problems.push('a kiinduló kód is átmegy');
      for (const [i, m] of e.mistakes.entries()) {
        const result = await run(m.code);
        if (result.ok) problems.push(`a(z) ${i + 1}. tipikus hiba átmegy`);
        else if (result.explanation !== m.text) problems.push(`a(z) ${i + 1}. tipikus hiba nem a saját magyarázatát kapja: ${result.error ? `hibaüzenettel áll le (${result.error.message})` : (result.explanation ? 'egy másikét' : 'semmit')}`);
      }
      for (const [i, code] of e.wrong.entries()) if ((await run(code)).ok) problems.push(`a(z) ${i + 1}. hibás próba átmegy`);
    }
    if (problems.length) bad++;
    console.log(problems.length ? `HIBA  ${name}\n      ${problems.join('\n      ')}` : `jó    ${name} (${good.tests.length} ellenőrzés, ${e.mistakes.length + e.wrong.length} hibás próba)`);
  }
}));
console.log(`${exercises.length} feladat, ${runs} futás, ${bad} hibás`);
await browser.close();
server.close();
process.exitCode = bad ? 1 : 0;
