// Az elkészült oldal ellenőrzése: belső linkek, horgonyok, képek, címek, helykitöltők.
// Használat: npm run check             (a helykitöltőket csak felsorolja)
//            npm run check -- --public (nyilvános kiadás előtt: helykitöltővel hibát jelez)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve('dist');
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replaceAll('\\', '/'));
const html = new Map(pages.map((f) => [f, readFileSync(join(root, f), 'utf8')]));
const problems = pages.length ? [] : ['a dist mappa üres'], placeholders = [], external = new Set();
let links = 0;

for (const [file, source] of html) {
  const base = new URL(file.replace(/index\.html$/, ''), 'http://site/');
  // A kódmintákban álló HTML escape-elve van, ezért csak a valódi elemek illeszkednek.
  for (const [, , raw] of source.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(href|src)="([^"]*)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&').replaceAll('&#x26;', '&'), base);
    if (url.origin !== base.origin) { external.add(url.href); continue; }
    links++;
    let path = decodeURIComponent(url.pathname).slice(1);
    if (path === '' || path.endsWith('/')) path += 'index.html';
    if (!existsSync(join(root, path)) || statSync(join(root, path)).isDirectory()) problems.push(`${file}: nincs ilyen: ${raw}`);
    else if (url.hash && html.has(path) && !html.get(path).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) problems.push(`${file}: nincs ilyen horgony: ${raw}`);
  }
  const h1 = source.match(/<h1\b/g)?.length ?? 0;
  if (h1 !== 1) problems.push(`${file}: ${h1} darab h1`);
  for (const [, text] of source.matchAll(/<mark>(\[[^<]*)<\/mark>/g)) placeholders.push(`${file}: ${text}`);
}
console.log(`${pages.length} oldal, ${links} belső hivatkozás, ${external.size} külső cím, ${problems.length} hiba, ${placeholders.length} helykitöltő`);
problems.slice(0, 50).forEach((p) => console.log('HIBA', p));
placeholders.forEach((p) => console.log('HELYKITÖLTŐ', p));
if (problems.length || (process.argv.includes('--public') && placeholders.length)) process.exit(1);
