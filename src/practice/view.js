// Az eredmények megjelenítése: konzol, táblák, hibák, az ellenőrzés sorai.
/** el('p', { class: 'x' }, 'szöveg', másikElem): a szöveg mindig szövegként kerül be. */
export function el(name, attributes = {}, ...children) {
  const element = document.createElement(name);
  for (const [key, value] of Object.entries(attributes)) {
    if (key.startsWith('on')) element.addEventListener(key.slice(2), value);
    else if (key === 'html') element.innerHTML = value;
    else if (value !== false && value != null) element.setAttribute(key, value === true ? '' : value);
  }
  element.append(...children.flat().filter((c) => c != null && c !== false));
  return element;
}

const CLASSES = { input: 'c-input', prompt: 'c-cyan', warn: 'c-yellow', error: 'c-red', ...Object.fromEntries(['red', 'green', 'yellow', 'cyan', 'blue', 'magenta', 'gray'].map((c) => [c, `c-${c}`])) };
export const consoleParts = (parts) => parts.map(([kind, text]) => (CLASSES[kind] ? el('span', { class: CLASSES[kind] }, text) : text));

const LIMIT = 100;
export function table({ columns, rows, title }, marked = [], markedTitle = '') {
  const cell = (v) => el('td', { class: v === null ? 'null' : typeof v === 'number' ? 'number' : null }, v === null ? 'NULL' : String(v));
  // A megjelölt sorok akkor is látszódjanak, ha a tábla végén vannak.
  const shown = rows.map((row, i) => [row, i]).filter(([, i]) => i < LIMIT || marked.includes(i)).slice(0, LIMIT * 2);
  return el('figure', { class: 'result-table' },
    title && el('figcaption', {}, title),
    el('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': title || 'Eredménytábla' }, el('table', {},
      el('thead', {}, el('tr', {}, columns.map((c) => el('th', { scope: 'col' }, c)))),
      el('tbody', {}, shown.map(([row, i]) => el('tr', { class: marked.includes(i) ? 'marked' : null, title: marked.includes(i) ? markedTitle : null }, row.map(cell)))))),
    el('p', { class: 'count' }, `${rows.length} sor${rows.length > shown.length ? `, ebből ${shown.length} látszik` : ''}`));
}

export const errorBox = (error) => el('div', { class: 'error-box' },
  el('p', {}, el('b', {}, `${error.line ? `Hiba a(z) ${error.line}. sorban` : 'Hiba'}: `), el('code', {}, [error.type, error.message].filter(Boolean).join(': '))),
  error.hint && el('p', {}, error.hint));

/** Két szöveg egymás mellett, az eltérő sorok megjelölve; bennük a szóköz is látszik. */
function texts(expected, actual) {
  const a = String(expected ?? '').split('\n'), b = String(actual ?? '').split('\n');
  let spaces = false;
  const lines = (mine, other) => mine.map((line, i) => {
    const end = i < mine.length - 1 ? '\n' : '';
    if (line === other[i]) return line + end;
    // A szóközt csak akkor mutatjuk ponttal, ha csak abban van az eltérés.
    const onlySpaces = other[i] !== undefined && line.replaceAll(' ', '') === other[i].replaceAll(' ', '');
    spaces ||= onlySpaces;
    return [el('mark', {}, (onlySpaces ? line.replaceAll(' ', '·') : line) || ' '), end];
  }).flat();
  const wanted = el('pre', {}, lines(a, b)), got = el('pre', {}, actual === '' || actual == null ? el('i', {}, '(semmi)') : lines(b, a));
  return el('div', {}, el('div', { class: 'versus' },
    el('div', {}, el('p', {}, 'Ennek kellene lennie'), wanted), el('div', {}, el('p', {}, 'Nálad ez van'), got)),
  spaces && el('p', { class: 'count' }, 'A szóközöket pont jelzi.'));
}

function details({ expected, actual, missing, extra, code }) {
  if (code) return el('pre', {}, code);
  if (expected == null && actual == null) return null;
  if (expected?.columns) return el('div', { class: 'versus tables' },
    table({ ...expected, title: missing?.length ? 'Ennek kellene lennie (jelölve, ami nálad hiányzik)' : 'Ennek kellene lennie' }, missing, 'Ez a sor nálad hiányzik'),
    actual && table({ ...actual, title: extra?.length ? 'Nálad ez van (jelölve, ami nem oda való)' : 'Nálad ez van' }, extra, 'Ez a sor nem oda való'));
  return texts(expected, actual);
}

/** Az ellenőrzés eredménye: minden teszt egy sor, a részletek az első hibánál látszanak. */
export function report({ tests, error, explanation }) {
  const firstBad = tests.findIndex((t) => !t.ok);
  return [
    error && errorBox(error),
    explanation && el('div', { class: 'explanation', html: explanation }),
    tests.length > 0 && el('ul', { class: 'plain-list tests' }, tests.map((t, i) => el('li', { class: t.ok ? 'good' : 'bad' },
      el('p', {}, el('b', {}, t.ok ? 'Jó' : 'Nem jó'), ` ${t.label}`),
      !t.ok && t.message && el('p', { class: 'why' }, t.message),
      i === firstBad && details(t)))),
  ].filter(Boolean);
}
