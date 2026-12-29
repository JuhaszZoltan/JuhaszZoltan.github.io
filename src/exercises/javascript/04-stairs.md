---
title: Hány lépcsőfok?
chapter: 2.2
level: 1
---
Írj `steps(height, stepHeight = 18)` függvényt! Megadja, hány lépcsőfok kell egy `height` centiméter magas emelethez, ha egy fok legfeljebb `stepHeight` centi lehet.

```js
steps(180);     // 10
steps(181);     // 11, a tizedik fok teteje még alacsonyabban van
steps(180, 15); // 12
```

A függvény **adja vissza** az eredményt, ne írja ki.

## Kiindulás
```js
function steps(height, stepHeight = 18) {

}
```

## Tippek
- Oszd el a magasságot egy fok magasságával. Mit kezdj a tört eredménnyel?
- A megkezdett fok is egész foknak számít, ezért felfelé kell kerekíteni: `Math.ceil`.
- Ha a teszt szerint a kapott érték `undefined`, lemaradt a `return`.

## Megoldás
```js
function steps(height, stepHeight = 18) {
  return Math.ceil(height / stepHeight);
}
```

## Ellenőrzés
```js
test('steps(180)', () => equal(steps(180), 10));
test('steps(181)', () => equal(steps(181), 11));
test('steps(180, 15)', () => equal(steps(180, 15), 12));
test('steps(5)', () => equal(steps(5), 1));
test('steps(0)', () => equal(steps(0), 0));
```

## Tipikus hibák
181 centihez a tizedik fok teteje még kevés. A megkezdett fok is egésznek számít, ezért felfelé kell kerekíteni: `Math.ceil`.
```js
function steps(height, stepHeight = 18) {
  return Math.round(height / stepHeight);
}
```

A függvény kiírja az eredményt, de nem adja vissza, ezért a hívás értéke `undefined`. A `console.log` helyett `return` kell.
Minta: `console\.log`
```js
function steps(height, stepHeight = 18) {
  console.log(Math.ceil(height / stepHeight));
}
```

A 18 csak az alapérték. Ha a hívó mást ad meg, azzal kell számolni: használd a `stepHeight` paramétert.
```js
function steps(height, stepHeight = 18) {
  return Math.ceil(height / 18);
}
```
