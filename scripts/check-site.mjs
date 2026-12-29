// Az elkészült oldal ellenőrzése: belső linkek, horgonyok, képek, címek, helykitöltők, a jegyzetrepók fájljaira mutató linkek.
// Használat: npm run check             (a helykitöltőket csak felsorolja)
//            npm run check -- --public (nyilvános kiadás előtt: helykitöltővel hibát jelez)
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { github, notes } from '../notes.config.mjs';
import { warn } from '../src/lib/warn.mjs';

const root = resolve('dist');
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replaceAll('\\', '/'))
  // A feladatok letölthető, félkész HTML-fájljai nem a weboldal lapjai: a script.js-t például a diák írja meg hozzájuk.
  .filter((f) => !f.startsWith('media/tasks/'));
const html = new Map(pages.map((f) => [f, readFileSync(join(root, f), 'utf8')]));
// A külön repóból épülő oldalak hibája csak figyelmeztetés, hogy a jegyzetek közzétételét ne állítsa meg.
const fromBank = (problem) => !process.env.STRICT_BANKS && /^(tasks|quiz)\//.test(problem);
const problems = pages.length ? [] : ['a dist mappa üres'], placeholders = [], external = new Set();
let links = 0;

// A saját repók fájljaira mutató linkek: megvan-e a fájl a hivatkozott címkén, és van-e annyi sora.
const info = JSON.parse(readFileSync(join('.notes', 'info.json'), 'utf8'));
const tags = Object.fromEntries(notes.map((n) => [n.repo, info[n.slug].tag]));
const trees = new Map(), repoLinks = new Map();
function treeOf(repo, ref) {
  const key = `${repo} ${ref}`;
  if (!trees.has(key)) {
    const args = ['-C', join('.notes', repo), 'ls-tree', '-r', '-t', '-z', ref === 'main' ? 'HEAD' : ref];
    trees.set(key, new Map(execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1e8 }).split('\0').filter(Boolean)
      .map((line) => [line.slice(line.indexOf('\t') + 1), line.split(' ')[1]])));
  }
  return trees.get(key);
}
function repoProblem(href) {
  const m = decodeURIComponent(href).slice(github.length + 1).match(/^([^/]+)\/(blob|tree)\/([^/#]+)(?:\/([^#]*))?(?:#L(\d+)(?:-L(\d+))?)?$/);
  if (!m || !existsSync(join('.notes', m[1]))) return 'ismeretlen repó vagy cím';
  const [, repo, kind, ref, path, from, to = from] = m;
  if (tags[repo] && ref !== tags[repo]) return `nem a megjelenített kiadásra (${tags[repo]}) mutat`;
  let tree;
  try { tree = treeOf(repo, ref); } catch { return 'nincs ilyen címke'; }
  if (path && tree.get(path.replace(/\/$/, '')) !== kind) return 'nincs ilyen fájl vagy mappa';
  if (from && tags[repo]) {
    const count = readFileSync(join('.notes', repo, path), 'utf8').replace(/\n$/, '').split('\n').length;
    if (Number(from) > Number(to) || Number(to) > count) return `csak ${count} sora van`;
  }
  return null;
}

for (const [file, source] of html) {
  const base = new URL(file.replace(/index\.html$/, ''), 'http://site/');
  // A kódmintákban álló HTML escape-elve van, ezért csak a valódi elemek illeszkednek.
  for (const [, , raw] of source.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(href|src)="([^"]*)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&').replaceAll('&#x26;', '&'), base);
    if (url.origin !== base.origin) {
      external.add(url.href);
      if (url.href.startsWith(`${github}/`) && /^\/[^/]+\/[^/]+\/(blob|tree)\//.test(url.pathname)) {
        if (!repoLinks.has(url.href)) repoLinks.set(url.href, repoProblem(url.href));
        if (repoLinks.get(url.href)) problems.push(`${file}: ${repoLinks.get(url.href)}: ${url.href}`);
      }
      continue;
    }
    links++;
    let path = decodeURIComponent(url.pathname).slice(1);
    if (path === '' || path.endsWith('/')) path += 'index.html';
    if (!existsSync(join(root, path)) || statSync(join(root, path)).isDirectory()) problems.push(`${file}: nincs ilyen: ${raw}`);
    else if (url.hash && html.has(path) && !html.get(path).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) problems.push(`${file}: nincs ilyen horgony: ${raw}`);
  }
  const h1 = source.match(/<h1\b/g)?.length ?? 0;
  // Az átköltözött lapok helyén csak egy azonnali átirányítás van.
  if (h1 !== 1 && !source.includes('http-equiv="refresh"')) problems.push(`${file}: ${h1} darab h1`);
  for (const [, text] of source.matchAll(/<mark>(\[[^<]*)<\/mark>/g)) placeholders.push(`${file}: ${text}`);
}
const failures = problems.filter((p) => !fromBank(p));
console.log(`${pages.length} oldal, ${links} belső hivatkozás, ${external.size} külső cím (${repoLinks.size} a saját repók fájljaira), ${failures.length} hiba, ${placeholders.length} helykitöltő`);
problems.filter(fromBank).forEach((p) => warn(p));
failures.slice(0, 50).forEach((p) => console.log('HIBA', p));
placeholders.forEach((p) => console.log('HELYKITÖLTŐ', p));
if (failures.length || (process.argv.includes('--public') && placeholders.length)) process.exit(1);
