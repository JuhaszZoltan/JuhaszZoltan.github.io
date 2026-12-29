// Ugyanaz a feladatlap több változatban (nyelv, adatbázis-kezelő, keretrendszer): a README mindet tartalmazza, az oldal kapcsolója választ közülük.
// where: így szólítja meg a lap („### Pythonban”, „X (C#-ban: Y)”); files: csak ehhez a változathoz kell; filter: a lista szűrőjében ez alatt van.
export const LANGUAGES = {
  python: { name: 'Python', where: 'Pythonban', files: /\.py$/ },
  csharp: { name: 'C#', where: 'C#-ban', files: /\.cs$/ },
  winforms: { name: 'WinForms', where: 'WinFormsban', files: /\.(Designer\.cs|resx)$|\.winforms\./, filter: 'csharp' },
  wpf: { name: 'WPF', where: 'WPF-ben', files: /^(?!.*\.maui\.).*(\.xaml(\.cs)?$|\.wpf\.)/, filter: 'csharp' },
  maui: { name: 'MAUI', where: 'MAUI-ban', files: /\.maui\./, filter: 'csharp' },
  sql: { name: 'SQL' },
  mariadb: { name: 'MariaDB', where: 'MariaDB-ben', files: /\.mariadb\./, filter: 'sql' },
  tsql: { name: 'T-SQL', where: 'T-SQL-ben', files: /\.tsql\./, filter: 'sql' },
  sqlite: { name: 'SQLite', where: 'SQLite-ban', files: /\.sqlite\./, filter: 'sql' },
  'html-css': { name: 'HTML és CSS' },
  javascript: { name: 'JavaScript', where: 'JavaScriptben', files: /\.js$/ },
  typescript: { name: 'TypeScript', where: 'TypeScriptben', files: /\.ts$|^tsconfig\.json$/ },
};
/** A kapcsoló változatai. Ahol valamelyiknek nincs megszólítása (html-css és javascript egy lapon), ott a nyelvek csak a szűrőnek szólnak. */
export const variantsOf = (languages) => (languages.length > 1 && languages.every((l) => LANGUAGES[l]?.where) ? languages : []);
export const filterOf = (language) => LANGUAGES[language].filter ?? language;
/** Amelyik változathoz egy fájl tartozik; ha mindegyikhez kell (adatfájl), undefined. */
export const languageOf = (file, languages) => languages.find((l) => LANGUAGES[l].files?.test(file));

const NOTE = /^> .+ is megoldhatod\..*\n(?:>.*\n)*\n?/m;
const VALUE = '`[^`\\n]+`|[^`;()\\n]+';
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\#-]/g, '\\$&');
const inCode = (text, at) => text.slice(0, at).split('`').length % 2 === 0;
/** Ami csak kapcsoló nélkül (JavaScript nélkül) látszik: a változatok címsora és a zárójel. */
const both = (text) => `<span class="both">${text}</span>`;

/**
 * A változatonként eltérő részek jelölése. A „### Pythonban” alakú blokk a következő, legalább ilyen szintű címsorig tart.
 * Az „X (C#-ban: Y)”, illetve „X (T-SQL-ben: Y; SQLite-ban: Z)” alakból az első változaté az X, és azé is, amelyik nem szerepel. Kódblokkban nem cserél.
 */
export function markLanguages(text, languages) {
  const [first, ...others] = languages, names = languages.map((l) => LANGUAGES[l].where), byName = new Map(languages.map((l) => [LANGUAGES[l].where, l]));
  const name = others.map((l) => escape(LANGUAGES[l].where)).join('|');
  const pair = new RegExp(`(\`[^\`\\n]+\`|[^\\s(\`|]+) \\(((?:${name}): (?:${VALUE})(?:; (?:${name}): (?:${VALUE}))*)\\)`, 'g');
  const part = new RegExp(`(${name}): (${VALUE})(?:; |$)`, 'g');
  const lines = [], blocks = [];
  let fence = '', open = false;
  for (const line of text.replace(NOTE, '').split('\n')) {
    const ticks = line.match(/^\s*(`{3,})/)?.[1];
    if (ticks || fence) {
      if (!fence) fence = ticks; else if (ticks && line.trim() === fence) fence = '';
      lines.push(line);
      continue;
    }
    if (/^#{1,3} /.test(line)) {
      if (open) lines.push('</div>', '');
      const language = line.startsWith('### ') && byName.get(line.slice(4).trim());
      open = Boolean(language);
      if (open) {
        blocks.push(language);
        lines.push(`<div data-language="${language}">`, `<h3 class="both">${line.slice(4)}</h3>`, '');
        continue;
      }
    }
    const marked = line.replace(pair, (all, base, rest, at) => {
      if (inCode(line, at)) return all;
      const own = [...rest.matchAll(part)].map(([, where, value]) => [where, value]);
      const mine = own.map(([where]) => byName.get(where));
      return `<span data-language="${languages.filter((l) => !mine.includes(l)).join(' ')}">${base}</span>${both(' (')}${own.map(([where, value], i) => `${both(`${i ? '; ' : ''}${where}: `)}<span data-language="${mine[i]}">${value}</span>`).join('')}${both(')')}`;
    });
    const left = marked.replace(/<span class="both">.*?<\/span>/g, '').replace(/`[^`]*`/g, '').match(new RegExp(`\\((?:${names.map(escape).join('|')}): [^)]*\\)?`));
    if (left) throw new Error(`ez a változatpár nem értelmezhető: ${left[0]}`);
    lines.push(marked);
  }
  if (open) lines.push('', '</div>');
  if (blocks.some((l, i) => l !== languages[i % languages.length]) || blocks.length % languages.length) throw new Error(`a blokkok nem ebben a sorrendben, hiánytalanul állnak: ${names.join(', ')}`);
  return lines.join('\n');
}
