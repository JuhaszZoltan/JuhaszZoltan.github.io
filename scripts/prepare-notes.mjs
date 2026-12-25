// Letölti a jegyzetrepók legutóbbi kiadott címkéjét a .notes mappába, és webre tömöríti a képeiket.
// Használat: npm run prepare-notes            (minden jegyzet)
//            npm run prepare-notes -- python  (csak a megadottak)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { extname, join, basename } from 'node:path';
import sharp from 'sharp';
import { github, notes } from '../notes.config.mjs';

const MAX_WIDTH = 1600;
const only = process.argv.slice(2);
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

function latestTag(url) {
  const tags = git('ls-remote', '--tags', '--refs', url).split('\n')
    .map((line) => line.match(/refs\/tags\/(v(\d+)(?:\.(\d+))?(?:\.(\d+))?)$/))
    .filter(Boolean)
    .map(([, name, ...n]) => ({ name, n: n.map((x) => Number(x ?? 0)) }))
    .sort((a, b) => a.n[0] - b.n[0] || a.n[1] - b.n[1] || a.n[2] - b.n[2]);
  if (tags.length === 0) throw new Error(`nincs kiadott címke: ${url}`);
  return tags.at(-1).name;
}

async function convert(from, slug) {
  const ext = extname(from).toLowerCase();
  const outDir = join('public', 'media', slug);
  if (ext === '.svg') {
    const svg = readFileSync(from, 'utf8');
    const root = svg.match(/<svg[^>]*>/)[0];
    const box = root.match(/viewBox="[\d.-]+[ ,]+[\d.-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/);
    writeFileSync(join(outDir, basename(from)), svg);
    return { url: `/media/${slug}/${basename(from)}`, width: Math.round(box?.[1] ?? 800), height: Math.round(box?.[2] ?? 600) };
  }
  const name = basename(from, extname(from)) + '.webp';
  const info = await sharp(from).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 84 }).toFile(join(outDir, name));
  return { url: `/media/${slug}/${name}`, width: info.width, height: info.height };
}

const infoFile = join('.notes', 'info.json');
const info = existsSync(infoFile) ? JSON.parse(readFileSync(infoFile, 'utf8')) : {};
mkdirSync('.notes', { recursive: true });

for (const note of notes) {
  if (only.length && !only.includes(note.slug)) continue;
  const url = `${github}/${note.repo}.git`;
  const dir = join('.notes', note.repo);
  const tag = latestTag(url);
  if (info[note.slug]?.tag === tag && existsSync(dir)) {
    console.log(`${note.slug}: ${tag}, nem változott`);
    continue;
  }
  rmSync(dir, { recursive: true, force: true });
  git('clone', '--quiet', '--depth', '1', '--branch', tag, '-c', 'advice.detachedHead=false', url, dir);

  const outDir = join('public', 'media', note.slug);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const text = [note.main, note.extras?.file].filter(Boolean).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
  const files = readdirSync(join(dir, 'img'), { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && /\.(png|jpe?g|svg)$/i.test(e.name))
    .map((e) => join(e.parentPath, e.name))
    .map((path) => ({ path, key: path.slice(dir.length + 1).replaceAll('\\', '/') }))
    .filter(({ key }) => text.includes(key));
  const images = {};
  const queue = [...files];
  await Promise.all(Array.from({ length: cpus().length }, async () => {
    for (let f = queue.shift(); f; f = queue.shift()) images[f.key] = await convert(f.path, note.slug);
  }));
  info[note.slug] = { tag, images };
  console.log(`${note.slug}: ${tag}, ${files.length} kép`);
}
writeFileSync(infoFile, JSON.stringify(info, null, 1));
