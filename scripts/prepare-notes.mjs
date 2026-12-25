// Letölti a jegyzetrepók legutóbbi kiadott címkéjét a .notes mappába, és webre tömöríti a képeiket.
// Használat: npm run prepare-notes            (minden jegyzet)
//            npm run prepare-notes -- python  (csak a megadottak)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { basename, dirname, extname, join } from 'node:path';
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

/** A szövegben hivatkozott képek webre alakítva: a hivatkozás szövege → a kép adatai. */
async function convertImages(dir, slug, text) {
  const outDir = join('public', 'media', slug);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const queue = readdirSync(join(dir, 'img'), { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && /\.(png|jpe?g|svg)$/i.test(e.name))
    .map((e) => join(e.parentPath, e.name))
    .map((path) => ({ path, key: path.slice(dir.length + 1).replaceAll('\\', '/') }))
    .filter(({ key }) => text.includes(key));
  const images = {};
  await Promise.all(Array.from({ length: cpus().length }, async () => {
    for (let f = queue.shift(); f; f = queue.shift()) images[f.key] = await convert(f.path, slug);
  }));
  return images;
}

/** A jegyzet mintaprojektjének tervdokumentuma (GDD) a projekt repójának main ágáról. */
async function prepareProject({ repo, slug, gdd }) {
  const url = `${github}/${repo}.git`;
  const dir = join('.notes', repo);
  const commit = git('ls-remote', url, 'refs/heads/main').slice(0, 40);
  if (info[slug]?.commit === commit && existsSync(dir)) {
    console.log(`${slug}: ${commit.slice(0, 7)}, nem változott`);
    return;
  }
  rmSync(dir, { recursive: true, force: true });
  git('clone', '--quiet', '--depth', '1', '--branch', 'main', '--filter=blob:none', '--sparse', url, dir);
  git('-C', dir, 'sparse-checkout', 'set', dirname(gdd));
  info[slug] = { commit, images: await convertImages(join(dir, dirname(gdd)), slug, readFileSync(join(dir, gdd), 'utf8')) };
  console.log(`${slug}: ${commit.slice(0, 7)}, ${Object.keys(info[slug].images).length} kép`);
}

const infoFile = join('.notes', 'info.json');
const info = existsSync(infoFile) ? JSON.parse(readFileSync(infoFile, 'utf8')) : {};
mkdirSync('.notes', { recursive: true });

for (const note of notes) {
  if (only.length && !only.includes(note.slug)) continue;
  if (note.project) await prepareProject(note.project);
  const url = `${github}/${note.repo}.git`;
  const dir = join('.notes', note.repo);
  const tag = latestTag(url);
  if (info[note.slug]?.tag === tag && existsSync(dir)) {
    console.log(`${note.slug}: ${tag}, nem változott`);
    continue;
  }
  rmSync(dir, { recursive: true, force: true });
  git('clone', '--quiet', '--depth', '1', '--branch', tag, '-c', 'advice.detachedHead=false', url, dir);

  const text = [note.main, note.extras?.file].filter(Boolean).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
  const images = await convertImages(dir, note.slug, text);
  info[note.slug] = { tag, images };
  console.log(`${note.slug}: ${tag}, ${Object.keys(images).length} kép`);
}
writeFileSync(infoFile, JSON.stringify(info, null, 1));
