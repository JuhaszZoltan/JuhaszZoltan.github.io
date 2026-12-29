// Az oldalas feladatok (HTML, CSS, DOM) iframe-jében fut, minden más szkript előtt. A lappal csak üzenetben beszél.
import { describe, Failed, fakeFetch, fakeStorage, format, NeedInput, readResponses, testKit } from './js-tests.js';

const config = window.__practiceConfig;
delete window.__practiceConfig;
const post = (data) => parent.postMessage({ practice: config.id, ...data }, '*');
const logs = [], requests = [], dialogs = [];
const { options = {}, responses, code, script, tests, index, stage = 0 } = config;
let firstError = null;

const define = (name, value) => Object.defineProperty(window, name, { value, configurable: true, writable: true });
const storage = fakeStorage(options.storage);
define('localStorage', storage);
define('sessionStorage', fakeStorage());
define('fetch', fakeFetch({ ...readResponses(responses), ...options.responses }, requests));
const prompts = [...options.prompts ?? []];
define('alert', (text) => { dialogs.push(String(text)); post({ part: ['prompt', `alert: ${text}\n`] }); });
define('confirm', (text) => { dialogs.push(String(text)); return options.confirm ?? true; });
define('prompt', (text) => { dialogs.push(String(text)); return prompts.shift() ?? null; });
for (const [name, kind] of [['log', 'out'], ['info', 'out'], ['debug', 'out'], ['warn', 'warn'], ['error', 'error'], ['table', 'out']]) {
  console[name] = (...args) => {
    const text = args.map((a) => format(a)).join(' ');
    logs.push(text);
    if (logs.length < 2000) post({ part: [kind, `${text}\n`] });
  };
}
const failed = (error, line) => {
  const described = describe(error ?? 'ismeretlen hiba', line);
  firstError ??= described;
  post({ error: described });
};
addEventListener('error', (event) => {
  if (event.target !== window && event.target?.tagName) return;
  event.preventDefault();
  failed(event.error ?? { name: 'Hiba', message: event.message }, event.lineno || null);
}, true);
addEventListener('unhandledrejection', (event) => { event.preventDefault(); failed(event.reason); });
// A gyakorlóból kifelé mutató link ne vigye el az oldalt.
addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href]:not([href^="#"])');
  if (!link || event.defaultPrevented) return;
  event.preventDefault();
  post({ part: ['prompt', `(link: ${link.getAttribute('href')})\n`] });
});
addEventListener('submit', (event) => {
  if (event.defaultPrevented) return;
  event.preventDefault();
  firstError ??= { type: '', message: 'Az űrlap elküldése újratöltötte volna az oldalt.', line: null, hint: 'A submit eseménykezelőben hiányzik az event.preventDefault().' };
  post({ error: firstError });
});

// A ciklusokba írt őr: ha egy darabban 2 másodpercnél tovább fut a kód, kivétellel leállítja.
let since = 0, steps = 0;
define('__guard', () => {
  if (!since) { since = performance.now(); setTimeout(() => { since = 0; }); }
  if ((++steps & 255) === 0 && performance.now() - since > 2000) { since = 0; throw new Error('A ciklus nem áll le, ezért megszakítottam.'); }
});

const find = (target) => {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (!element) throw new Failed(`Nincs ilyen elem az oldalon: ${target}`);
  return element;
};
const text = (target) => find(target).innerText?.replace(/\s+/g, ' ').trim() ?? find(target).textContent.replace(/\s+/g, ' ').trim();
// Szövegmezőnél a böngésző a change eseményt csak akkor küldi el, amikor a felhasználó továbblép.
let typed = null;
const leave = (next) => {
  const last = typed;
  if (!last || last === next) return;
  typed = null;
  last.dispatchEvent(new Event('change', { bubbles: true }));
  last.blur();
};
const kit = {
  ...testKit(logs), requests, dialogs, source: code, text,
  $: find,
  $$: (selector) => [...document.querySelectorAll(selector)],
  click: (target) => { const element = find(target); leave(element); element.click(); },
  leave: () => leave(null),
  type(target, value) {
    const element = find(target);
    leave(element);
    element.focus();
    if (element.type === 'checkbox' || element.type === 'radio') { if (element.checked !== Boolean(value)) element.click(); return; }
    element.value = value;
    element.dispatchEvent(new InputEvent('input', { bubbles: true, data: String(value) }));
    if (element.matches('select, [type=range], [type=color], [type=date], [type=time]')) element.dispatchEvent(new Event('change', { bubbles: true }));
    else typed = element;
  },
  key(target, name) { for (const type of ['keydown', 'keyup']) find(target).dispatchEvent(new KeyboardEvent(type, { key: name, bubbles: true, cancelable: true })); },
  async resize(width, height) {
    post({ resize: { width, height } });
    for (let i = 0; i < 50 && innerWidth !== width; i++) await testKit(logs).wait(20);
    await testKit(logs).wait(30);
  },
  submit(target) { leave(null); find(target).requestSubmit(); },
  style: (target, property, pseudo) => getComputedStyle(find(target), pseudo).getPropertyValue(property.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)),
  box: (target) => { const r = find(target).getBoundingClientRect(); return { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height), right: Math.round(r.right), bottom: Math.round(r.bottom) }; },
};

const insert = (source, name) => {
  const element = document.createElement('script');
  element.textContent = `${source}\n//# sourceURL=${name}`;
  document.body.append(element);
  element.remove();
};
/** A diák kódja a test végén, valódi globális szkriptként fut. */
window.__practiceStart = () => {
  delete window.__practiceStart;
  if (script) insert(script, 'script.js');
};

if (tests !== undefined) {
  addEventListener('load', async () => {
    await document.fonts?.ready;
    // A frissen létrehozott iframe-et a böngésző egy ideig nem tördeli: addig minden doboz 0 méretű.
    for (let i = 0; i < 300 && (innerWidth !== (options.width ?? 1000) || !document.documentElement.getBoundingClientRect().width); i++) await testKit(logs).wait(10);
    const list = [];
    const test = (label, ...rest) => list.push({ label, options: typeof rest[0] === 'function' ? {} : rest.shift(), actions: rest });
    try {
      window.__practiceKit = { ...kit, test };
      insert(`window.__practiceTests = async ({ ${Object.keys(window.__practiceKit).join(', ')} }) => {${tests}\n};`, 'tests.js');
      await window.__practiceTests(window.__practiceKit);
    } catch (error) { return post({ failure: String(error?.stack ?? error) }); }
    if (index === undefined) return post({ list: list.map(({ label, options: o, actions }) => ({ label, options: o, stages: actions.length })) });
    let result = { ok: true }, crash;
    try {
      if (firstError) crash = firstError;
      if (firstError) throw new Failed(`A program hibával leállt${firstError.line ? ` (${firstError.line}. sor)` : ''}: ${firstError.message}`);
      await list[index].actions[stage]();
      if (firstError) throw new Failed(`Közben hiba keletkezett${firstError.line ? ` (${firstError.line}. sor)` : ''}: ${firstError.message}`);
    } catch (error) {
      const missing = error instanceof ReferenceError && error.message.match(/^(\S+) is not defined|variable: (\S+)/);
      result = { ok: false, ...(error instanceof Failed ? error.details : error instanceof NeedInput ? { message: 'Több prompt() van, mint kellene.' } : { message: missing ? `Nincs „${missing[1] ?? missing[2]}” nevű függvény vagy változó a programban.` : `Futás közben hiba: ${describe(error).message}` }) };
    }
    post({ result: { ...result, crash, storage: storage.entries() } });
  });
} else addEventListener('load', () => post({ loaded: true }));
