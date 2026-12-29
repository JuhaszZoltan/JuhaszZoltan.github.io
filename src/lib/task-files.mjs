// Egy bankbeli feladat letölthető fájljai. A prepare-notes ezeket másolja az oldalra, a tasks.mjs ezeket kínálja fel.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { languageOf, variantsOf } from './languages.mjs';

const IMAGE = /\.(png|jpe?g|svg)$/i;
/** sources: a feladat mappájának fájljai; linkedImages: a képek, amelyekre a szöveg linkkel (nem képként) hivatkozik; archives: a zipek; ha a fájlok nyelvenként eltérnek, nyelvenként egy. */
export function taskFiles(folder, text, languages = []) {
  const sources = readdirSync(folder, { withFileTypes: true }).filter((e) => e.isFile() && e.name !== 'README.md' && !IMAGE.test(e.name)).map((e) => e.name);
  const linkedImages = [...new Set([...text.matchAll(/(?<!!)\[[^\]]*\]\((images\/[^)\s/]+)\)/g)].map((m) => m[1]))].filter((name) => existsSync(join(folder, name)));
  const all = [...sources, ...linkedImages];
  const variants = variantsOf(languages), separate = all.some((name) => languageOf(name, variants));
  const archives = (separate ? variants : [undefined])
    .map((language) => ({ language, name: `files${language ? `-${language}` : ''}.zip`, files: all.filter((f) => !language || [undefined, language].includes(languageOf(f, variants))) }))
    .filter(({ files }) => files.length > 1);
  return { sources, linkedImages, archives };
}
