// Az oldalas feladatok (HTML, CSS, DOM) futtatása: a diák oldala egy elzárt iframe-ben él.
import { parse } from 'acorn';

let frameSource, counter = 0;
const base = new URL('.', import.meta.url).href;

/** Minden ciklus törzsének elejére őrt tesz, hogy a végtelen ciklus ne fagyassza le a lapot. A sorszámok nem változnak. */
export function guardLoops(code) {
  let tree;
  try { tree = parse(code, { ecmaVersion: 'latest', sourceType: 'script' }); } catch { return code; } // a hibát a böngésző jelzi
  const inserts = [];
  const visit = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach(visit); return; }
    if (typeof node.type !== 'string') return;
    if (/^(For|ForIn|ForOf|While|DoWhile)Statement$/.test(node.type)) {
      if (node.body.type === 'BlockStatement') inserts.push([node.body.start + 1, '__guard();']);
      else inserts.push([node.body.start, '{__guard();'], [node.body.end, '}']);
    }
    for (const [key, value] of Object.entries(node)) if (key !== 'type') visit(value);
  };
  visit(tree.body);
  // Azonos helyen a belső beszúrás van kívülről nézve később, ezért a sorrend megmarad.
  return inserts.sort((a, b) => b[0] - a[0]).reduce((text, [at, piece]) => text.slice(0, at) + piece + text.slice(at), code);
}

const inScript = (text) => text.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
function buildPage(exercise, code, config) {
  const { kind } = exercise;
  let html = kind === 'html' ? code : exercise.page ?? '';
  const css = kind === 'css' ? [exercise.style, code].filter(Boolean).join('\n') : exercise.style;
  html = html.replace(/<script\b[^>]*\bsrc=["']?(?:\.\/)?script\.js["']?[^>]*>\s*<\/script>/gi, '');
  if (css != null) {
    const style = `<style>\n${css.replace(/<\/style/gi, '<\\/style')}\n</style>`;
    const link = /<link\b[^>]*\bhref=["']?(?:\.\/)?style\.css["']?[^>]*>/i;
    if (link.test(html)) html = html.replace(link, () => style);
    else if (kind !== 'html') html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, (end) => `${style}${end}`) : style + html;
  }
  for (const [from, to] of Object.entries(config.options?.replace ?? {})) html = html.replaceAll(from, () => to);
  const settings = { ...config, code, script: kind === 'page' ? guardLoops(code) : '', responses: exercise.responses };
  const head = `<script>window.__practiceConfig = ${JSON.stringify(settings).replaceAll('<', '\\u003C')};\n${inScript(frameSource)}</script>`;
  const doctype = html.match(/^\s*(?:<!--[\s\S]*?-->\s*)*<!doctype[^>]*>/i)?.[0] ?? '';
  return `${doctype || (kind === 'html' ? '' : '<!DOCTYPE html>')}${head}${html.slice(doctype.length)}<script>window.__practiceStart?.()</script>`;
}

/** Egy iframe-et indít; az üzenetei az onMessage-be érkeznek. */
function openFrame(frame, exercise, code, config, onMessage) {
  const id = `p${++counter}`;
  const listener = ({ source, data }) => { if (source === frame.contentWindow && data?.practice === id) onMessage(data); };
  addEventListener('message', listener);
  frame.setAttribute('sandbox', 'allow-scripts allow-forms');
  frame.srcdoc = buildPage(exercise, code, { ...config, id });
  return () => removeEventListener('message', listener);
}

export async function load() {
  frameSource ??= await fetch(`${base}frame.js`).then((r) => { if (!r.ok) throw new Error('nem tölthető le: frame.js'); return r.text(); });
}

/** Az előnézet: a látható iframe-ben fut, és ott is marad, hogy ki lehessen próbálni. */
export async function preview(frame, exercise, code, onMessage) {
  await load();
  return openFrame(frame, exercise, code, {}, onMessage);
}

const hidden = (width, height) => {
  const frame = document.createElement('iframe');
  frame.title = 'Ellenőrzés';
  frame.setAttribute('aria-hidden', 'true');
  frame.tabIndex = -1;
  // Láthatatlan, de a képernyőn belül: a képernyőn kívüli idegen iframe-et a böngésző nem tördeli, minden doboz 0 méretű lenne.
  frame.style.cssText = `position:fixed;left:0;top:0;opacity:0;pointer-events:none;z-index:-1;border:0;width:${width}px;height:${height}px`;
  document.body.append(frame);
  return frame;
};
function once(exercise, code, config, size, wanted) {
  const frame = hidden(size.width ?? 1000, size.height ?? 800);
  let close;
  return new Promise((done, reject) => {
    setTimeout(() => reject(new Error('timeout')), size.timeout ?? 8000);
    close = openFrame(frame, exercise, code, config, (data) => {
      if (data.failure) reject(new Error(data.failure));
      if (data.resize) { frame.style.width = `${data.resize.width}px`; if (data.resize.height) frame.style.height = `${data.resize.height}px`; }
      if (data[wanted]) done(data[wanted]);
    });
  }).finally(() => { close(); frame.remove(); });
}

export async function check(exercise, code) {
  await load();
  const tests = exercise.tests;
  // A tesztek listája az üres kóddal: így a feladat hibája és a diák hibája nem keveredik.
  const list = await once({ ...exercise, kind: 'page', page: '' }, '', { tests }, {}, 'list');
  if (!list.length) throw new Error('az Ellenőrzés blokkban nincs test()');
  const results = await Promise.all(list.map(async ({ label, options, stages }, index) => {
    try {
      let result, storage = options.storage;
      // Több függvénynél a következő előtt újratöltődik az oldal, a localStorage megmarad.
      for (let stage = 0; stage < stages && (result?.ok ?? true); stage++) ({ storage, ...result } = await once(exercise, code, { tests, index, stage, options: { ...options, storage } }, options, 'result'));
      return { label, ...result };
    } catch (error) {
      if (error.message !== 'timeout') throw error;
      return { label, ok: false, message: 'Az oldal nem válaszolt időben. Nem végtelen ciklus?' };
    }
  }));
  return { tests: results };
}
