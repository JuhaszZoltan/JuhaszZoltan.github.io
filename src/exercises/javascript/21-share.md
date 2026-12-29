---
title: Osszuk el!
chapter: 9.1
level: 1
---
Írj `share(total, people)` függvényt! Megadja, hány forintot fizet egy ember, ha a számlát egyenlően osztjátok el, egész forintra **felfelé** kerekítve.

Ha a `people` nem pozitív egész szám, dobj `Error` kivételt ezzel az üzenettel: `Legalább egy ember kell.`

```js
share(10000, 3);  // 3334
share(10000, 0);  // kivétel
```

## Kiindulás
```js
function share(total, people) {

}
```

## Tippek
- Az ellenőrzés kerüljön a függvény elejére. A `throw` után a függvény már nem fut tovább.
- Nullával osztva a JavaScript nem jelez hibát, hanem `Infinity` az eredmény. Ezért kell magadnak ellenőrizned.
- A `Number.isInteger(people)` a szövegre és a törtre is hamis.

## Megoldás
```js
function share(total, people) {
  if (!Number.isInteger(people) || people < 1) {
    throw new Error("Legalább egy ember kell.");
  }
  return Math.ceil(total / people);
}
```

## Ellenőrzés
```js
const reject = (people) => async () => {
  await throws(() => share(10000, people), "Legalább egy ember kell.");
  try {
    share(10000, people);
  } catch (error) {
    ok(error instanceof Error, "Szöveget dobtál, nem Error objektumot.");
  }
};
test('share(10000, 3)', () => equal(share(10000, 3), 3334));
test('share(9000, 3)', () => equal(share(9000, 3), 3000));
test('share(500, 1)', () => equal(share(500, 1), 500));
test('share(10000, 0) kivételt dob', reject(0));
test('share(10000, -2) kivételt dob', reject(-2));
test('share(10000, 2.5) kivételt dob', reject(2.5));
```

## Tipikus hibák
A `throw` után bármi állhat, de a szövegnek nincs `message` tulajdonsága, és azt sem tudni, hol keletkezett. Dobj `new Error("…")` objektumot.
```js
function share(total, people) {
  if (!Number.isInteger(people) || people < 1) {
    throw "Legalább egy ember kell.";
  }
  return Math.ceil(total / people);
}
```

Két és fél ember nincs. A `Number.isInteger` kiszűri a törtet is.
```js
function share(total, people) {
  if (people < 1) {
    throw new Error("Legalább egy ember kell.");
  }
  return Math.ceil(total / people);
}
```

Az üzenetet visszaadtad, mintha az lenne az eredmény. A hibát a `throw new Error(…)` jelzi.
Minta: `return\s+[\"'`]`
```js
function share(total, people) {
  if (!Number.isInteger(people) || people < 1) {
    return "Legalább egy ember kell.";
  }
  return Math.ceil(total / people);
}
```
