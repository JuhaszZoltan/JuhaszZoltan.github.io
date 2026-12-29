// A gyakorlók oldalainak adatai: feladatok, fejezetlinkek, a mintaadatbázisok táblái.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { chapterLabel, notes, renderText } from './notes.mjs';
import { readExercises, SUBJECTS } from './exercises.mjs';

const require = createRequire(import.meta.url);
export const LEVELS = ['', 'könnyű', 'közepes', 'nehezebb'];
const INTRO = {
  python: 'Írd meg a programot a böngésződben, futtasd, és ellenőriztesd. Nem kell hozzá semmit telepítened.',
  csharp: 'Konzolos programok a böngésződben: a kódodat valódi C#-fordító fordítja le. Az első futtatás kb. 7 MB letöltés.',
  sql: 'Valódi adatbázis fut a böngésződben. Nem tudod elrontani: minden futtatás tiszta adatokkal indul.',
  javascript: 'Függvények, események, adatok a szerverről: a kódod azonnal lefut, és rögtön látod az eredményt.',
  web: 'Írd át az oldalt vagy a stíluslapot, és nézd, hogyan változik.',
};
const FENCES = { python: 'python', csharp: 'csharp', sql: 'sql', js: 'js', page: 'js', html: 'html', css: 'css' };
const block = (code, lang) => `\`\`\`\`${lang}\n${code}\n\`\`\`\``;

const databases = {};
async function describeDatabase(name) {
  const SQL = await require('sql.js')();
  const db = new SQL.Database();
  db.exec(readFileSync(join('public', 'practice-engine', 'runtime', `${name}.sql`), 'utf8'));
  const rows = (sql) => db.exec(sql)[0]?.values ?? [];
  const tables = rows("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite%' ORDER BY rowid").map(([table]) => {
    const foreign = Object.fromEntries(rows(`PRAGMA foreign_key_list("${table}")`).map((r) => [r[3], `${r[2]}.${r[4] ?? 'id'}`]));
    return {
      name: table, count: rows(`SELECT COUNT(*) FROM "${table}"`)[0][0],
      columns: rows(`PRAGMA table_info("${table}")`).map(([, column, , , , key]) => ({ name: column, key: key > 0, foreign: foreign[column] })),
      sample: rows(`SELECT * FROM "${table}" LIMIT 3`),
    };
  });
  db.close();
  return tables;
}

export function findChapter(note, wanted) {
  const [chapterNumber] = wanted.split('.');
  // A szám elöl nullával is állhat (03), a függelékek betűsek (D).
  const same = (a, b) => a !== '' && a.replace(/^0+(?=\d)/, '') === b.replace(/^0+(?=\d)/, '');
  const chapter = note.chapters.find((c) => same(c.number, chapterNumber));
  if (!chapter) throw new Error(`${note.slug}: nincs ${chapterNumber}. fejezet vagy függelék`);
  if (!wanted.includes('.')) return { chapter, url: chapter.url, label: chapterLabel(chapter) };
  const section = chapter.sections.find((s) => s.number === wanted || s.number.replace(/^0+/, '') === wanted);
  if (!section) throw new Error(`${note.slug}: nincs ${wanted}. szakasz`);
  return { chapter, url: section.url, label: section.label };
}

/** A tárgyak a feladataikkal, kirajzolásra készen. */
export async function loadPractice() {
  const subjects = [];
  for (const { subject, note: slug, title, exercises } of readExercises()) {
    const note = notes.find((n) => n.slug === slug);
    const url = `/practice/${subject}/`;
    const render = (text) => renderText(note, text);
    // A listában fejezetenként, azon belül a fájlnevek sorrendjében állnak.
    const list = exercises.map((e) => ({ ...e, id: `${subject}/${e.slug}`, url: `${url}${e.slug}/`, learn: findChapter(note, e.chapter) }))
      .sort((a, b) => Number(a.chapter.split('.')[0]) - Number(b.chapter.split('.')[0]));
    for (const [i, e] of list.entries()) {
      e.prev = list[i - 1];
      e.next = list[i + 1];
      if (e.kind === 'sql' && e.database !== 'empty' && !e.setup) e.tables = await (databases[e.database] ??= describeDatabase(e.database));
      e.textHtml = render(e.text);
      e.given = [
        ...(e.page !== undefined ? [{ name: e.kind === 'css' ? 'Az oldal HTML-je (index.html)' : 'Az oldal (index.html)', html: render(block(e.page, 'html')) }] : []),
        ...(e.style !== undefined ? [{ name: 'A stíluslap (style.css)', html: render(block(e.style, 'css')) }] : []),
        ...Object.entries(e.files).map(([name, text]) => ({ name, html: render(block(text.replace(/\n$/, ''), 'text')) })),
      ];
    }
    const chapters = [];
    for (const e of list) {
      if (chapters.at(-1)?.chapter !== e.learn.chapter) chapters.push({ chapter: e.learn.chapter, exercises: [] });
      chapters.at(-1).exercises.push(e);
    }
    subjects.push({ subject, note, title, url, intro: INTRO[subject], exercises: list, chapters, ids: list.map((e) => e.id).join(' ') });
  }
  return subjects;
}

/** Amire a böngészőnek szüksége van egy feladathoz. */
export function clientData(e, note) {
  const render = (text) => renderText(note, text);
  const { id, kind, starter, solution, tests, rules, files, page, style, responses, database, order, names, setup, second } = e;
  return {
    id, kind, starter, solution, tests, rules, files, page, style, responses, database, order, names, setup, second,
    hints: e.hints.map(render), note: e.note && render(e.note), solutionHtml: render(block(solution, FENCES[kind])),
    mistakes: e.mistakes.map((m) => ({ code: m.code, pattern: m.pattern, html: render(m.text) })),
    next: e.next && { url: e.next.url, title: e.next.title },
  };
}
export const subjectNames = Object.fromEntries(Object.entries(SUBJECTS).map(([key, s]) => [key, s.title]));
