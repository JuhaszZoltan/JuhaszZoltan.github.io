---
title: Csináld meg többször!
chapter: 2.2
level: 2
---
Írj `times(count, action)` függvényt! Az `action` egy **függvény**: hívd meg `count` alkalommal, és minden hívásnál add át neki, hogy hányadik kör ez, egytől kezdve.

```js
times(3, (round) => console.log(`${round}. kör`));
```

```text
1. kör
2. kör
3. kör
```

A `times` ne adjon vissza semmit. Azt, hogy mi történjen a körökben, mindig az dönti el, aki meghívja.

## Kiindulás
```js
function times(count, action) {

}

times(3, (round) => console.log(`${round}. kör`));
```

## Tippek
- Az `action` ugyanúgy hívható, mint bármelyik függvény: a neve után zárójel, benne az átadott érték.
- Egy `for` ciklus kell, amely 1-től `count`-ig megy, és a magjában egyetlen sor áll: `action(i);`.

## Megoldás
```js
function times(count, action) {
  for (let i = 1; i <= count; i++) {
    action(i);
  }
}

times(3, (round) => console.log(`${round}. kör`));
```

## Ellenőrzés
```js
function collect(count) {
  const seen = [];
  times(count, (round) => seen.push(round));
  return seen;
}
function sumTo(count) {
  let sum = 0;
  times(count, (round) => { sum += round; });
  return sum;
}

test('Három kör: az action az 1, 2, 3 értéket kapja', () => equal(collect(3), [1, 2, 3], 'Az action nem ezeket az értékeket kapta.'));
test('Egy kör', () => equal(collect(1), [1], 'Az action nem ezeket az értékeket kapta.'));
test('Nulla körnél az action nem fut le', () => equal(collect(0), [], 'Az action nem ezeket az értékeket kapta.'));
test('Tíz kör: a sorszámok összege 55', () => equal(sumTo(10), 55, 'A tíz körben kapott sorszámok összege más.'));
test('Nem ad vissza semmit', () => equal(times(2, () => {}), undefined, 'A times ne adjon vissza semmit.'));
```

## Tipikus hibák
A számlálás nullától indul. A körök sorszáma egytől kezdődjön.
```js
function times(count, action) {
  for (let i = 0; i < count; i++) {
    action(i);
  }
}

times(3, (round) => console.log(`${round}. kör`));
```

Az `action()` üres zárójellel semmit sem kap, ezért nem tudja, hányadik kör ez. Add át neki a számlálót: `action(i)`.
```js
function times(count, action) {
  for (let i = 1; i <= count; i++) {
    action();
  }
}

times(3, (round) => console.log(`${round}. kör`));
```

Egy kör hiányzik a végéről. Ha egytől számolsz, a `count` is kell: `i <= count`.
```js
function times(count, action) {
  for (let i = 1; i < count; i++) {
    action(i);
  }
}

times(3, (round) => console.log(`${round}. kör`));
```
