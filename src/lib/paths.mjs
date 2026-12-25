import { pathBasics, paths as config } from '../../notes.config.mjs';
import { notes } from './notes.mjs';

/** ['01','02','03','08'] → „1–3. és 8. fejezet” */
export function chapterRange(slugs) {
  const runs = [];
  for (const n of slugs.map(Number)) {
    if (runs.length && runs.at(-1).at(-1) === n - 1) runs.at(-1).push(n);
    else runs.push([n]);
  }
  const parts = runs.map((r) => (r.length > 1 ? `${r[0]}–${r.at(-1)}.` : `${r[0]}.`));
  return `${parts.length > 1 ? `${parts.slice(0, -1).join(', ')} és ${parts.at(-1)}` : parts[0]} fejezet`;
}

function resolve(step) {
  if (step.missing) return step;
  const note = notes.find((n) => n.slug === step.note);
  if (!note) throw new Error(`ismeretlen jegyzet egy tanulási útban: ${step.note}`);
  const chapters = step.chapters?.map((slug) => note.chapters.find((c) => c.slug === slug) ?? (() => { throw new Error(`nincs ilyen fejezet: ${note.slug}/${slug}`); })());
  return { ...step, note, chapters, scope: step.chapters ? chapterRange(step.chapters) : 'a teljes jegyzet' };
}

export const paths = config.map((path) => ({ ...path, steps: path.steps.map(resolve) }));
export const basics = pathBasics.map(resolve);
