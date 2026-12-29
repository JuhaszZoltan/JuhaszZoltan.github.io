// A sorsolás és a pontozás, a felület nélkül.
export const MAX_POINTS = 2;

export function shuffle(list, random = Math.random) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** A kérdés a válaszaival új sorrendben. */
export const mix = (q, random = Math.random) => ({
  ...q,
  ...(q.options && { options: shuffle(q.options, random) }),
  ...(q.pairs && { pairs: shuffle(q.pairs, random), choices: shuffle([...q.pairs.map((p) => p.right), ...q.extra], random) }),
});

/** Témánként count kérdés; előbb azok, amelyek ebben a látogatásban még nem szerepeltek (seen). */
export function draw(topics, seen, random = Math.random) {
  const picked = topics.flatMap(({ id, count, questions }) => {
    const mixed = shuffle(questions, random);
    return [...mixed.filter((q) => !seen.has(q.id)), ...mixed.filter((q) => seen.has(q.id))].slice(0, count).map((q) => ({ ...q, topic: id }));
  });
  for (const q of picked) seen.add(q.id);
  return shuffle(picked, random).map((q) => mix(q, random));
}

const tidy = (text) => text.normalize('NFC').trim().toLocaleLowerCase('hu').replace(/\s+/g, ' ');

/** A válasz üres-e. single, multiple: a bejelölt válaszok sorszámai; matching: soronként a választott szöveg; fill: a beírt szöveg. */
export const isEmpty = (q, answer) => (q.type === 'fill' ? !answer?.trim() : !answer?.some((a) => a !== ''));
/** Mind meg van-e válaszolva: a párosításnál minden sor kell. */
export const isComplete = (q, answer) => !isEmpty(q, answer) && (q.type !== 'matching' || answer.every((a) => a !== ''));

/** 2, 1 vagy 0 pont. Részpont jár, de teljes pontot nem kap, aki hibás választ is megjelölt. */
export function score(q, answer) {
  if (isEmpty(q, answer)) return 0;
  if (q.type === 'fill') return q.answers.some((a) => tidy(a) === tidy(answer)) ? MAX_POINTS : 0;
  if (q.type === 'matching') {
    const good = q.pairs.filter((p, i) => answer[i] === p.right).length;
    return good === q.pairs.length ? MAX_POINTS : good * 2 >= q.pairs.length ? 1 : 0;
  }
  const all = q.options.filter((o) => o.correct).length;
  const good = answer.filter((i) => q.options[i].correct).length, bad = answer.length - good;
  if (good === all && !bad) return MAX_POINTS;
  return q.type === 'multiple' && good * 2 >= all && good > bad ? 1 : 0;
}
