---
title: Rendszám
chapter: 7.3
level: 1
---
Egy parkoló kapuja csak a mostani formájú rendszámot fogadja el: két nagybetű, szóköz, két nagybetű, kötőjel, három számjegy, például `AB CD-123`.

Írj `isPlate(text)` függvényt, amely reguláris kifejezéssel eldönti, hogy a szöveg ilyen-e! Csak ékezet nélküli betű lehet benne, és semmi sem állhat előtte vagy utána.

## Kiindulás
```js
function isPlate(text) {

}
```

## Tippek
- Egy nagybetű: `[A-Z]`, kettő egymás után: `[A-Z]{2}`. Egy számjegy: `\d`.
- A `minta.test(szöveg)` igazat vagy hamisat ad.
- Ha a hosszabb szöveget is elfogadja, hiányzik a minta elejéről a `^` vagy a végéről a `$`.

## Megoldás
```js
function isPlate(text) {
  return /^[A-Z]{2} [A-Z]{2}-\d{3}$/.test(text);
}
```

## Ellenőrzés
```js
test('isPlate("AB CD-123")', () => equal(isPlate("AB CD-123"), true));
test('isPlate("AA AA-001")', () => equal(isPlate("AA AA-001"), true));
test('isPlate("ab cd-123")', () => equal(isPlate("ab cd-123"), false));
test('isPlate("ABCD-123")', () => equal(isPlate("ABCD-123"), false));
test('isPlate("AB CD-1234")', () => equal(isPlate("AB CD-1234"), false));
test('isPlate("XAB CD-123")', () => equal(isPlate("XAB CD-123"), false));
test('isPlate("ÁB CD-123")', () => equal(isPlate("ÁB CD-123"), false));
```

## Tipikus hibák
A minta a szöveg közepén is megtalálható, ezért a négy számjegyű is átmegy. A végére `$` kell.
```js
function isPlate(text) {
  return /^[A-Z]{2} [A-Z]{2}-\d{3}/.test(text);
}
```

Az elejéről hiányzik a `^`, ezért egy fölösleges betű állhat a rendszám előtt.
```js
function isPlate(text) {
  return /[A-Z]{2} [A-Z]{2}-\d{3}$/.test(text);
}
```

Az `i` jelző miatt a kisbetű is jó. Itt csak nagybetű fogadható el.
```js
function isPlate(text) {
  return /^[A-Z]{2} [A-Z]{2}-\d{3}$/i.test(text);
}
```
