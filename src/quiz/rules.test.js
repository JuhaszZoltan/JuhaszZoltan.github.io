// node --test src/quiz/rules.test.js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { draw, isComplete, mix, score } from './rules.js';

const options = (...correct) => correct.map((c) => ({ correct: Boolean(c) }));
test('egy jó válasz', () => {
  const q = { type: 'single', options: options(0, 1, 0) };
  assert.deepEqual([score(q, [1]), score(q, [0]), score(q, []), score(q, undefined)], [2, 0, 0, 0]);
});
test('több jó válasz', () => {
  const q = { type: 'multiple', options: options(1, 1, 1, 0, 0) };
  assert.equal(score(q, [0, 1, 2]), 2);
  assert.equal(score(q, [0, 1]), 1); // a jók fele megvan, hibás nincs
  assert.equal(score(q, [0]), 0); // kevesebb, mint a fele
  assert.equal(score(q, [0, 1, 2, 3]), 1); // minden jó, de hibás is van
  assert.equal(score(q, [0, 1, 3, 4]), 0); // ugyanannyi a hibás, mint a jó
  assert.equal(score(q, [0, 1, 2, 3, 4]), 1);
});
test('párosítás', () => {
  const q = { type: 'matching', pairs: ['a', 'b', 'c', 'd'].map((right) => ({ right })) };
  assert.deepEqual([score(q, ['a', 'b', 'c', 'd']), score(q, ['a', 'b', 'd', 'c']), score(q, ['a', 'c', 'b', '']), score(q, ['', '', '', ''])], [2, 1, 0, 0]);
  assert.equal(isComplete(q, ['a', '', '', '']), false);
});
test('kiegészítés', () => {
  const q = { type: 'fill', answers: ['Tűzfal', 'tuzfal'] };
  assert.deepEqual([score(q, ' TŰZFAL '), score(q, 'tuzfal'), score(q, 'fal'), score(q, '  ')], [2, 2, 0, 0]);
});
test('a sorsolás betartja az arányokat, és előbb az új kérdéseket adja', () => {
  const questions = (id, n) => Array.from({ length: n }, (_, i) => ({ id: `${id}-${i}`, type: 'single', options: options(1, 0, 0) }));
  const topics = [{ id: 'a', count: 2, questions: questions('a', 4) }, { id: 'b', count: 3, questions: questions('b', 3) }, { id: 'c', count: 2, questions: [] }];
  const seen = new Set();
  const first = draw(topics, seen), second = draw(topics, seen);
  for (const list of [first, second]) assert.deepEqual(['a', 'b', 'c'].map((t) => list.filter((q) => q.topic === t).length), [2, 3, 0]);
  const ids = (list) => list.filter((q) => q.topic === 'a').map((q) => q.id);
  assert.equal(new Set([...ids(first), ...ids(second)]).size, 4);
});
test('keverés: a válaszok megmaradnak, csak a sorrendjük más', () => {
  const q = { type: 'matching', pairs: [{ left: 'a', right: '1' }, { left: 'b', right: '2' }], extra: ['3'], choices: ['1', '2', '3'] };
  const mixed = mix(q, () => 0);
  assert.deepEqual(mixed.pairs.map((p) => p.left).sort(), ['a', 'b']);
  assert.deepEqual([...mixed.choices].sort(), ['1', '2', '3']);
  assert.deepEqual(q.pairs.map((p) => p.left), ['a', 'b']); // az eredeti nem változik
});
