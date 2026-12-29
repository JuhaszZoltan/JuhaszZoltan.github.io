---
title: Magányos zoknik
chapter: 4.2
level: 2
---
A mosógépből kivett zoknik színe egy tömbben van. Írj `lonely(socks)` függvényt! Azokat a színeket adja vissza, amelyekből **páratlan** számú van, tehát egy zokninak nincs párja. Minden szín egyszer szerepeljen, abban a sorrendben, ahogy először előkerült.

```js
lonely(["kék", "piros", "kék", "zöld", "piros", "kék"]);
// ["kék", "zöld"]
```

## Kiindulás
```js
function lonely(socks) {

}
```

## Tippek
- Számold meg, melyik színből hány van: egy `Map`, amelyben a kulcs a szín, az érték a darabszám.
- Az első előfordulásnál még nincs darabszám, a `counts.get(color)` értéke `undefined`. Erre való a `?? 0`.
- A `[...counts]` párok tömbje: `[["kék", 3], ["piros", 2], …]`, a beszúrás sorrendjében. Ezt már szűrheted.

## Megoldás
```js
function lonely(socks) {
  const counts = new Map();
  for (const color of socks) {
    counts.set(color, (counts.get(color) ?? 0) + 1);
  }
  return [...counts].filter(([color, count]) => count % 2 === 1).map(([color]) => color);
}
```

## Ellenőrzés
```js
test('lonely(["kék", "piros", "kék", "zöld", "piros", "kék"])', () => equal(lonely(["kék", "piros", "kék", "zöld", "piros", "kék"]), ["kék", "zöld"]));
test('lonely(["fekete", "fekete"])', () => equal(lonely(["fekete", "fekete"]), []));
test('lonely(["sárga"])', () => equal(lonely(["sárga"]), ["sárga"]));
test('lonely([])', () => equal(lonely([]), []));
test('lonely(["zöld", "alma", "zöld", "zöld"])', () => equal(lonely(["zöld", "alma", "zöld", "zöld"]), ["zöld", "alma"]));
```

## Tipikus hibák
Három kék zokniból is marad egy párja nélkül. Nem az egyetlen darab számít, hanem hogy páratlan-e a szám.
```js
function lonely(socks) {
  const counts = new Map();
  for (const color of socks) {
    counts.set(color, (counts.get(color) ?? 0) + 1);
  }
  return [...counts].filter(([color, count]) => count === 1).map(([color]) => color);
}
```

Ezeknek a színeknek mind megvan a párjuk. Az ellenkezője kell.
```js
function lonely(socks) {
  const counts = new Map();
  for (const color of socks) {
    counts.set(color, (counts.get(color) ?? 0) + 1);
  }
  return [...counts].filter(([color, count]) => count % 2 === 0).map(([color]) => color);
}
```
