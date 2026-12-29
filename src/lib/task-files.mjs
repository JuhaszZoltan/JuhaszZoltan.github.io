// Egy bankbeli feladat letölthető fájljai. A prepare-notes ezeket másolja az oldalra, a tasks.mjs ezeket kínálja fel.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const IMAGE = /\.(png|jpe?g|svg)$/i;
/** sources: a feladat mappájának fájljai; linkedImages: a képek, amelyekre a szöveg linkkel (nem képként) hivatkozik; archive: a zip neve, ha kell. */
export function taskFiles(folder, text) {
  const sources = readdirSync(folder, { withFileTypes: true }).filter((e) => e.isFile() && e.name !== 'README.md' && !IMAGE.test(e.name)).map((e) => e.name);
  const linkedImages = [...new Set([...text.matchAll(/(?<!!)\[[^\]]*\]\((images\/[^)\s/]+)\)/g)].map((m) => m[1]))].filter((name) => existsSync(join(folder, name)));
  return { sources, linkedImages, archive: sources.length + linkedImages.length > 1 ? 'files.zip' : null };
}
