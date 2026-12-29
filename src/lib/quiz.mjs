// A vizsgakvíz adatai a kérdésbank repójából: két vizsga (exams.json) és témánként egy kérdésfájl (questions/<téma>.json).
// A formátumot a kérdésbank README-je írja le. Hibás kérdés nem kerül az oldalra.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { notes, renderText } from './notes.mjs';
import { findChapter } from './practice.mjs';
import { banks, reportErrors } from './unfinished.mjs';

const BANK = banks.quiz.dir;
const readJson = (...path) => JSON.parse(readFileSync(join(BANK, ...path), 'utf8'));
const BLANK = 'QUIZBLANK';

const render = (text) => renderText(notes[0], text);
/** Egyetlen bekezdésnyi szöveg, a <p> nélkül. A sor eleji 1., -, #, > itt nem Markdown-jel, hanem a szöveg része. */
const inline = (text) => {
  const html = render(text.trim().replace(/^(\d+)([.)])/, '$1\\$2').replace(/^([-+*#>=_~|])(?=[\s#>=_~-]|$)/, '\\$1')).trim().replace(/^<p>([\s\S]*)<\/p>$/, '$1');
  if (!html || /<(p|ol|ul|h\d|pre|blockquote|table|hr)\b/.test(html)) throw new Error(`nem egyetlen bekezdés: ${text}`);
  return html;
};
// A <select> listájában nem lehet formázott szöveg.
const plain = (text) => text.replace(/`([^`]+)`/g, '$1').replace(/\*\*?([^*]+)\*\*?/g, '$1');

function learnMore({ note: slug, chapter, url, title }) {
  if (url) return { url, title, outside: true };
  const note = notes.find((n) => n.slug === slug);
  if (!note) throw new Error(`nincs ilyen jegyzet: ${slug}`);
  const found = findChapter(note, String(chapter));
  return { url: found.url, title: `${note.title}: ${found.label}` };
}

function prepare(q, types) {
  const need = (ok, text) => { if (!ok) throw new Error(text); };
  need(types.includes(q.type), `ezen a vizsgán nincs ilyen típus: ${q.type}`);
  need(q.question && q.explanation && q.learnMore, 'hiányzik a question, az explanation vagy a learnMore');
  const common = {
    id: q.id, type: q.type, level: q.level,
    question: render(q.type === 'fill' ? q.question.replace('____', BLANK) : q.question).trim(),
    // A mermaid-kód itt a kérdés része, ezért szövegként jelenik meg, nem ábraként.
    code: q.code && render(`\`\`\`\`${q.code.language === 'mermaid' ? 'text' : q.code.language}\n${q.code.lines.join('\n')}\n\`\`\`\``),
    explanation: inline(q.explanation), learnMore: learnMore(q.learnMore),
  };
  if (q.type === 'fill') {
    need(common.question.split(BLANK).length === 2 && q.answers?.length, 'pontosan egy ____ és legalább egy elfogadott válasz kell');
    return { ...common, question: common.question.split(BLANK), answers: q.answers };
  }
  if (q.type === 'matching') {
    need(q.pairs?.length >= 3, 'legalább három pár kell');
    const rights = [...q.pairs.map((p) => p.right), ...(q.extra ?? [])];
    need(new Set(rights).size === rights.length, 'egy választás kétszer szerepel');
    return { ...common, pairs: q.pairs.map((p) => ({ left: inline(p.left), right: plain(p.right), rightHtml: inline(p.right) })), extra: (q.extra ?? []).map(plain) };
  }
  const good = q.options?.filter((o) => o.correct === true).length;
  need(q.type === 'single' ? good === 1 : good >= 2 && good < q.options.length, `rossz a jó válaszok száma: ${good}`);
  return { ...common, options: q.options.map((o) => ({ text: inline(o.text), correct: o.correct === true, why: inline(o.why) })) };
}

let loaded;
/** A vizsgák a témáikkal és a témák kérdéseivel. A hibás kérdés kimarad (reportErrors). */
export function loadQuiz() {
  if (loaded) return loaded;
  const errors = [];
  const readTopic = (topic, types) => {
    const file = join('questions', `${topic.id}.json`);
    if (!existsSync(join(BANK, file))) return [];
    let list;
    try { list = readJson(file).questions; } catch (error) { errors.push(`${file}: ${error.message}`); return []; }
    const ids = new Set();
    return list.flatMap((q) => {
      try {
        if (ids.has(q.id)) throw new Error('ez az azonosító már szerepel');
        ids.add(q.id);
        return [prepare(q, types)];
      } catch (error) { errors.push(`${topic.id}, ${q.id}: ${error.message}`); return []; }
    });
  };
  const exams = Object.entries(readJson(banks.quiz.list)).map(([id, exam]) => ({
    id, title: exam.title.split(': ')[0], subtitle: exam.title.split(': ')[1] ?? '', minutes: exam.minutes, passPercent: exam.passPercent,
    topics: exam.topics.map((topic) => ({ ...topic, questions: readTopic(topic, exam.types) })),
  }));
  reportErrors('vizsgakvíz', errors);
  return (loaded = exams);
}
