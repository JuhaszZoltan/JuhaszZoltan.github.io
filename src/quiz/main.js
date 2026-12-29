// A vizsgakvíz a böngészőben: választás, kitöltés, kiértékelés. Semmit sem ment: az oldal elhagyásával minden eltűnik.
import { el } from '../practice/view.js';
import { draw, isComplete, isEmpty, MAX_POINTS, mix, score, shuffle } from './rules.js';

const PRACTICE_COUNT = 10; // ennyi kérdés jön, ha valaki egyetlen témát gyakorol
const seen = new Set();
const files = {};

/** A keep a félbehagyott tesztet őrzi újratöltéskor: { read(), write(állapot vagy null) }. A weboldal nem ad ilyet, ott semmi nem marad meg. */
export function start(root, keep) {
  const setup = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const home = root.querySelector('.quiz-home'), stage = root.querySelector('.quiz-stage');
  const message = home.querySelector('.quiz-message');
  const load = (topic) => (files[topic.id] ??= topic.available === 0 ? Promise.resolve([]) : fetch(`${setup.data}${topic.id}.json`).then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }).catch((error) => { delete files[topic.id]; throw error; }));

  async function begin(quiz) {
    message.textContent = 'Összeállítom a tesztet…';
    try {
      const topics = await Promise.all(quiz.topics.map(async (t) => ({ ...t, questions: await load(t) })));
      message.textContent = '';
      home.hidden = true;
      fillIn({ ...quiz, questions: draw(topics, seen) });
    } catch { message.textContent = 'Nem sikerült letölteni a kérdéseket. Ellenőrizd az internetkapcsolatot, és próbáld újra.'; }
  }
  const clock = home.querySelector('[name="clock"]');
  for (const button of home.querySelectorAll('[data-exam]')) {
    const exam = setup.exams.find((e) => e.id === button.dataset.exam);
    button.onclick = () => begin({ title: exam.title, topics: exam.topics, minutes: clock.checked ? exam.minutes : 0, passPercent: exam.passPercent });
  }
  const select = home.querySelector('select');
  home.querySelector('.one-topic').onsubmit = (event) => {
    event.preventDefault();
    const [examId, topicId] = select.value.split('/');
    const topic = setup.exams.find((e) => e.id === examId).topics.find((t) => t.id === topicId);
    begin({ title: topic.title, topics: [{ ...topic, count: PRACTICE_COUNT }], minutes: 0, passPercent: 0 });
  };

  // Kitöltés
  let leaving = null;
  const warn = (on) => {
    if (leaving) removeEventListener('beforeunload', leaving);
    leaving = on ? (event) => event.preventDefault() : null;
    if (leaving) addEventListener('beforeunload', leaving);
  };
  const show = (...content) => {
    stage.replaceChildren(...content.filter(Boolean));
    stage.hidden = false;
    scrollTo({ top: 0, behavior: 'instant' });
    stage.querySelector('h1').focus({ preventScroll: true });
  };
  const goHome = () => { warn(false); stage.hidden = true; stage.replaceChildren(); home.hidden = false; scrollTo({ top: 0, behavior: 'instant' }); home.querySelector('h1').focus({ preventScroll: true }); };

  function fillIn(quiz, earlier) {
    const { questions, minutes } = quiz;
    const answers = earlier?.answers ?? questions.map((q) => (q.type === 'fill' ? '' : q.type === 'matching' ? q.pairs.map(() => '') : []));
    const count = el('span', { class: 'quiz-count' });
    const time = el('span', { class: 'quiz-time' });
    const spoken = el('p', { class: 'visually-hidden', role: 'status' });
    const ask = el('div', { class: 'quiz-ask', role: 'alert' });
    const update = () => { count.textContent = `${questions.filter((q, i) => isComplete(q, answers[i])).length} / ${questions.length} kész`; };
    const change = (i, answer) => { answers[i] = answer; ask.replaceChildren(); update(); warn(true); store(); };

    const began = earlier?.began ?? Date.now();
    const end = minutes ? began + minutes * 60000 : 0;
    const store = () => keep?.write({ quiz, answers, began });
    store();
    let ticking;
    const finish = (expired = false) => { clearInterval(ticking); keep?.write(null); warn(false); evaluate(quiz, answers, { expired, spent: Date.now() - began }); };
    if (end) {
      let told = Infinity;
      const tick = () => {
        const left = Math.max(0, Math.round((end - Date.now()) / 1000));
        time.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
        time.classList.toggle('short-time', left <= 300);
        for (const limit of [300, 60]) if (left <= limit && told > limit) { told = limit; spoken.textContent = `Még ${limit / 60} perc van hátra.`; }
        if (!left) finish(true);
      };
      ticking = setInterval(tick, 1000);
      tick();
    }
    const items = questions.map((q, i) => el('li', { class: 'question', id: `question-${i + 1}` }, questionFields(q, i, answers[i], (answer) => change(i, answer))));
    const leave = () => { clearInterval(ticking); keep?.write(null); goHome(); };
    const quit = (event) => {
      if (questions.every((q, i) => isEmpty(q, answers[i]))) { leave(); return; }
      const button = event.currentTarget;
      ask.replaceChildren(
        el('p', {}, 'Ha kilépsz, a válaszaid elvesznek.'),
        el('button', { type: 'button', class: 'button first', onclick: () => { ask.replaceChildren(); button.focus({ preventScroll: true }); } }, 'Folytatom a tesztet'),
        el('button', { type: 'button', class: 'button', onclick: leave }, 'Kilépek'));
      ask.querySelector('button').focus({ preventScroll: true });
    };
    const done = () => {
      const open = questions.flatMap((q, i) => (isComplete(q, answers[i]) ? [] : [i]));
      if (!open.length) { finish(); return; }
      const first = items[open[0]];
      ask.replaceChildren(...[
        el('p', {}, open.length === questions.length ? 'Még egyetlen kérdésre sem válaszoltál.' : `${open.length} kérdés még nincs kész. Kiértékeljem így?`),
        el('button', { type: 'button', class: 'button first', onclick: () => { ask.replaceChildren(); first.scrollIntoView(); first.querySelector('input, select').focus({ preventScroll: true }); } }, `Mutasd az elsőt (${open[0] + 1}. kérdés)`),
        open.length < questions.length && el('button', { type: 'button', class: 'button', onclick: () => finish() }, 'Kiértékelés így')].filter(Boolean));
      ask.querySelector('button').focus();
    };
    update();
    show(
      el('div', { class: 'quiz-bar' }, el('div', { class: 'wrap' }, count, time, el('button', { type: 'button', class: 'button first', onclick: done }, 'Kiértékelés'), ask)),
      el('div', { class: 'quiz-paper' },
        el('h1', { tabindex: '-1' }, quiz.title),
        el('p', { class: 'facts-line' }, `${questions.length} kérdés, kérdésenként ${MAX_POINTS} pont`, minutes ? ` · ${minutes} perc` : ''),
        spoken,
        el('ol', { class: 'plain-list questions' }, items),
        el('p', { class: 'quiz-end' }, el('button', { type: 'button', class: 'button first', onclick: () => { done(); } }, 'Kiértékelés'), el('button', { type: 'button', class: 'quiet', onclick: quit }, 'Kilépés a tesztből'))));
  }

  function questionFields(q, i, answer, change) {
    const id = `q${i + 1}`;
    const head = [el('p', { class: 'number' }, `${i + 1}. kérdés`, q.type === 'multiple' && el('b', { id: `${id}-hint` }, ' · Több jó válasz van'))];
    if (q.type === 'fill') {
      const [before, after] = q.question;
      const text = el('div', { class: 'question-text', html: `${before}<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${i + 1}. kérdés: a hiányzó szó vagy szám">${after}` });
      text.querySelector('input').value = answer;
      text.querySelector('input').addEventListener('input', (event) => change(event.target.value));
      return [...head, text, q.code && el('div', { html: q.code })];
    }
    const text = el('div', { class: 'question-text', id, html: q.question });
    const body = [...head, text, q.code && el('div', { html: q.code })];
    if (q.type === 'matching') {
      const chosen = [...answer];
      // Amit egy másik sor már megkapott, az szürke; a „Válassz…” felszabadítja.
      const lockUsed = () => rows.forEach((select, row) => { for (const option of select.options) option.disabled = option.value !== '' && option.value !== chosen[row] && chosen.includes(option.value); });
      const rows = q.pairs.map((p, row) => el('select', { onchange(event) { chosen[row] = event.target.value; lockUsed(); change([...chosen]); } }, el('option', { value: '' }, 'Válassz…'), q.choices.map((c) => el('option', { value: c, selected: c === chosen[row] }, c))));
      lockUsed();
      return [...body, el('div', { class: 'pairs', role: 'group', 'aria-labelledby': id }, q.pairs.map((p, row) => el('label', {}, el('span', { html: p.left }), rows[row])))];
    }
    const single = q.type === 'single';
    const list = el('div', { class: 'choices', role: single ? 'radiogroup' : 'group', 'aria-labelledby': single ? id : `${id} ${id}-hint` }, q.options.map((o, n) => el('label', {},
      el('input', { type: single ? 'radio' : 'checkbox', name: id, value: n, checked: answer.includes(n), onchange: () => change([...list.querySelectorAll('input:checked')].map((x) => Number(x.value))) }), el('span', { html: o.text }))));
    return [...body, list];
  }

  // Kiértékelés
  function evaluate(quiz, answers, { expired, spent }) {
    const points = quiz.questions.map((q, i) => score(q, answers[i]));
    const sum = (list) => list.reduce((a, b) => a + b, 0);
    const total = sum(points), max = quiz.questions.length * MAX_POINTS, percent = max ? Math.floor((total / max) * 100) : 0;
    const wrong = quiz.questions.flatMap((q, i) => (points[i] < MAX_POINTS ? [i] : []));
    const right = quiz.questions.flatMap((q, i) => (points[i] === MAX_POINTS ? [i] : []));
    const topics = quiz.topics.map((t) => ({ ...t, points: points.filter((_, i) => quiz.questions[i].topic === t.id) })).filter((t) => t.points.length);
    const used = Math.max(1, Math.round(spent / 60000));
    const item = (i) => el('li', { class: 'question' }, review(quiz.questions[i], i, answers[i], points[i]));
    // Az elrontott kérdések új sorrendben, óra és ponthatár nélkül; a full az eredeti teszt, az „Új teszt ugyanebből” ahhoz tér vissza.
    const full = quiz.full ?? quiz;
    const retry = () => fillIn({ title: `${full.title}: a hibásak újra`, topics: quiz.topics, minutes: 0, passPercent: 0, full, questions: shuffle(wrong.map((i) => quiz.questions[i])).map((q) => mix(q)) });
    show(el('div', { class: 'quiz-paper' },
      el('h1', { tabindex: '-1' }, `${percent}%`, quiz.passPercent > 0 && (percent >= quiz.passPercent ? ': eredményes' : ': még nem elég')),
      el('p', { class: 'lead' }, `${total} pontot szereztél, a legtöbb ${max} lehetett. `, expired ? 'Lejárt az idő, ezért az addig megadott válaszaidat értékeltem ki.' : `Nagyjából ${used} percig dolgoztál.`, quiz.passPercent > 0 && ` Az eredményes teszthez ${quiz.passPercent}% kell.`),
      topics.length > 1 && el('section', {}, el('h2', {}, 'Témánként'), el('ul', { class: 'plain-list topic-results' }, topics.map((t) => el('li', {},
        el('span', {}, t.title), el('progress', { max: t.points.length * MAX_POINTS, value: sum(t.points), 'aria-label': t.title }), el('b', {}, `${sum(t.points)} / ${t.points.length * MAX_POINTS}`))))),
      wrong.length > 0 ? el('section', {}, el('h2', {}, `Amit érdemes átnézned (${wrong.length})`), el('ol', { class: 'plain-list questions' }, wrong.map(item)))
        : el('p', { class: 'solved' }, 'Minden válaszod jó. Szép munka!'),
      right.length > 0 && el('details', { class: 'right-ones' }, el('summary', {}, `Amit jól tudtál (${right.length})`), el('ol', { class: 'plain-list questions' }, right.map(item))),
      el('p', { class: 'quiz-end' },
        wrong.length > 0 && el('button', { type: 'button', class: 'button first', onclick: retry }, `Csak a hibásakat újra (${wrong.length})`),
        el('button', { type: 'button', class: wrong.length ? 'button' : 'button first', onclick: () => { stage.hidden = true; home.hidden = false; begin(full); } }, 'Új teszt ugyanebből'), el('button', { type: 'button', class: 'button', onclick: goHome }, 'Másik teszt')),
      el('p', { class: 'count' }, 'Az eredményt nem mentem el: ha bezárod vagy frissíted az oldalt, eltűnik.')));
  }

  function review(q, i, answer, points) {
    const verdict = points === MAX_POINTS ? ['good', 'Jó'] : isEmpty(q, answer) ? ['bad', 'Nem válaszoltál'] : points ? ['partial', 'Részben jó'] : ['bad', 'Nem jó'];
    const head = el('p', { class: 'number' }, `${i + 1}. kérdés · `, el('b', { class: verdict[0] }, verdict[1]), ` · ${points} pont`);
    const text = el('div', { class: 'question-text', html: q.type === 'fill' ? q.question.join('<span class="blank">…</span>') : q.question });
    const line = (kind, label, html, why) => el('li', { class: kind }, el('p', {}, el('b', {}, label), ' ', el('span', { html })), why && el('p', { class: 'why', html: why }));
    let details;
    if (q.type === 'fill') {
      const mine = el('span', {}, answer.trim()).innerHTML;
      details = el('ul', { class: 'plain-list answers' }, points < MAX_POINTS && mine && line('bad', 'Ezt írtad:', mine), line('good', 'A jó válasz:', el('span', {}, q.answers[0]).innerHTML));
    } else if (q.type === 'matching') {
      details = el('ul', { class: 'plain-list answers' }, q.pairs.map((p, row) => {
        const ok = answer[row] === p.right;
        return el('li', { class: ok ? 'good' : 'bad' }, el('p', {}, el('span', { html: p.left }), ' → ', el('span', { html: p.rightHtml }), ok && el('b', {}, ' (eltaláltad)')),
          !ok && el('p', { class: 'why' }, answer[row] ? `Ezt választottad: ${answer[row]}` : 'Ezt üresen hagytad.'));
      }));
    } else {
      const chosen = (n) => answer.includes(n);
      const label = (o, n) => (o.correct ? (chosen(n) ? 'Jó, és be is jelölted:' : q.type === 'single' ? 'A jó válasz:' : 'Ez is jó, de kimaradt:') : chosen(n) ? 'Ezt jelölted, de nem jó:' : 'Nem jó:');
      const row = (o, n) => line(o.correct ? 'good' : chosen(n) ? 'bad' : 'other', label(o, n), o.text, o.why);
      const main = q.options.map((o, n) => [o, n]).filter(([o, n]) => o.correct || chosen(n)), rest = q.options.map((o, n) => [o, n]).filter(([o, n]) => !o.correct && !chosen(n));
      details = [el('ul', { class: 'plain-list answers' }, main.map(([o, n]) => row(o, n))),
        rest.length > 0 && el('details', {}, el('summary', {}, 'És a többi válasz miért nem jó?'), el('ul', { class: 'plain-list answers' }, rest.map(([o, n]) => row(o, n))))];
    }
    return [head, text, q.code && el('div', { html: q.code }), ...[details].flat(),
      el('div', { class: 'explanation' }, el('p', { html: q.explanation }), el('p', {}, 'Utánanéznél? ', el('a', { href: q.learnMore.url, ...(q.learnMore.outside && { rel: 'noopener' }), target: '_blank' }, `${q.learnMore.title} (új lapon)`))),
      el('p', { class: 'report' }, el('a', { href: `${setup.issues}?title=${encodeURIComponent(`${q.id}: `)}&body=${encodeURIComponent('Mi a hiba a kérdésben?\n\n')}`, target: '_blank', rel: 'noopener' }, `Hibát találtál? Jelezd a GitHubon (${q.id})`))];
  }

  const earlier = keep?.read();
  if (earlier) { home.hidden = true; fillIn(earlier.quiz, earlier); warn(true); }
}
