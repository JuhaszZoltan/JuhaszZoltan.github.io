// A letöltött jegyzetek (.notes) feldolgozása: fejezetek, szakaszok, oldalsorrend, kiadások.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { github, notes as config } from '../../notes.config.mjs';
import { inlineHtml, plainText, renderMarkdown } from './markdown.mjs';
import { listChapters, readNote, RELEASE_TITLE } from './source.mjs';

const SECTION_SLUGS = {
  'Összefoglalás': 'summary',
  'Mit ír ki?': 'reading',
  'Mi a hiba?': 'find-the-bug',
  'Más szerveren': 'other-servers',
  'Gondold végig!': 'think-it-over',
  'Melyiket mikor?': 'which-one',
  'Tervezési feladatok': 'design-tasks',
  'Mit látsz?': 'what-you-see',
  'Mi lesz az eredmény?': 'result',
  'Mi lesz a színe?': 'colors',
  'Mekkora?': 'sizes',
  'Mekkora a doboz?': 'box-size',
  'Melyik státuszkód?': 'status-codes',
  'Kapott oldal': 'given-page',
  'Kapott stíluslap': 'given-stylesheet',
  'Kapott kód': 'given-code',
  'Kapott űrlap': 'given-form',
  'Mit ad vissza?': 'what-returns',
  'Gyakorló feladatok': 'practice',
  'Ellenőrizd': 'checklist',
  'Ellenőrző kérdések': 'questions',
  'Próbáld ki': 'try-it',
  'Ha valami nem megy': 'troubleshooting',
  'Tétel, LINQ, SQL': 'linq-sql',
};

export function slugify(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/** A szöveget a kódblokkon kívüli, adott szintű címsoroknál darabolja. */
function splitByHeading(text, level) {
  const mark = '#'.repeat(level) + ' ';
  const parts = [{ title: null, lines: [] }];
  let fence = null;
  for (const line of text.split('\n')) {
    // A kódblokk idézetben vagy egy listaelem első sorában is nyílhat („1. ```js”).
    const bare = line.replace(/^(?:[> \t]|\d+[.)] |[-*+] )+/, '');
    const ticks = bare.match(/^`{3,}/)?.[0];
    if (ticks && !fence) fence = ticks;
    else if (ticks && bare.startsWith(fence) && /^`+\s*$/.test(bare)) fence = null;
    if (!fence && !ticks && line.startsWith(mark)) parts.push({ title: line.slice(mark.length).trim(), lines: [] });
    else parts.at(-1).lines.push(line);
  }
  return parts.map(({ title, lines }) => ({ title, body: lines.join('\n') }));
}

/** „03 – Cím”, „3. fejezet: Cím”, „3. Cím”, „A függelék – Cím”, „A függelék: Cím”, „A. Cím”, „Függelék”, „Fogalomtár” */
function parseChapterTitle(title) {
  let m = title.match(/^(\d+) – (.+)$/) ?? title.match(/^(\d+)\. fejezet: (.+)$/) ?? title.match(/^(\d+)\. (.+)$/);
  if (m) return { number: m[1], slug: m[1].padStart(2, '0'), title: capitalize(m[2]) };
  m = title.match(/^([A-Z])(?:\.? függelék)? – (.+)$/) ?? title.match(/^([A-Z]) (?:függelék|kiegészítő): (.+)$/) ?? title.match(/^([A-Z])\. (.+)$/);
  if (m) return { number: m[1], slug: m[1].toLowerCase(), title: capitalize(m[2]) };
  return { number: '', slug: { 'Függelék': 'appendix', 'Fogalomtár': 'glossary', 'Gyakorló feladatok': 'practice', 'Források': 'sources' }[title] ?? slugify(title), title };
}

/** A címsor horgonya, ahogy a GitHub képzi. */
const githubAnchor = (title) => title.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replaceAll(' ', '-');

function parseSectionTitle(title) {
  let m = title.match(/^(?:\d+|[A-Z])\.(\d+)\.? (.+)$/);
  if (m) return { number: title.slice(0, title.indexOf(' ')).replace(/\.$/, ''), slug: m[1], title: m[2] };
  m = title.match(/^([A-Z])\. (.+)$/);
  if (m) return { number: m[1], slug: m[1].toLowerCase(), title: m[2] };
  const slug = SECTION_SLUGS[title] ?? (title.startsWith('Kapott program') ? 'given-program' : slugify(title));
  return { number: '', slug, title };
}

const heading = (x) => ({
  ...x,
  titleHtml: inlineHtml(x.title),
  titleText: plainText(x.title),
  label: x.number ? `${x.number}${/^[A-Z]$/.test(x.number) ? ' –' : ''} ${plainText(x.title)}` : plainText(x.title),
});

/** Fejezetszám → rész neve: a tartalomjegyzék „Rész” oszlopából, vagy ha az a számmal („#”) kezdődik, a félkövér közbülső sorokból. */
function readParts(intro) {
  const parts = {};
  let current = '', inside = false, column = 1;
  for (const line of intro.split('\n')) {
    const cells = line.startsWith('|') ? line.split('|').slice(1, -1).map((c) => c.trim()) : null;
    if (!cells) { inside = false; continue; }
    if (cells[0] === 'Rész' || cells[0] === '#') { inside = true; column = cells[0] === '#' ? 0 : 1; continue; }
    if (!inside || /^-+$/.test(cells[0])) continue;
    current = (column ? cells[0].replace(/^\*\*(.+)\*\*$/, '$1') : !cells[0] && cells[1].match(/^\*\*(.+)\*\*$/)?.[1]) || current;
    // „3”, „A”, „[3. Cím](#…)”, „[A függelék: cím](#…)”
    const number = cells[column].match(/^(?:(\d+|[A-Z])$|\[(\d+)\. |\[([A-Z]) függelék)/)?.slice(1).find(Boolean);
    if (!current || !number) continue;
    if (/^\d+$/.test(number)) parts[Number(number)] = current;
    // Függelék csak akkor kerül egy csoportba, ha annak nem számozott rész a címe.
    else if (!/^[IVX]+\. /.test(current)) parts[number] = current;
  }
  return parts;
}

function readChapters(text, slugPrefix = '') {
  const [, cover, ...parts] = splitByHeading(text, 1);
  // A „II. rész: …” címsor nem külön fejezet: a bevezető szövege a rész első fejezetének az elejére kerül.
  const chapters = [];
  let partLead = '';
  for (const { title, body } of parts) {
    if (/^[IVX]+\. rész: /.test(title)) { partLead = body.replace(/\n---\s*$/, '\n'); continue; }
    chapters.push({ title, body: partLead + body });
    partLead = '';
  }
  const intro = cover.body.replace(/<!-- pdf-cover-begin -->[\s\S]*?<!-- pdf-cover-end -->/, '');
  const credits = cover.body.match(/<div class="credits">\n([\s\S]*?)<\/div>/)?.[1] ?? cover.body.match(/^Összeállította: .+$/m)?.[0] ?? '';
  return {
    intro, credits,
    chapters: chapters.map(({ title, body }) => {
      const head = parseChapterTitle(title);
      const [lead, ...sections] = splitByHeading(body, 2);
      const used = new Set();
      return {
        ...heading({ ...head, slug: slugPrefix ? `${slugPrefix}-${head.slug}` : head.slug }),
        anchor: githubAnchor(title),
        body: lead.body,
        sections: sections.map((s) => {
          const parsed = heading(parseSectionTitle(s.title));
          for (let n = 2, base = parsed.slug; used.has(parsed.slug); n++) parsed.slug = `${base}-${n}`;
          used.add(parsed.slug);
          return { ...parsed, anchor: githubAnchor(s.title), body: s.body };
        }),
      };
    }),
  };
}

function readReleases(file, note, dates = {}) {
  return splitByHeading(readFileSync(file, 'utf8').replaceAll('\r\n', '\n'), 2)
    .map(({ title, body }) => ({ m: title?.match(RELEASE_TITLE), body }))
    .map(({ m, body }) => ({ version: m?.[1], date: m?.[2] ?? dates[m?.[1]], body }))
    .filter(({ date }) => date)
    .map(({ version, date, body }) => ({
      note, version, date,
      body: body.replace(/^\[[^\]]+\]: http.*$/gm, ''),
      url: `${github}/${note.repo}/releases/tag/v${version}`,
    }));
}

/** A mintajáték: a repója és a tervdokumentuma (GDD), szakaszokra bontva. */
function loadProject(settings, noteUrl) {
  const repoUrl = `${github}/${settings.repo}`;
  const [, cover, ...sections] = splitByHeading(readFileSync(join('.notes', settings.repo, settings.gdd), 'utf8').replaceAll('\r\n', '\n'), 2)
    .flatMap((part, i) => (i ? [part] : [null, part]));
  const [, src, alt] = cover.body.match(/<img src="([^"]+)" alt="([^"]+)"/);
  return {
    ...settings, repoUrl, gddUrl: `${noteUrl}gdd/`,
    pdfUrl: `${repoUrl}/blob/main/${settings.gdd.replace(/\.md$/, '.pdf')}`,
    fileUrl: `${repoUrl}/blob/main/${dirname(settings.gdd)}/`,
    image: { ...info[settings.slug].images[src], alt },
    summary: cover.body.match(/<p class="gdd-cover-line">(.+?)<\/p>/)[1],
    credits: cover.body.match(/<div class="credits">\n([\s\S]*?)<\/div>/)[1],
    sections: sections.map(({ title, body }) => ({ title, body: body.replace(/\n---\s*$/, '\n'), slug: slugify(title), isPart: /^Part [IVX]+:/.test(title) })),
  };
}

/** Ahol a tartalomjegyzék nem írja a részeket, ott a rész első fejezetének adattáblázata: „| **Rész** | II. rész: Beszéd |”. */
function readPartsFromChapters(chapters) {
  const parts = {};
  let current = 'Bevezetés';
  for (const { number, body } of chapters) {
    current = /^[A-Z]$/.test(number) ? 'Függelékek' : body.match(/^\| \*\*Rész\*\* \| (.+?) \|$/m)?.[1].replace(/^([IVX]+\.) rész: /, '$1 ') ?? current;
    parts[/^\d+$/.test(number) ? Number(number) : number] = current;
  }
  return Object.values(parts).some((part) => /^[IVX]+\. /.test(part)) ? parts : {};
}

function loadNote(settings, info) {
  const dir = join('.notes', settings.repo);
  const note = { ...settings, tag: info.tag, images: info.images, diagrams: info.diagrams, games: info.games ?? [], version: info.tag.slice(1) };
  note.url = `/notes/${note.slug}/`;
  note.repoUrl = `${github}/${note.repo}`;
  note.pdfUrl = `${note.repoUrl}/releases/latest`;
  const main = readChapters(readNote(dir, note));
  const listed = readParts(main.intro);
  const partOf = Object.keys(listed).length ? listed : readPartsFromChapters(main.chapters);
  note.credits = main.credits;

  const intro = { ...heading({ number: '', slug: 'intro', title: 'A jegyzetről' }), body: '', sections: [], bodies: main.intro, kind: 'intro' };
  note.chapters = main.chapters.map((c) => ({ ...c, part: partOf[/^\d+$/.test(c.number) ? Number(c.number) : c.number] ?? '' }));
  // Rész nélküli fejezet (függelék, fogalomtár) egy részekre osztott jegyzetben külön csoportba kerül.
  if (Object.keys(partOf).length) for (const c of note.chapters) c.part ||= 'A jegyzet végén';
  else if (note.part) for (const c of note.chapters) c.part = note.part;
  if (note.extras) {
    const extra = readChapters(readNote(dir, { main: note.extras.file }), note.extras.prefix);
    const lead = { ...heading({ number: '', slug: 'extras', title: note.extras.lead ?? 'A kiegészítőkről' }), body: '', sections: [], bodies: extra.intro, kind: 'intro' };
    note.chapters.push(...[lead, ...extra.chapters].map((c) => ({ ...c, part: note.extras.part })));
  }
  note.intro = intro;
  // Fejezetenkénti mappáknál a fejezet fájlja → az oldala.
  note.files = Object.fromEntries((note.folders ? listChapters(dir) : []).map(({ file, number }) => [file, `${note.url}${/\d/.test(number) ? number.padStart(2, '0') : number.toLowerCase()}/`]));
  if (settings.project) note.project = loadProject(settings.project, note.url);
  note.releases = readReleases(join(dir, 'CHANGELOG.md'), note, info.dates);
  note.date = note.releases.find((r) => r.version === note.version)?.date ?? note.releases[0].date;

  // Oldalak olvasási sorrendben, az előző és a következő oldallal.
  note.pages = [];
  for (const chapter of [intro, ...note.chapters]) {
    chapter.url = `${note.url}${chapter.slug}/`;
    note.pages.push({ note, chapter, section: null, url: chapter.url, label: chapter.kind ? chapter.titleText : chapterLabel(chapter), body: chapter.bodies ?? chapter.body });
    for (const section of chapter.sections) {
      section.url = `${chapter.url}${section.slug}/`;
      note.pages.push({ note, chapter, section, url: section.url, label: section.label, body: section.body });
    }
  }
  note.pages.forEach((page, i) => { page.prev = note.pages[i - 1]; page.next = note.pages[i + 1]; });
  return note;
}

export const chapterLabel = (c) => (/^\d+$/.test(c.number) ? `${Number(c.number)}. ${c.titleText}` : c.label);

const infoFile = join('.notes', 'info.json');
if (!existsSync(infoFile)) throw new Error('Nincsenek letöltött jegyzetek. Előbb: npm run prepare-notes');
export const info = JSON.parse(readFileSync(infoFile, 'utf8'));

export const notes = config.map((settings) => loadNote(settings, info[settings.slug]));
export const releases = notes.flatMap((n) => n.releases).sort((a, b) => b.date.localeCompare(a.date));
/** Egy jegyzet színei CSS-változókként. */
export const noteColors = (note, end = '') => [['note', note.color], ['on-note', note.onColor], ['accent', note.accent], ['accent-dark', note.accentDark]].map(([name, value]) => `--${name}:${value}${end}`).join(';');

const internal = Object.fromEntries(notes.map((n) => [n.repoUrl, n.url]));

/** A repó fájlja vagy mappája a GitHubon, a megjelenített kiadás címkéjén. */
const inRepo = (note, path) => statSync(join('.notes', note.repo, path), { throwIfNoEntry: false });
const repoFileUrl = (note, href) => `${note.repoUrl}/${inRepo(note, href.split('#')[0])?.isDirectory() ? 'tree' : 'blob'}/${note.tag}/${href}`;

/**
 * A kódként írt fájlnév linkje: „data/books.txt”, „samples/ch05”, vagy csak „books.txt”, ha közvetlenül a feladatokhoz kapott fájlok között van.
 * Mélyebben fekvő fájl puszta nevéből nem lesz link, mert az többnyire az olvasó saját fájlja (index.html, Program.cs).
 */
const GIVEN = ['data', 'files', 'given-programs'];
const fileUrl = (note) => (text) => {
  const path = text.replaceAll('\\', '/').replace(/^\.\//, '').replace(/\/$/, '');
  if (!/^[\w-]+(?:[./][\w-]+)+$/.test(path) || path === 'README.md') return null;
  const found = path.includes('/')
    ? [...GIVEN, 'samples', 'solutions'].includes(path.split('/')[0]) && inRepo(note, path) && path
    : GIVEN.map((dir) => `${dir}/${path}`).find((p) => inRepo(note, p)?.isFile());
  return found ? repoFileUrl(note, found) : null;
};

/** A jegyzet linkjei a másik jegyzetre vagy részre az oldalon belül, a repó más fájljaira a GitHubra mutatnak. */
const resolveLink = ({ note, chapter }) => (href) => {
  // A fejezetre vagy a fejezet másik szakaszára mutató horgony itt külön oldal.
  if (href.startsWith('#')) {
    const anchor = decodeURIComponent(href.slice(1));
    const target = [...(chapter?.sections ?? []), ...note.chapters].find((x) => x.anchor === anchor);
    if (target) return target.url;
  }
  if (internal[href.replace(/\/$/, '')]) return internal[href.replace(/\/$/, '')];
  if (href === note.main) return note.url;
  if (note.files[href]) return note.files[href];
  if (href === note.extras?.file) return `${note.url}extras/`;
  return /^([a-z]+:|[#/])/i.test(href) ? href : repoFileUrl(note, href);
};

/** Az oldal HTML-je. Az intró h2-kkel kezdődik, a többi oldal h3-mal, ezért ott a címsorok egy szinttel feljebb kerülnek. */
export const renderPage = (page) => renderMarkdown(page.body, {
  images: page.note.images, diagrams: page.note.diagrams, resolveLink: resolveLink(page), fileUrl: fileUrl(page.note), title: page.label, shift: page.chapter.kind === 'intro' ? 0 : 1,
});
export const renderText = (note, text) => renderMarkdown(text, { images: note.images, diagrams: note.diagrams, resolveLink: resolveLink({ note }), title: note.title, shift: 0 });

// A dátum és a színminta a kódjával együtt marad egy sorban.
const keepTogether = (text) => text.replace(/\b\d{4}-\d{2}-\d{2}\b/g, '<span class="nowrap">$&</span>').replace(/<span class="swatch"[^>]*><\/span> `[^`]+`/g, '<span class="nowrap">$&</span>');
export const renderGdd = (project, section) => renderMarkdown(keepTogether(section.body), {
  images: info[project.slug].images, resolveLink: (href) => (/^([a-z]+:|#)/i.test(href) ? href : project.fileUrl + href), title: section.title, shift: 0,
});

export function formatDate(iso) {
  return new Intl.DateTimeFormat('hu-HU', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}
