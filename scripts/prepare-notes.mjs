// Letölti a jegyzetrepók legutóbbi kiadott címkéjét a .notes mappába, és webre tömöríti a képeiket.
// Használat: npm run prepare-notes            (minden jegyzet)
//            npm run prepare-notes -- python  (csak a megadottak)
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname, extname, join } from 'node:path';
import sharp from 'sharp';
import { github, notes, quizBank, taskBank } from '../notes.config.mjs';
import { renderDiagrams } from './diagrams.mjs';
import { readNote, undatedReleases } from '../src/lib/source.mjs';
import { taskFiles } from '../src/lib/task-files.mjs';
import { banks, isWanted } from '../src/lib/unfinished.mjs';
import { warn } from '../src/lib/warn.mjs';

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

async function convert({ path: from, key }, slug) {
  const ext = extname(from).toLowerCase();
  // A mappánként ismétlődő képnevek (PONG/img/game.png) a mappa nevével együtt egyediek.
  const base = key.slice(0, -ext.length).replace(/(^|\/)img\//, '$1').replaceAll('/', '-').toLowerCase();
  const outDir = join('public', 'media', slug);
  if (ext === '.svg') {
    const svg = readFileSync(from, 'utf8');
    const root = svg.match(/<svg[^>]*>/)[0];
    const box = root.match(/viewBox="[\d.-]+[ ,]+[\d.-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/);
    writeFileSync(join(outDir, `${base}.svg`), svg);
    return { url: `/media/${slug}/${base}.svg`, width: Math.round(box?.[1] ?? 800), height: Math.round(box?.[2] ?? 600) };
  }
  const name = `${base}.webp`;
  const info = await sharp(from).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 84 }).toFile(join(outDir, name));
  return { url: `/media/${slug}/${name}`, width: info.width, height: info.height };
}

/** A szövegben hivatkozott képek webre alakítva: a hivatkozás szövege → a kép adatai. */
async function convertImages(dir, slug, text) {
  const outDir = join('public', 'media', slug);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const queue = readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && /\.(png|jpe?g|svg)$/i.test(e.name))
    .map((e) => join(e.parentPath, e.name))
    .map((path) => ({ path, key: path.slice(dir.length + 1).replaceAll('\\', '/') }))
    .filter(({ key }) => text.includes(key));
  const images = {};
  await Promise.all(Array.from({ length: cpus().length }, async () => {
    for (let f = queue.shift(); f; f = queue.shift()) images[f.key] = await convert(f, slug);
  }));
  return images;
}

/** A kiadáshoz csatolt, Windowson indítható játékok: cím, letöltési cím, méret. Ami nincs fent a kiadásnál, kimarad. */
async function findGames(dir, { repo, games }, tag) {
  const listed = [...readFileSync(join(dir, games), 'utf8').matchAll(/^ {4}"[^"]+": \("(\w+)", "([^"]+)"/gm)];
  if (!listed.length) throw new Error(`${repo}: nincs játék a ${games} fájlban`);
  // Ha egy játék nem változott, a javítókiadásban a korábbi változat zipje van, a régi verziószámmal a nevében.
  const versions = [...readFileSync(join(dir, 'CHANGELOG.md'), 'utf8').matchAll(/^## \[(\d[\d.]*)\]/gm)].map(([, v]) => `v${v}`);
  const names = [tag, ...versions.slice(versions.indexOf(tag) + 1)];
  const found = await Promise.all(listed.map(async ([, file, title]) => {
    for (const name of names) {
      const url = `${github}/${repo}/releases/download/${tag}/${file}-${name}-win-x64.zip`;
      const response = await fetch(url);
      await response.body?.cancel();
      if (response.ok) return { title, url, size: Math.round(response.headers.get('content-length') / 1e6) };
    }
    console.warn(`${repo}: a ${tag} kiadásnál nincs letölthető zip: ${file}`);
    return null;
  }));
  return found.filter(Boolean);
}

/** Ahol a CHANGELOG.md csak a verziószámot írja, ott a kiadás napja a címkézett commit napja. Címke nélküli változat kimarad. */
function findDates(dir) {
  const dates = {};
  for (const version of undatedReleases(dir)) {
    const tag = `refs/tags/v${version}`;
    try {
      git('-C', dir, 'fetch', '--quiet', '--depth', '1', 'origin', `${tag}:${tag}`);
      dates[version] = git('-C', dir, 'log', '-1', '--format=%cs', tag).trim();
    } catch {
      console.warn(`${dir}: a CHANGELOG.md ${version} változatához nincs címke`);
    }
  }
  return dates;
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
  // A jegyzet a fejezetek állapotára címkével hivatkozik; a check ezekből tudja, megvannak-e a fájlok.
  git('-C', dir, 'fetch', '--quiet', '--depth', '1', '--filter=blob:none', 'origin', 'refs/tags/*:refs/tags/*');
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

  const text = readNote(dir, note) + (note.extras ? readFileSync(join(dir, note.extras.file), 'utf8') : '');
  const images = await convertImages(dir, note.slug, text);
  info[note.slug] = { tag, images, diagrams: await renderDiagrams(text), games: note.games ? await findGames(dir, note, tag) : [], dates: findDates(dir) };
  console.log(`${note.slug}: ${tag}, ${Object.keys(images).length} kép`);
}

/** A külön repóból épülő oldalaknak nincs kiadásuk: mindig a repó mostani állapota kerül az oldalra. */
function cloneBank(page, repo) {
  if (process.env[page === 'quiz' ? 'QUIZ_BANK' : 'TASK_BANK']) return;
  rmSync(banks[page].dir, { recursive: true, force: true });
  git('clone', '--quiet', '--depth', '1', `${github}/${repo}.git`, banks[page].dir);
  console.log(`${page}: ${git('-C', banks[page].dir, 'rev-parse', '--short', 'HEAD').trim()}`);
}

/** A feladatok képei és letölthető forrásfájljai a public/media/tasks mappába kerülnek. */
async function prepareTasks() {
  const { dir } = banks.tasks;
  rmSync(join('public', 'media', 'tasks'), { recursive: true, force: true });
  info.tasks = { images: {} };
  for (const topic of JSON.parse(readFileSync(join(dir, banks.tasks.list), 'utf8')).topics) {
    for (const task of topic.tasks) {
      const path = `${topic.id}/${task.id}`, from = join(dir, path), to = join('public', 'media', 'tasks', path);
      if (!existsSync(join(from, 'README.md'))) continue;
      info.tasks.images[path] = await convertImages(from, `tasks/${path}`, readFileSync(join(from, 'README.md'), 'utf8'));
      const { sources, linkedImages, archives } = taskFiles(from, readFileSync(join(from, 'README.md'), 'utf8'), task.languages ?? topic.languages);
      if (linkedImages.length) mkdirSync(join(to, 'images'), { recursive: true });
      for (const name of [...sources, ...linkedImages]) copyFileSync(join(from, name), join(to, name));
      // Egyben is letölthető, a mappákkal együtt: így a kiinduló oldal rögtön megtalálja a képeit.
      for (const { name, files } of archives) execFileSync('zip', ['-q', '-X', name, ...files], { cwd: to });
    }
  }
}

for (const [page, repo, prepare] of [['quiz', quizBank], ['tasks', taskBank.repo, prepareTasks]]) {
  if (!isWanted(page) || (only.length && !only.includes(page))) continue;
  // Ha nem sikerül, csak ez az oldal marad ki.
  try { cloneBank(page, repo); await prepare?.(); } catch (error) {
    if (process.env.STRICT_BANKS) throw error;
    warn(`${repo}: ${error.message}`);
  }
}
writeFileSync(infoFile, JSON.stringify(info, null, 1));
