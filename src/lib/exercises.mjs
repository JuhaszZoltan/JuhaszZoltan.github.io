// A gyakorlófeladatok (src/exercises/<tárgy>/NN-nev.md) beolvasása. A formátum leírása: src/exercises/README.md.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

export const SUBJECTS = {
  python: { note: 'python', kind: 'python', title: 'Python', language: 'Python 3.14 (Pyodide)' },
  sql: { note: 'sql-databases', kind: 'sql', title: 'SQL', language: 'SQLite (sql.js)' },
  javascript: { note: 'javascript', kind: 'js', title: 'JavaScript', language: 'a böngésződ JavaScriptje' },
  csharp: { note: 'csharp-console', kind: 'csharp', title: 'C#', language: 'C# 14, .NET 10 (WebAssembly)' },
  web: { note: 'web-basics', kind: 'html', title: 'HTML és CSS', language: 'a böngésződ' },
};
const KINDS = ['python', 'csharp', 'sql', 'js', 'page', 'html', 'css'];
const CODE_LANG = { python: ['python'], csharp: ['csharp'], sql: ['sql'], js: ['js'], page: ['js'], html: ['html'], css: ['css'] };
const SECTIONS = ['Kiindulás', 'Tippek', 'Megoldás', 'Ellenőrzés', 'Tipikus hibák', 'Hibás próbák', 'Megjegyzés', 'Oldal', 'Stílus', 'Válaszok', 'Kezdő adatok', 'Más adatok', 'Kikötések'];
const SETTINGS = ['title', 'chapter', 'level', 'kind', 'database', 'order', 'names'];

/** A „## Cím” szakaszok; a kódblokkokban álló ## nem számít. */
function split(text) {
  const parts = [{ title: '', lines: [] }];
  let fence = '';
  for (const line of text.split('\n')) {
    const ticks = line.match(/^(`{3,})/)?.[1];
    if (ticks && !fence) fence = ticks; else if (ticks && line.trim() === fence) fence = '';
    if (!fence && !ticks && line.startsWith('## ')) parts.push({ title: line.slice(3).trim(), lines: [] });
    else parts.at(-1).lines.push(line);
  }
  return parts.map(({ title, lines }) => ({ title, body: lines.join('\n').trim() }));
}
const FENCE = /^(`{3,})(\w*)\n([\s\S]*?)^\1\s*$/m;

export function parseExercise(source, file, subject) {
  const fail = (message) => { throw new Error(`${file}: ${message}`); };
  const m = source.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) fail('hiányzik a --- közötti fejléc');
  const head = Object.fromEntries(m[1].split('\n').filter(Boolean).map((line) => { const at = line.indexOf(':'); return [line.slice(0, at).trim(), line.slice(at + 1).trim()]; }));
  for (const key of Object.keys(head)) if (!SETTINGS.includes(key)) fail(`ismeretlen beállítás: ${key}`);
  const kind = head.kind ?? SUBJECTS[subject]?.kind;
  if (!KINDS.includes(kind)) fail(`ismeretlen kind: ${kind}`);
  if (!head.title) fail('nincs title');
  if (!/^\d+(\.\d+)?$/.test(head.chapter ?? '')) fail('a chapter a jegyzet fejezete vagy szakasza legyen, például 3 vagy 3.2');
  if (!['1', '2', '3'].includes(head.level)) fail('a level 1, 2 vagy 3 legyen');

  const [intro, ...sections] = split(m[2]);
  const found = {}, files = {};
  for (const { title, body } of sections) {
    const name = title.match(/^Fájl: (.+)$/)?.[1];
    if (name) { files[name] = body.match(FENCE)?.[3] ?? fail(`a(z) „${title}” szakaszban nincs kódblokk`); continue; }
    if (!SECTIONS.includes(title)) fail(`ismeretlen szakasz: ${title}`);
    if (found[title] !== undefined) fail(`kétszer szerepel: ${title}`);
    found[title] = body;
  }
  const code = (title, langs, required) => {
    if (found[title] === undefined) return required ? fail(`hiányzik: ## ${title}`) : undefined;
    const block = found[title].match(FENCE) ?? fail(`a(z) „${title}” szakaszban nincs kódblokk`);
    if (!langs.includes(block[2])) fail(`a(z) „${title}” kódblokkja ${langs.join(' vagy ')} legyen`);
    return block[3].replace(/\n$/, '');
  };
  const list = (title) => (found[title] ?? '').split(/^- /m).map((x) => x.trim()).filter(Boolean);
  const lang = CODE_LANG[kind];

  const mistakes = [];
  let rest = found['Tipikus hibák'] ?? '';
  for (let b = rest.match(FENCE); b; b = rest.match(FENCE)) {
    const text = rest.slice(0, b.index).trim();
    if (!text) fail('a tipikus hiba kódja elől hiányzik a magyarázat');
    // „Minta: `regex`”: ha az eredményből nem derül ki a hiba (például üres), a kódnak kell illenie rá.
    const pattern = text.match(/^Minta: `(.+)`$/m);
    mistakes.push({ text: text.replace(pattern?.[0] ?? '', '').trim(), code: b[3].replace(/\n$/, ''), ...(pattern && { pattern: pattern[1] }) });
    rest = rest.slice(b.index + b[0].length);
  }
  const wrong = [...(found['Hibás próbák'] ?? '').matchAll(new RegExp(FENCE, 'gm'))].map((b) => b[3].replace(/\n$/, ''));
  const rules = list('Kikötések').map((line) => {
    const r = line.match(/^(kell|tilos): ((?:`[^`]+`(?:, )?)+) \| (.+)$/s) ?? fail(`a kikötés alakja: - kell: \`for\`, \`while\` | Üzenet. Ez nem ilyen: ${line}`);
    return { must: r[1] === 'kell', pieces: [...r[2].matchAll(/`([^`]+)`/g)].map((x) => x[1]), message: r[3] };
  });
  const testLang = ['python', 'sql'].includes(kind) ? [kind] : ['js'];
  const responses = code('Válaszok', ['js', 'json'], false);
  if (!intro.body) fail('nincs feladatszöveg');
  return {
    slug: basename(file, '.md').replace(/^\d+-/, ''), subject, kind, title: head.title, chapter: head.chapter, level: Number(head.level),
    text: intro.body, hints: list('Tippek'), note: found['Megjegyzés'],
    starter: code('Kiindulás', lang, false) ?? '', solution: code('Megoldás', lang, true),
    tests: code('Ellenőrzés', testLang, kind !== 'sql'), mistakes, wrong, rules, files,
    page: code('Oldal', ['html'], ['page', 'css'].includes(kind)), style: code('Stílus', ['css'], false),
    responses,
    ...(kind === 'sql' && { database: head.database ?? 'pastry-shop', order: head.order === 'yes', names: head.names === 'yes', setup: code('Kezdő adatok', ['sql'], false), second: code('Más adatok', ['sql'], false) }),
  };
}

export function readExercises(dir = 'src/exercises') {
  return Object.keys(SUBJECTS).map((subject) => {
    const folder = join(dir, subject);
    const files = existsSync(folder) ? readdirSync(folder).filter((f) => /^\d+-[a-z0-9-]+\.md$/.test(f)).sort() : [];
    const exercises = files.map((f) => parseExercise(readFileSync(join(folder, f), 'utf8'), f, subject));
    const twice = exercises.find((e, i) => exercises.findIndex((x) => x.slug === e.slug) !== i);
    if (twice) throw new Error(`${subject}: két feladat neve azonos: ${twice.slug}`);
    return { subject, ...SUBJECTS[subject], exercises };
  }).filter((s) => s.exercises.length);
}
