// A C#-gyakorlók motorja: az engines/csharp projektből (.NET 10 SDK kell hozzá) két fájl lesz.
//   engine.bin.gz: a .NET futtatókörnyezet és a fordító; refs.bin.gz: amihez a fordító a diák programját ellenőrzi.
// A kész motor az engines/csharp/out mappában marad; csak akkor épül újra, ha a forrása változott.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { gzipSync } from 'node:zlib';

const source = join('engines', 'csharp'), ready = join(source, 'out'), publish = join(source, 'publish');
const REFERENCES = ['System.Runtime', 'System.Console', 'System.Linq', 'System.Collections', 'System.Collections.Concurrent', 'System.Memory', 'System.Threading', 'System.Threading.Thread', 'System.Text.RegularExpressions', 'System.Runtime.Extensions'];

/** darabszám, majd név (hossz és UTF-8), hossz, tartalom; a C# BinaryReader is így olvassa. */
function pack(files) {
  const int = (n) => { const b = Buffer.alloc(4); b.writeInt32LE(n); return b; };
  return Buffer.concat([int(files.length), ...files.flatMap(([name, bytes]) => [Buffer.from([name.length]), Buffer.from(name), int(bytes.length), bytes])]);
}
const mark = () => {
  const hash = createHash('sha256').update(readFileSync(import.meta.filename));
  for (const part of ['runner', 'console']) for (const f of readdirSync(join(source, part)).filter((x) => /\.(cs|csproj)$/.test(x)).sort()) hash.update(readFileSync(join(source, part, f)));
  return hash.digest('hex');
};

function make() {
  rmSync(ready, { recursive: true, force: true });
  rmSync(publish, { recursive: true, force: true });
  mkdirSync(ready, { recursive: true });
  try {
    execFileSync('dotnet', ['publish', join(source, 'runner', 'PracticeRunner.csproj'), '-c', 'Release', '-o', publish, '-v', 'quiet', '--nologo'], { encoding: 'utf8', stdio: 'pipe' });
  } catch (error) { throw new Error(`a C# motorja nem fordult le (.NET 10 SDK kell hozzá):\n${error.stdout ?? error.message}`); }
  const framework = join(publish, 'wwwroot', '_framework');
  const sdk = execFileSync('dotnet', ['--list-sdks'], { encoding: 'utf8' }).match(/^10\..*\[(.+)\]/m)[1];
  const packs = join(dirname(sdk), 'packs', 'Microsoft.NETCore.App.Ref');
  const refs = join(packs, readdirSync(packs).filter((v) => v.startsWith('10.')).sort().at(-1), 'ref', 'net10.0');
  const save = (name, files) => writeFileSync(join(ready, name), gzipSync(pack(files), { level: 9 }));
  save('engine.bin.gz', readdirSync(framework).filter((f) => f.endsWith('.wasm') || f === 'icudt_no_CJK.dat').map((f) => [f, readFileSync(join(framework, f))]));
  save('refs.bin.gz', [...REFERENCES.map((r) => [`${r}.dll`, readFileSync(join(refs, `${r}.dll`))]), ['PracticeConsole.dll', readFileSync(join(source, 'console', 'bin', 'Release', 'net10.0', 'PracticeConsole.dll'))]]);
  for (const f of ['dotnet.js', 'dotnet.runtime.js', 'dotnet.native.js']) cpSync(join(framework, f), join(ready, f));
  rmSync(publish, { recursive: true });
  writeFileSync(join(ready, 'source.txt'), mark());
}

/** A mappa nevében és a böngésző tárában is a tartalom lenyomata áll: új motornál minden darab egyszerre cserélődik. */
export function buildCsharp(out) {
  const stamp = join(ready, 'source.txt');
  if (!existsSync(stamp) || readFileSync(stamp, 'utf8') !== mark()) make();
  const hash = createHash('sha256'), files = readdirSync(ready).filter((f) => f !== 'source.txt').sort();
  for (const f of files) hash.update(readFileSync(join(ready, f)));
  const version = hash.digest('hex').slice(0, 12);
  for (const f of files) cpSync(join(ready, f), join(out, version, f));
  return version;
}
