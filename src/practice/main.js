// A gyakorlók oldala a böngészőben: szerkesztő, futtatás, ellenőrzés, tippek, haladás.
import { createEditor } from './editor.js';
import { CSHARP_STORE } from './csharp-store.js';
import * as runner from './runner.js';
import * as store from './store.js';
import { consoleParts, el, errorBox, report, table } from './view.js';

const isPage = (kind) => ['page', 'html', 'css'].includes(kind);
const LOADING = {
  python: 'Betöltöm a Pythont. Az első alkalommal ez néhány megabájt letöltése…',
  csharp: 'Betöltöm a C#-ot…', sql: 'Betöltöm az adatbázist…', js: 'Indítom…', page: 'Indítom…', html: 'Indítom…', css: 'Indítom…',
};
const EDITOR_LABEL = { python: 'A programod (Python)', csharp: 'A Program.cs (C#)', sql: 'A lekérdezésed (SQL)', js: 'A programod (JavaScript)', page: 'A script.js (JavaScript)', html: 'Az oldalad (HTML)', css: 'A stíluslapod (CSS)' };

const notCompiled = ({ error }) => /^CS\d+$/.test(error?.type);

/** Letöltötte-e már a böngésző a C#-ot. */
const isStored = async () => { try { return await caches.has(CSHARP_STORE); } catch { return false; } };

/** Egy feladat. root: benne a feladat adatai (script), a tippek helye (.hints) és a munkaasztal (.desk). */
export function mount(root) {
  const exercise = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const { id, kind } = exercise;
  const saved = store.get(id);
  const state = { inputs: [], seed: 1, busy: false, loaded: false, hints: Math.min(saved.hints ?? 0, exercise.hints.length), tries: saved.tries ?? 0, solution: false };
  const desk = root.querySelector('.desk');
  const status = el('p', { class: 'status', role: 'status' });
  const results = el('div', { class: 'results' });
  const output = el('div', { class: 'output' });
  const frameHost = el('div', { class: 'preview', hidden: true });
  const runButton = el('button', { type: 'button', class: 'button', onclick: () => run(true) }, 'Futtatás');
  const checkButton = el('button', { type: 'button', class: 'button first', onclick: check }, 'Ellenőrzés');
  const stopButton = el('button', { type: 'button', class: 'button', hidden: true, onclick: () => runner.stop(kind) }, 'Leállítás');
  const resetButton = el('button', { type: 'button', class: 'quiet', onclick: reset }, 'Eredeti kód');
  const editorHost = el('div', { class: 'editor' });
  desk.replaceChildren(
    el('div', { class: 'bar' }, el('h2', {}, EDITOR_LABEL[kind]), resetButton),
    editorHost,
    el('div', { class: 'buttons' }, checkButton, runButton, stopButton),
    status, results, frameHost, output,
    el('p', { class: 'keys' }, 'Futtatás: Ctrl+Enter. Ellenőrzés: Ctrl+Shift+Enter. A Tab behúz; a szerkesztőből az Esc, majd a Tab visz ki.'));

  let timer;
  const editor = createEditor(editorHost, {
    kind, code: saved.code ?? exercise.starter, label: EDITOR_LABEL[kind],
    keys: [{ key: 'Mod-Enter', run: () => { run(true); return true; } }, { key: 'Mod-Shift-Enter', run: () => { check(); return true; } }],
    onChange() { clearTimeout(timer); timer = setTimeout(save, 300); },
  });
  function save() {
    clearTimeout(timer);
    if (timer) store.set(id, { code: editor.code });
    timer = null;
  }
  // Frissítéskor, továbblépéskor az utolsó leütések is maradjanak meg.
  addEventListener('pagehide', save);
  // A tiltott gomb elveszítené a billentyűzet fókuszát, ezért csak jelzi, hogy most nem használható; a work úgysem indul el kétszer.
  const lock = (on) => { for (const b of [runButton, checkButton]) b.setAttribute('aria-disabled', String(on)); };

  function reset() {
    editor.code = exercise.starter;
    results.replaceChildren();
    output.replaceChildren();
    status.textContent = 'Visszaállt az eredeti kód. A Ctrl+Z visszahozza a tiédet.';
    editor.focus();
  }
  async function work(action, doing) {
    if (state.busy) return;
    state.busy = true;
    lock(true);
    editor.mark(null);
    try {
      if (!state.loaded) {
        status.textContent = LOADING[kind];
        await runner.load(kind, (done) => { status.textContent = done < 1 ? `Letöltöm a C#-ot: ${Math.round(done * 100)}%` : 'Letöltve, indítom a C#-ot…'; });
        state.loaded = true;
      }
      status.textContent = doing;
      // Rövid futásnál ne villanjon fel a leállító gomb.
      const slow = setTimeout(() => { if (!isPage(kind)) stopButton.hidden = false; }, 600);
      try { await action(); } finally { clearTimeout(slow); }
    } catch (error) {
      state.loaded = false; // leállítás és hiba után új szál indul
      if (!(error instanceof runner.Stopped)) console.error(error);
      status.textContent = '';
      results.replaceChildren(errorBox(error instanceof runner.Stopped ? { message: error.message } : { message: error.message, hint: 'Ez nem a te hibád. Próbáld újra, vagy töltsd be újra az oldalt.' }));
    } finally {
      state.busy = false;
      lock(false);
      if (document.activeElement === stopButton) runButton.focus();
      stopButton.hidden = true;
    }
  }

  // Futtatás
  function run(fresh) {
    if (fresh) { state.inputs = []; state.seed = Math.floor(Math.random() * 1e9); }
    return work(async () => {
      if (fresh) results.replaceChildren();
      if (isPage(kind)) { await showPage(); status.textContent = ''; return; }
      const result = await runner.run(exercise, editor.code, state.inputs, state.seed);
      status.textContent = result.needInput ? 'A program a bemenetedre vár.' : notCompiled(result) ? 'Nem fordult le.' : result.error ? 'A program hibával leállt.' : 'Lefutott.';
      if (kind === 'sql') showTables(result); else showConsole(result);
      if (result.error?.line) editor.mark(result.error.line);
    }, 'Fut…');
  }
  function showTables({ results: list, error }) {
    output.replaceChildren(...list.map((r) => (r.columns ? table(r) : el('p', { class: 'count' }, `${r.statement}: ${r.changed == null ? 'kész' : `${r.changed} sor változott`}`))), ...(error ? [errorBox(error)] : []));
    if (!output.children.length) output.append(el('p', { class: 'count' }, 'Nincs mit futtatni: még nem írtál utasítást.'));
  }
  function showConsole({ parts, error, needInput, written = {} }) {
    const screen = el('pre', { class: 'console', tabindex: '0', 'aria-label': 'A program kimenete' }, consoleParts(parts));
    let field;
    if (needInput) {
      field = el('input', { type: 'text', 'aria-label': 'Bemenet', autocomplete: 'off', autocapitalize: 'off', enterkeyhint: 'enter' });
      screen.append(el('form', { onsubmit(event) { event.preventDefault(); state.inputs.push(field.value); field.disabled = true; run(false).then(() => output.querySelector('.console input')?.focus()); } }, field, el('button', { type: 'submit' }, 'Enter')));
    } else if (!parts.length && !error) screen.append(el('span', { class: 'c-gray' }, '(a program nem írt ki semmit)'));
    output.replaceChildren(...(notCompiled({ error }) ? [] : [el('h3', {}, 'Kimenet'), screen]), ...(error ? [errorBox(error)] : []),
      ...Object.entries(written).flatMap(([name, text]) => [el('h3', {}, 'A program ezt írta: ', el('code', {}, name)), el('pre', { class: 'file', tabindex: '0' }, text)]));
    if (field && state.inputs.length === 0) field.focus();
  }
  let closeFrame;
  async function showPage() {
    closeFrame?.();
    const frame = el('iframe', { title: 'Az oldal előnézete' });
    frameHost.hidden = false;
    const box = el('div', { class: 'frame' }, frame);
    // A megadott szélességű ablak kicsinyítve is kipróbálható, így a médialekérdezés telefonon és széles képernyőn is látszik.
    const fit = () => {
      const zoom = state.width ? Math.min(1, box.clientWidth / state.width) : 1;
      frame.style.cssText = state.width ? `width:${state.width}px;height:${100 / zoom}%;transform:scale(${zoom});transform-origin:0 0` : '';
    };
    new ResizeObserver(fit).observe(box);
    const widths = [[0, 'ahogy elfér'], [400, '400'], [700, '700'], [1100, '1100']].map(([width, name]) => el('button', {
      type: 'button', 'aria-pressed': String((state.width ?? 0) === width), onclick(event) {
        state.width = width;
        for (const b of event.target.parentElement.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === event.target));
        fit();
      } }, name));
    frameHost.replaceChildren(el('div', { class: 'bar' }, el('h3', {}, 'Az oldal'),
      kind !== 'page' && el('div', { class: 'widths', role: 'group', 'aria-label': 'Az ablak szélessége képpontban' }, 'Szélesség:', widths)), box);
    const screen = el('pre', { class: 'console', tabindex: '0', 'aria-label': 'Konzol' });
    output.replaceChildren();
    closeFrame = await runner.preview(frame, exercise, editor.code, (data) => {
      if (data.part) {
        if (!screen.isConnected) output.prepend(el('h3', {}, 'Konzol'), screen);
        screen.append(...consoleParts([data.part]));
      }
      if (data.error) { output.append(errorBox(data.error)); if (data.error.line && kind === 'page') editor.mark(data.error.line); }
    });
  }

  // Ellenőrzés
  function check() {
    return work(async () => {
      const code = editor.code;
      const result = await runner.check(exercise, code);
      if (!isPage(kind)) output.replaceChildren(); else await showPage();
      results.replaceChildren(...report(result));
      if (result.error?.line) editor.mark(result.error.line);
      const good = result.tests.filter((t) => t.ok).length;
      if (result.ok) {
        store.set(id, { code, done: store.get(id).done ?? new Date().toISOString().slice(0, 10) });
        status.textContent = result.tests.length > 1 ? 'Mindegyik próba sikerült.' : 'Jó az eredmény.';
        results.prepend(el('div', { class: 'solved' }, el('h3', {}, 'Megoldottad!'), exercise.note && el('div', { html: exercise.note }),
          exercise.next && el('p', {}, el('a', { class: 'button', href: exercise.next.url }, `Következő: ${exercise.next.title}`))));
        state.solution = true;
      } else {
        store.set(id, { code, tries: ++state.tries });
        status.textContent = result.error ? (kind === 'sql' ? 'Az utasítás nem fut le.' : notCompiled(result) ? 'Nem fordult le.' : 'A program hibával leáll, ezért nem tudtam végignézni.') : result.tests.length > 1 ? `${result.tests.length} próbából ${good} sikerült.` : 'Még nem jó.';
      }
      showHints();
      root.dispatchEvent(new CustomEvent('practice:change', { bubbles: true }));
    }, 'Ellenőrzöm…');
  }

  // Tippek és megoldás
  const hints = root.querySelector('.hints');
  function showHints(focusLast = false) {
    const all = exercise.hints, open = state.hints;
    const canSee = state.solution || (open >= all.length && state.tries > 0) || Boolean(store.get(id).done);
    const items = all.slice(0, open).map((html, i) => el('li', { html, tabindex: '-1', class: i === open - 1 ? 'last' : null }));
    hints.replaceChildren(...[
      el('h2', {}, 'Elakadtál?'),
      items.length > 0 && el('ol', {}, items),
      open < all.length && el('button', { type: 'button', class: 'quiet', onclick() { state.hints++; store.set(id, { hints: state.hints }); showHints(true); } }, open ? `Még egy tipp (${open + 1}/${all.length})` : `Kérek egy tippet (1/${all.length})`),
      canSee ? el('details', {}, el('summary', {}, 'Egy lehetséges megoldás'), el('div', { class: 'text', html: exercise.solutionHtml }))
        : el('p', { class: 'count' }, all.length ? 'A megoldás az utolsó tipp és legalább egy ellenőrzés után nyílik meg.' : 'A megoldás legalább egy ellenőrzés után nyílik meg.'),
    ].filter(Boolean));
    if (focusLast) items.at(-1)?.focus();
  }
  showHints();
  if (kind === 'csharp') isStored().then((stored) => { if (!stored && !state.busy && !status.textContent) status.textContent = 'Az első futtatáskor letöltődik a C# fordítója és futtatókörnyezete, kb. 7 MB. Utána a böngésződ megjegyzi, nem tölti le újra.'; });
  if (isPage(kind)) run(true);
}

/** A listák: melyik feladat van kész, és mennyi. */
export function showProgress(scope = document) {
  const data = store.all();
  for (const row of scope.querySelectorAll('[data-exercise]')) {
    const mine = data[row.dataset.exercise];
    row.querySelector('.state').textContent = mine?.done ? 'megoldva' : mine?.tries ? 'elkezdve' : '';
    row.classList.toggle('done', Boolean(mine?.done));
  }
  for (const place of scope.querySelectorAll('[data-progress]')) {
    const ids = place.dataset.progress.split(' ');
    const done = ids.filter((x) => data[x]?.done).length;
    place.querySelector('progress').value = done;
    place.querySelector('span').textContent = done ? `${ids.length} feladatból ${done} megoldva` : `${ids.length} feladat`;
  }
  const clearing = scope.querySelector('[data-clear-progress]');
  if (clearing) {
    clearing.hidden = !Object.keys(data).length;
    const button = clearing.querySelector('button');
    button.onclick = () => {
      if (!button.dataset.sure) { button.dataset.sure = '1'; button.textContent = 'Biztosan törlöd? A megírt kódjaid is elvesznek.'; return; }
      delete button.dataset.sure;
      button.textContent = 'Haladás törlése';
      store.clear();
      showProgress(scope);
    };
  }
}

export function start(scope = document) {
  for (const root of scope.querySelectorAll('[data-practice]:not([data-mounted])')) { root.dataset.mounted = ''; mount(root); }
  showProgress(scope);
}
