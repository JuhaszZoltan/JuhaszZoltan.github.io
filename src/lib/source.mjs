// A jegyzet szövege egyben. A legtöbb jegyzet egyetlen .md fájl. Ahol minden fejezet külön fájlban van (folders),
// ott a README táblázata adja a fejezetek sorrendjét és a részeket, a hivatkozások pedig a fejezet mappájának nevét kapják előtagnak.
import { readFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';

const read = (dir, file) => readFileSync(join(dir, file), 'utf8').replaceAll('\r\n', '\n');

/** A README táblázatának kész fejezetei: a rész neve, a fejezet száma, címe és fájlja. */
export function listChapters(dir) {
  const chapters = [];
  let part = '';
  for (const line of read(dir, 'README.md').split('\n')) {
    part = line.match(/^\| *\| \*\*(.+?)\*\* \|/)?.[1] ?? part;
    const m = line.match(/^\| (\d+) \| \[(.+?)\]\((.+?\.md)\) \|/);
    if (m) chapters.push({ part, number: m[1], title: m[2], file: m[3] });
  }
  return chapters;
}

function joinFolders(dir, intro) {
  const chapters = listChapters(dir);
  if (!chapters.length) throw new Error(`${dir}: a README.md táblázatában nincs kész fejezet`);
  const rows = chapters.map((c, i) => ({ part: c.part === chapters[i - 1]?.part ? '' : c.part, cells: `${c.number} | [${c.title}](${c.file}) |` }));
  const table = (chapters.some((c) => c.part)
    ? ['| Rész | # | Fejezet |', '|---|---|---|', ...rows.map(({ part, cells }) => `| ${part} | ${cells}`)]
    : ['| # | Fejezet |', '|---|---|', ...rows.map(({ cells }) => `| ${cells}`)]).join('\n');
  const used = read(dir, 'README.md').match(/^## Felhasznált anyagok\n[\s\S]*?(?=^## )/m)?.[0] ?? '';
  const bodies = chapters.map(({ file }) => read(dir, file)
    .split(/^(```.*\n[\s\S]*?^```$)/m)
    .map((text, i) => (i % 2 ? text : text.replace(/\]\((?!https?:|#)([^)]+)\)/g, (_, link) => `](${posix.join(dirname(file), link)})`)))
    .join(''));
  // A bevezető oldal címe is „A jegyzetről”, ezért ott ez a címsor kimarad.
  return [read(dir, intro).replace('## A jegyzetről\n', '').replace('{{chapters}}', () => table).replace('{{license}}', () => used), ...bodies].join('\n\n');
}

export const readNote = (dir, note) => (note.folders ? joinFolders(dir, note.folders.intro) : read(dir, note.main));
