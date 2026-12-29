---
title: Sérült sorok
chapter: 9.1
level: 2
---
Egy időjárás-állomás soronként egy JSON-szöveget küld, de némelyik megsérül útközben. Írj `readAll(lines)` függvényt, amely végigmegy a sorokon, és egy objektumot ad vissza:

- `values`: a jó sorokból kapott objektumok, sorrendben,
- `bad`: a hibás sorok **sorszáma**, egytől számolva.

```js
readAll(['{"temp": 4}', '{"temp": ', '{"temp": 6}']);
// { values: [{ temp: 4 }, { temp: 6 }], bad: [2] }
```

Egy hibás sor miatt a többi ne vesszen el.

## Kiindulás
```js
function readAll(lines) {

}
```

## Tippek
- Hibás szövegnél a `JSON.parse` kivételt dob. A `try` a ciklus **belsejében** legyen, különben az első hiba után nem folytatja.
- A `catch` ágban jegyezd fel a sorszámot. A tömb nullától számol, a feladat egytől.
- Ha a változók neve megegyezik a tulajdonságokéval, elég ennyi: `return { values, bad };`.

## Megoldás
```js
function readAll(lines) {
  const values = [];
  const bad = [];

  for (let i = 0; i < lines.length; i++) {
    try {
      values.push(JSON.parse(lines[i]));
    } catch {
      bad.push(i + 1);
    }
  }
  return { values, bad };
}
```

## Ellenőrzés
```js
test('readAll([\'{"temp": 4}\', \'{"temp": \', \'{"temp": 6}\'])', () => equal(readAll(['{"temp": 4}', '{"temp": ', '{"temp": 6}']), { values: [{ temp: 4 }, { temp: 6 }], bad: [2] }));
test('readAll([\'{"temp": 1}\'])', () => equal(readAll(['{"temp": 1}']), { values: [{ temp: 1 }], bad: [] }));
test('readAll(["", "x", "{temp: 1}"])', () => equal(readAll(["", "x", "{temp: 1}"]), { values: [], bad: [1, 2, 3] }));
test('readAll([])', () => equal(readAll([]), { values: [], bad: [] }));
```

## Tipikus hibák
A tömb nullától számoz, a feladat egytől. Adj hozzá egyet a sorszámhoz.
```js
function readAll(lines) {
  const values = [];
  const bad = [];

  for (let i = 0; i < lines.length; i++) {
    try {
      values.push(JSON.parse(lines[i]));
    } catch {
      bad.push(i);
    }
  }
  return { values, bad };
}
```

Az első hibás sor után megállt a feldolgozás. A `try` a ciklus belsejében legyen, és a `catch` után menjen tovább.
```js
function readAll(lines) {
  const values = [];
  const bad = [];

  for (let i = 0; i < lines.length; i++) {
    try {
      values.push(JSON.parse(lines[i]));
    } catch {
      bad.push(i + 1); break;
    }
  }
  return { values, bad };
}
```
