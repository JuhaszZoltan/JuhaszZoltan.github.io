// A feladatbank a saját repójából: a témák és a feladatok sorrendje a topics.json-ban, a feladatlap a <téma>/<feladat>/README.md-ben.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, posix } from 'node:path';
import { taskBank } from '../../notes.config.mjs';
import { renderMarkdown } from './markdown.mjs';
import { LANGUAGES, languageOf, markLanguages, variantsOf } from './languages.mjs';
import { taskFiles } from './task-files.mjs';
import { info, notes, renderText } from './notes.mjs';
import { banks, reportErrors } from './unfinished.mjs';

const { dir } = banks.tasks;
/** A szintek a könnyebbtől a nehezebb felé, a feladatbank oldalán álló magyarázattal. */
export const LEVELS = [
  { name: 'kezdő', text: 'a téma első óráihoz való, tippekkel vagy részletes útmutatóval.' },
  { name: 'alapvizsga', text: 'akkora feladat, mint az ágazati alapvizsga egyik része (weboldal, Python-program vagy hálózat).' },
  { name: 'középhaladó', text: 'a téma alapjait már önállóan használod.' },
  { name: 'vizsgaszint', text: 'a becslésem szerint akkora falat, mint a technikusi vizsga hasonló része.' },
  { name: 'haladó', text: 'annál hosszabb vagy összetettebb.' },
];
const size = (bytes) => (bytes < 1024 ? `${bytes} bájt` : `${Math.round(bytes / 1024)} KB`);

const noteBySlug = (slug) => notes.find((n) => n.slug === slug);
/** A változatok a hozzájuk való jegyzettel; ha nincs megadva nyelv, egyetlen névtelen változat. */
function withNotes(topic, languages) {
  return (languages.length ? languages : [undefined]).map((id) => ({ id, note: noteBySlug(taskBank.languageNotes[id] ?? taskBank.notes[topic.id]) }));
}
const unique = (list) => [...new Set(list)].filter(Boolean);

function readTask(topic, task) {
  const path = `${topic.id}/${task.id}`;
  if (!LEVELS.some((l) => l.name === task.level)) throw new Error(`ismeretlen szint: ${task.level}`);
  const languages = task.languages ?? topic.languages ?? [], unknown = languages.filter((l) => !LANGUAGES[l]);
  if (unknown.length) throw new Error(`ismeretlen nyelv: ${unknown.join(', ')}`);
  const choice = variantsOf(languages), several = choice.length > 1;
  // Kapcsoló nélkül egyetlen változat van, az első nyelv jegyzetével.
  const variants = withNotes(topic, several ? choice : languages.slice(0, 1));
  const source = readFileSync(join(dir, path, 'README.md'), 'utf8').replaceAll('\r\n', '\n');
  // A cím és a rövid leírás a topics.json-ból kerül az oldal elejére.
  const body = source.replace(/^# .+\n+(?:\*\*.+\*\* Ajánlott idő: .+\n)?/, '');
  if (body === source) throw new Error('a lap nem címmel kezdődik');
  const media = `/media/tasks/${path}/`;
  const { sources, linkedImages, archives } = taskFiles(join(dir, path), source, languages);
  const files = [...sources, ...linkedImages]
    .map((name) => ({ name, url: media + name, size: size(statSync(join(dir, path, name)).size), kind: extname(name).slice(1), language: several ? languageOf(name, choice) : undefined }));
  const linked = new Set();
  const resolveLink = (href) => {
    if (/^([a-z]+:|#)/i.test(href)) return notes.find((n) => n.repoUrl === href.replace(/\/$/, ''))?.url ?? href;
    // Másik feladat lapja: ../feladat/README.md vagy ../../téma/feladat/README.md
    const other = posix.join(path, href).match(/^([\w-]+\/[\w-]+)\/README\.md$/)?.[1];
    if (other && existsSync(join(dir, other, 'README.md'))) return `/tasks/${other}/`;
    const file = files.find((f) => f.name === href);
    if (!file) throw new Error(`nem létező fájlra mutat: ${href}`);
    linked.add(file.name);
    return file.url;
  };
  const html = renderMarkdown(several ? markLanguages(body, choice) : body, { images: info.tasks?.images[path] ?? {}, resolveLink, title: task.title, shift: 0 });
  // A topics.json-ban álló, de a szövegből nem hivatkozott fájl elírt linkre utal.
  const missing = files.filter((f) => !linked.has(f.name)).map((f) => f.name);
  if (missing.length) throw new Error(`a szövegben nincs (ép) link erre: ${missing.join(', ')}`);
  const inline = (text) => renderText(notes[0], text).trim().replace(/^<p>([\s\S]*)<\/p>$/, '$1');
  // A sok képet elég egyben felkínálni; egyenként a szövegből tölthetők le.
  const zips = archives.map(({ name, language }) => ({ name: name.replace('files', task.id), url: media + name, size: size(statSync(join('public', media, name)).size), language }));
  const counts = [...new Set(variants.map(({ id: l }) => files.filter((f) => !f.language || f.language === l).length))].filter(Boolean).sort((a, b) => a - b);
  return { ...task, languages, variants, notes: unique(variants.map((v) => v.note)), files: zips.length ? files.filter((f) => !linkedImages.includes(f.name)) : files, fileCount: counts.join('–') || '0', zips, html, summaryHtml: inline(task.summary), url: `/tasks/${path}/` };
}

/** Egy jegyzet kész vizsgafeladatsorai: a szakaszai, a bevezetőjük csillagai szerint a könnyebbtől a nehezebb felé. */
function readNoteTasks({ note: slug, chapter: number }) {
  const chapter = notes.find((n) => n.slug === slug).chapters.find((c) => c.number === number);
  const stars = Object.fromEntries([...chapter.body.matchAll(/^\| \*\*([A-Z]\.\d+)\*\* \|.*\| (★+) \|/gm)].map(([, n, s]) => [n, s.length]));
  return chapter.sections.map((s) => ({ title: s.titleText, url: s.url, stars: stars[s.number] ?? 2 })).sort((a, b) => a.stars - b.stars);
}

let loaded;
/** A témák a feladataikkal, kirajzolásra készen. A hibás feladat kimarad (reportErrors). */
export function loadTasks() {
  if (loaded) return loaded;
  const errors = [];
  const topics = JSON.parse(readFileSync(join(dir, banks.tasks.list), 'utf8')).topics.map((topic) => {
    const tasks = topic.tasks.flatMap((task) => {
      try { return [readTask(topic, task)]; } catch (error) { errors.push(`${topic.id}/${task.id}: ${error.message}`); return []; }
    });
    const taskNotes = unique(tasks.flatMap((t) => t.notes));
    return { ...topic, tasks, taskNotes, note: taskNotes[0] };
  });
  reportErrors('feladatbank', errors);
  for (const topic of topics) topic.tasks.forEach((t, i) => { t.prev = topic.tasks[i - 1]; t.next = topic.tasks[i + 1]; });
  const more = taskBank.fromNotes.map((m) => ({ ...m, id: `${m.note}-exams`, note: noteBySlug(m.note), taskNotes: [], tasks: readNoteTasks(m).map((t) => ({ ...t, languages: m.languages, notes: [] })), fromNote: true }));
  return (loaded = [...topics.filter((t) => t.tasks.length), ...more]);
}

/** Az összevont témák régi címei: melyik régi lapról melyik újra, melyik nyelven nyíljon meg. */
export function movedTasks() {
  const topics = loadTasks();
  return Object.entries(taskBank.moved).flatMap(([old, { topic, language }]) => (topics.some((t) => t.id === old) ? []
    : (topics.find((t) => t.id === topic)?.tasks ?? []).map((task) => ({ topic: old, task: task.id, to: `${task.url}?lang=${language}` }))));
}
