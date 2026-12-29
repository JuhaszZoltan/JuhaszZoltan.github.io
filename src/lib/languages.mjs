// Ugyanaz a feladatlap több nyelven: a README mindkettőt tartalmazza, az oldal kapcsolója választ közülük.
export const LANGUAGES = {
  python: { name: 'Python', heading: '### Pythonban', extension: '.py' },
  csharp: { name: 'C#', heading: '### C#-ban', extension: '.cs' },
  sql: { name: 'SQL' },
  'html-css': { name: 'HTML és CSS' },
  javascript: { name: 'JavaScript' },
};
/** Amelyik nyelvhez egy fájl tartozik; ha mindegyikhez kell (adatfájl), undefined. */
export const languageOf = (file, languages) => languages.find((l) => LANGUAGES[l].extension && file.endsWith(LANGUAGES[l].extension));

const NOTE = /^> Pythonban és C#-ban is megoldhatod\..*\n(?:>.*\n)*\n?/m;
const PAIR = /(`[^`\n]+`|[^\s(`|]+) \(C#-ban: (`[^`\n]+`|[^)\n]+)\)/g;
const inCode = (text, at) => text.slice(0, at).split('`').length % 2 === 0;
/** Ami csak kapcsoló nélkül (JavaScript nélkül) látszik: a nyelvek címsora és a zárójel. */
const both = (text) => `<span class="both">${text}</span>`;

/**
 * A nyelvenként eltérő részek jelölése. A „### Pythonban” és a „### C#-ban” blokk a következő címsorig tart,
 * az „X (C#-ban: Y)” párból a Python az X, a C# az Y. Kódblokkban nem cserél.
 */
export function markLanguages(text) {
  const lines = [];
  let fence = '', open = false;
  for (const line of text.replace(NOTE, '').split('\n')) {
    const ticks = line.match(/^\s*(`{3,})/)?.[1];
    if (ticks || fence) {
      if (!fence) fence = ticks; else if (ticks && line.trim() === fence) fence = '';
      lines.push(line);
      continue;
    }
    if (/^#{1,6} /.test(line)) {
      if (open) lines.push('</div>', '');
      const language = Object.keys(LANGUAGES).find((l) => LANGUAGES[l].heading === line.trim());
      open = Boolean(language);
      if (open) { lines.push(`<div data-language="${language}">`, `<h3 class="both">${line.slice(4)}</h3>`, ''); continue; }
    }
    lines.push(line.replace(PAIR, (all, python, csharp, at) => (inCode(line, at) ? all
      : `<span data-language="python">${python}</span>${both(' (C#-ban: ')}<span data-language="csharp">${csharp}</span>${both(')')}`)));
  }
  if (open) lines.push('', '</div>');
  return lines.join('\n');
}
