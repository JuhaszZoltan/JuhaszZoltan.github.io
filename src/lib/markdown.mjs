// A jegyzetek Markdownja → HTML. A PDF-nek szóló jelöléseket is itt értelmezzük.
import { createHash } from 'node:crypto';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { createHighlighter } from 'shiki';
import { toString } from 'hast-util-to-string';
import { unified } from 'unified';
import { SKIP, visit } from 'unist-util-visit';

const MAX = { width: 760, height: 620 };
const LANGS = ['csharp', 'python', 'xml', 'http', 'json', 'sql', 'razor', 'shellscript', 'powershell', 'javascript', 'typescript', 'html', 'css', 'yaml'];
const ALIAS = { cshtml: 'razor', sh: 'shellscript', js: 'javascript', ts: 'typescript' };
const COLORS = { 'zöld': 'green', 'piros': 'red', 'sárga': 'yellow', 'cián': 'cyan', 'szürke': 'gray', 'kék': 'blue', 'lila': 'magenta' };

// A kiemelés osztályokat ad (.t-key, .t-str…), a színük a stíluslapban van, világos és sötét változatban.
const TOKENS = {
  '#000000': null, '#000001': 'key', '#000002': 'str', '#000003': 'com', '#000004': 'typ',
};
const token = (foreground, ...scope) => ({ scope, settings: { foreground } });
const theme = {
  name: 'site', type: 'light', fg: '#000000', bg: '#FFFFFF',
  settings: [
    { settings: { foreground: '#000000' } },
    token('#000001', 'keyword', 'storage', 'constant.language', 'entity.name.tag', 'variable.language', 'support.type.property-name.json', 'support.type.primitive'),
    token('#000000', 'keyword.operator'),
    token('#000001', 'keyword.operator.expression', 'keyword.operator.new', 'keyword.operator.logical.python', 'keyword.operator.word'),
    token('#000002', 'string', 'punctuation.definition.string', 'constant.character'),
    token('#000000', 'meta.interpolation', 'meta.template.expression', 'meta.embedded.line', 'meta.fstring.python constant.character.format.placeholder'),
    token('#000003', 'comment', 'punctuation.definition.comment'),
    token('#000004', 'entity.name.type', 'entity.name.class', 'support.class', 'support.type.python', 'support.function.builtin.python', 'entity.other.attribute-name', 'entity.other.inherited-class'),
  ],
};
const classes = {
  span(node) {
    const color = String(node.properties.style ?? '').match(/#0{5}\d/)?.[0];
    delete node.properties.style;
    if (TOKENS[color]) node.properties.class = `t-${TOKENS[color]}`;
  },
  line(node) {
    node.children = node.children.flatMap((n) => (n.tagName === 'span' && !n.properties.class ? n.children : [n]));
  },
};
const highlighter = await createHighlighter({ themes: [theme], langs: LANGS });

export const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const plainText = (title) => title.replace(/`([^`]*)`/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/\\([*_<#])/g, '$1');
export const inlineHtml = (title) => title.split(/(`[^`]*`)/).map((part) => (part.startsWith('`')
  ? `<code>${escapeHtml(part.slice(1, -1))}</code>`
  : escapeHtml(part.replace(/\\([*_<#])/g, '$1')).replace(/\*([^*]+)\*/g, '<em>$1</em>'))).join('');

const h = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

function preprocess(source, title) {
  return source
    .replace(/<!-- pdf-only\n[\s\S]*?\n(?:> ?)*-->/g, '')
    .replace(/<!-- pdf-svg-begin: (\S+) -->[\s\S]*?<!-- pdf-svg-end -->/g, (_, src) => `![UI-vázlat: ${title.replace(/[[\]]/g, '')}](${src})`)
    // Az időbecslés a tanárnak szól, a PDF sem tartalmazza.
    .replace(/^\| \*\*Becsült idő\*\* \|.*\n/gm, '');
}

/** <!-- színek: 1:1-11 cián; 2:32-37 sárga --> vagy <!-- szín: cián: egyik|másik --> → soronként és oszloponként egy szín */
function readColors(comment, lines) {
  const m = comment.match(/^<!-- (színek|szín): (.*?)(?: \[sötét\])? -->$/);
  if (!m) return null;
  const grid = lines.map((l) => Array(l.length).fill(null));
  if (m[1] === 'színek') {
    for (const part of m[2].split(';').map((p) => p.trim()).filter(Boolean)) {
      const [, row, from, to, name] = part.match(/^(\d+):(\d+)-(\d+) (\S+)$/);
      grid[row - 1].fill(COLORS[name], from - 1, Number(to));
    }
    return grid;
  }
  const rules = m[2].split(';').flatMap((part) => {
    const at = part.indexOf(':');
    return part.slice(at + 1).split('|').map((w) => [w.trim(), COLORS[part.slice(0, at).trim()]]);
  }).filter(([w]) => w).sort((a, b) => b[0].length - a[0].length);
  lines.forEach((line, y) => {
    for (const [word, color] of rules) {
      for (let at = line.indexOf(word); at !== -1; at = line.indexOf(word, at + word.length)) {
        if (grid[y].slice(at, at + word.length).every((c) => !c)) grid[y].fill(color, at, at + word.length);
      }
    }
  });
  return grid;
}

function consoleBlock(value, grid) {
  const children = [];
  value.split('\n').forEach((line, y) => {
    if (y) children.push(text('\n'));
    const colors = grid?.[y] ?? Array(line.length).fill(null);
    // «…»: amit a felhasználó gépel be
    for (const m of line.matchAll(/«[^»]*»/g)) {
      if (colors.slice(m.index, m.index + m[0].length).every((c) => !c)) colors.fill('input', m.index, m.index + m[0].length);
    }
    for (let from = 0; from < line.length;) {
      let to = from + 1;
      while (to < line.length && colors[to] === colors[from]) to++;
      const piece = text(line.slice(from, to));
      children.push(colors[from] ? h('span', { className: [`c-${colors[from]}`] }, [piece]) : piece);
      from = to;
    }
  });
  return h('pre', { className: ['console'], tabIndex: 0 }, [h('code', {}, children)]);
}

function codeBlock(value, lang) {
  if (!lang || lang === 'text') return h('pre', { className: ['plain'], tabIndex: 0 }, [h('code', {}, [text(value)])]);
  const name = ALIAS[lang] ?? lang;
  const root = highlighter.codeToHast(value, { lang: LANGS.includes(name) ? name : 'text', theme: 'site', transformers: [classes] });
  const pre = root.children[0];
  pre.properties = { tabIndex: 0 };
  return h('div', { className: ['code'], 'data-lang': lang }, [pre]);
}

// A mermaid-ábrákat a prepare-notes rajzolja meg előre (scripts/diagrams.mjs), a kódjukból képzett kulccsal.
export const diagramKey = (code) => createHash('sha1').update(code).digest('hex').slice(0, 10);
export function findDiagrams(source) {
  const codes = new Set();
  visit(unified().use(remarkParse).use(remarkGfm).parse(source), 'code', (node) => { if (node.lang === 'mermaid') codes.add(node.value); });
  return [...codes];
}
function diagramBlock(code, diagrams) {
  const diagram = diagrams?.[diagramKey(code)];
  if (!diagram) throw new Error(`hiányzó ábra: ${code.slice(0, 80)}`);
  return h('figure', { className: ['diagram'], tabIndex: 0, 'data-pagefind-ignore': '', style: `--width:${diagram.width}px` }, [{ type: 'raw', value: diagram.svg }]);
}

/** A kódblokkokat már a Markdown-fában kész HTML-re cseréli. */
function remarkCode({ diagrams }) {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang === 'mermaid') { node.data = { hBlock: diagramBlock(node.value, diagrams) }; return; }
      const before = parent.children[index - 1];
      const colors = before?.type === 'html' ? readColors(before.value, node.value.split('\n')) : null;
      const label = parent.children.slice(0, index).findLast((n) => n.type === 'paragraph');
      const sample = label && label === parent.children[index - (colors ? 2 : 1)] && /^\*?\*?Minta kimenet/.test(label.children[0]?.children?.[0]?.value ?? '');
      const isConsole = (node.lang === 'text') && (colors || sample || /«[^»]*»/.test(node.value));
      node.data = { hBlock: isConsole ? consoleBlock(node.value, colors) : codeBlock(node.value, node.lang) };
    });
  };
}

const isSpace = (n) => n.type === 'text' && !n.value.trim();
const solid = (node) => node.children.filter((n) => !isSpace(n));
const strongOnly = (node) => {
  const kids = solid(node);
  return kids.length === 1 && kids[0].tagName === 'strong' ? kids[0] : null;
};
function trimColon(node) {
  const last = node.children.at(-1);
  if (last?.type === 'text') last.value = last.value.replace(/:\s*$/, '');
}

function boxKind(title) {
  if (/^Új elem/.test(title)) return 'new';
  if (/^Háttér/.test(title)) return 'aside';
  if (/^(Tipikus hiba|Vigyázz|Figyelem)/.test(title)) return 'trap';
  return 'tip';
}

/** A szövegben kódként írt fájlnévből link lesz, ha a jegyzet repójában megvan a fájl: feladatonként az első előfordulásnál. */
function linkFiles(tree, fileUrl) {
  let seen = new Set();
  visit(tree, 'element', (node, index, parent) => {
    if (/^h[1-6]$/.test(node.tagName)) { seen = new Set(); return SKIP; }
    if (node.tagName === 'a') { seen.add(String(node.properties.href).split('#')[0]); return SKIP; }
    if (node.tagName === 'pre' || node.tagName === 'svg') return SKIP;
    if (node.tagName !== 'code') return;
    const href = fileUrl(toString(node));
    if (href && !seen.has(href)) {
      seen.add(href);
      parent.children[index] = h('a', { href }, [node]);
    }
    return SKIP;
  });
}

function rehypeNote({ images, resolveLink, fileUrl, shift }) {
  return (tree) => {
    // A szakaszokat a jegyzetben elválasztó vonal zárja, itt a lapozó.
    while (tree.children.length && (isSpace(tree.children.at(-1)) || tree.children.at(-1).tagName === 'hr')) tree.children.pop();
    visit(tree, 'comment', (_, index, parent) => { parent.children.splice(index, 1); return [SKIP, index]; });

    visit(tree, 'element', (node) => {
      const m = node.tagName.match(/^h([1-6])$/);
      if (m) node.tagName = `h${Math.max(2, m[1] - shift)}`;
      if (node.tagName === 'a') {
        node.properties.href = resolveLink(String(node.properties.href ?? ''));
      }
      if (node.tagName !== 'img') return;
      const image = images[node.properties.src];
      if (!image) throw new Error(`hiányzó kép: ${node.properties.src}`);
      // A magas folyamatábra teljes szélességű, és külön is megnyitható, mert kicsinyítve olvashatatlan.
      const tall = image.url.endsWith('.svg') && image.height > MAX.height && image.height > image.width * 1.2;
      const asked = Number(node.properties.width) || (tall && Math.min(image.width, MAX.width)) || Math.min(image.width, MAX.width, (MAX.height * image.width) / image.height);
      node.properties = {
        src: image.url, alt: node.properties.alt ?? '', loading: 'lazy', decoding: 'async',
        width: Math.round(asked), height: Math.round((asked * image.height) / image.width),
        className: tall ? ['drawing', 'tall'] : image.url.endsWith('.svg') ? ['drawing'] : [],
      };
    });

    if (fileUrl) linkFiles(tree, fileUrl);

    // Önálló képből ábra lesz, a leírása a képaláírás.
    visit(tree, { tagName: 'p' }, (node, index, parent) => {
      const kids = solid(node);
      if (kids.length !== 1 || kids[0].tagName !== 'img') return;
      const image = kids[0];
      const caption = image.properties.alt;
      const isRaw = node.properties.className?.includes('figure');
      const figure = h('figure', {}, [image.properties.className.includes('tall')
        ? h('a', { href: image.properties.src, ariaLabel: `${caption}, megnyitás külön` }, [image]) : image]);
      if (!isRaw && caption && !caption.startsWith('UI-vázlat')) {
        image.properties.alt = '';
        figure.children.push(h('figcaption', {}, [text(caption)]));
      }
      parent.children[index] = figure;
    });

    // Dobozok
    visit(tree, 'element', (node) => {
      const byClass = { trap: 'trap', decision: 'tip' }[node.properties.className?.[0]];
      if (node.tagName !== 'blockquote' && !(node.tagName === 'div' && byClass)) return;
      const first = solid(node)[0];
      const strong = first?.tagName === 'p' ? solid(first)[0] : null;
      const title = strong?.tagName === 'strong' ? toString(strong) : '';
      if (!title && !byClass) return;
      node.tagName = 'section';
      node.properties = { className: ['box', byClass ?? boxKind(title)] };
      if (first && strongOnly(first)) {
        trimColon(strong);
        first.tagName = 'h2';
        first.properties = { className: ['box-title'] };
        first.children = strong.children;
      }
    });

    // Az önálló „Működés:” sorokból címsor lesz: h2, vagy h3, ha már volt h2 fölötte.
    let level = 2;
    const label = (parent, inBox) => {
      for (const node of parent.children) {
        if (node.type !== 'element') continue;
        if (node.tagName === 'h2' && !node.properties.className && !inBox) level = 3;
        if (node.tagName === 'section' || node.tagName === 'div') label(node, inBox || node.tagName === 'section');
        if (node.tagName !== 'p') continue;
        const strong = strongOnly(node);
        if (!strong || !/:\s*$/.test(toString(strong))) continue;
        trimColon(strong);
        node.tagName = inBox ? 'h3' : `h${level}`;
        node.properties = { className: ['label'] };
        node.children = strong.children;
      }
    };
    label(tree, false);

    visit(tree, { tagName: 'table' }, (node, index, parent) => {
      const head = node.children.find((n) => n.tagName === 'thead');
      const compare = node.properties.className?.includes('compare');
      if (head && !toString(head).trim()) {
        node.children = node.children.filter((n) => n !== head);
        node.properties.className = ['facts'];
        visit(node, { tagName: 'tr' }, (row) => {
          const cell = row.children.find((n) => n.tagName === 'td');
          if (cell) { cell.tagName = 'th'; cell.properties = { scope: 'row' }; }
        });
      }
      visit(node, { tagName: 'td' }, (cell) => { delete cell.properties.vAlign; });
      parent.children[index] = h('div', { className: ['table', ...(compare ? ['compare'] : [])], tabIndex: 0 }, [node]);
      return SKIP;
    });
  };
}

export function renderMarkdown(source, { images, diagrams, resolveLink, fileUrl, title, shift }) {
  // A kész kódblokkok a nyers HTML újraelemzése (rehype-raw) után kerülnek vissza a helyükre.
  const blocks = [];
  const processor = unified()
    .use(remarkParse).use(remarkGfm).use(remarkCode, { diagrams })
    .use(remarkRehype, {
      allowDangerousHtml: true,
      handlers: { code: (_, node) => h('div', { dataBlock: String(blocks.push(node.data.hBlock) - 1) }) },
    })
    .use(rehypeRaw)
    .use(() => (tree) => visit(tree, 'element', (node, index, parent) => {
      if (node.properties.dataBlock === undefined) return;
      parent.children[index] = blocks[node.properties.dataBlock];
      return SKIP;
    }))
    .use(rehypeNote, { images, resolveLink, fileUrl, shift })
    .use(rehypeStringify, { allowDangerousHtml: true });
  return String(processor.processSync(preprocess(source, title)));
}
