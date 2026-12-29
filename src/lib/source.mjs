// A jegyzet szövege egyben. A legtöbb jegyzet egyetlen .md fájl. Ahol minden fejezet külön fájlban van (folders),
// ott a README táblázata adja a fejezetek sorrendjét és a részeket, a hivatkozások pedig a fejezet mappájának nevét kapják előtagnak.
import { readFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';

const read = (dir, file) => readFileSync(join(dir, file), 'utf8').replaceAll('\r\n', '\n');

/** A README táblázatának kész fejezetei: a rész neve, a fejezet száma (függeléknél a betűje), címe és fájlja. */
export function listChapters(dir) {
  const chapters = [];
  let part = '';
  for (const line of read(dir, 'README.md').split('\n')) {
    part = line.match(/^\| *\| \*\*(.+?)\*\* \|/)?.[1] ?? part;
    const m = line.match(/^\| (\d+|[A-Z]) \| \[(.+?)\]\((.+?\.md)\) \|/);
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
  // A bevezető oldal címe is „A jegyzetről”, ezért ott ez a címsor kimarad. Az „Ez az I. rész” bekezdés a PDF egy kötetéről szól,
  // itt a részek egymás után jönnek.
  const lead = read(dir, intro).replace('## A jegyzetről\n', '');
  const volume = new Set(chapters.map((c) => c.part)).size > 1 ? /^\*\*Ez az? [IVX]+\. rész.*\n\n/m : /(?!)/;
  return [lead.replace(volume, '').replace('{{chapters}}', () => table).replace('{{license}}', () => used), ...bodies].join('\n\n');
}

/** Rövid jegyzetnél csak a cím egyes szintű, a fejezetek már „## …” címsorok: ezek egy szinttel feljebb kerülnek. */
function promoteHeadings(text) {
  const pieces = text.split(/^(```.*\n[\s\S]*?^```$)/m);
  if (pieces.filter((_, i) => i % 2 === 0).join('').match(/^# /gm)?.length !== 1) return text;
  return pieces.map((piece, i) => (i % 2 ? piece : piece.replace(/^#(#+ .+)$/gm, (line, rest) => (line === '## A jegyzetről' ? line : rest)))).join('');
}

export const readNote = (dir, note) => (note.folders ? joinFolders(dir, note.folders.intro) : promoteHeadings(read(dir, note.main)));

// „[0.5.0] – 2026-12-28”, vagy csak „0.5.0”.
export const RELEASE_TITLE = /^\[?(\d[\d.]*)\]?(?: – (\d{4}-\d{2}-\d{2}))?/;
export const undatedReleases = (dir) => [...readFileSync(join(dir, 'CHANGELOG.md'), 'utf8').matchAll(/^## (.+)$/gm)]
  .map(([, title]) => title.match(RELEASE_TITLE)).filter((m) => m && !m[2]).map((m) => m[1]);
