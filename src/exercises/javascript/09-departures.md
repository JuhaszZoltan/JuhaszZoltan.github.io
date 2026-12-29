---
title: Indulási tábla
chapter: 3.3
level: 2
---
Egy pályaudvar vonatai: `{ to: "Győr", time: "08:10" }`. Írj `board(trains)` függvényt, amely a kijelző sorait adja vissza egy tömbben!

1. Időrendben legyenek. Az `"08:10"` alakú szövegek ábécérendje egyben időrend is.
2. Ha két vonat egyszerre indul, a cél neve döntsön, a **magyar** ábécé szerint.
3. Egy sor alakja: `08:10 Győr`.
4. A kapott tömb sorrendje ne változzon meg.

```js
board([
  { to: "Pécs", time: "09:45" },
  { to: "Győr", time: "08:10" },
]);
// ["08:10 Győr", "09:45 Pécs"]
```

## Kiindulás
```js
function board(trains) {

}
```

## Tippek
- Rendezett **másolatot** a `toSorted` ad, a `sort` az eredetit rendezi át.
- Szövegeket a `localeCompare` hasonlít össze: `a.time.localeCompare(b.time)`. Ha egyformák, az eredménye 0.
- A 0 hamisnak számít, ezért két szempontot így köthetsz össze: `elsőSzempont || másodikSzempont`.

## Megoldás
```js
function board(trains) {
  return trains
    .toSorted((a, b) => a.time.localeCompare(b.time) || a.to.localeCompare(b.to, "hu"))
    .map((train) => `${train.time} ${train.to}`);
}
```

## Ellenőrzés
```js
const trains = [
  { to: "Pécs", time: "09:45" },
  { to: "Zalaegerszeg", time: "08:10" },
  { to: "Ózd", time: "08:10" },
  { to: "Győr", time: "07:55" },
];
function orderAfter() {
  board(trains);
  return trains.map((train) => train.to);
}

test('A feladat két vonata', () => equal(board([{ to: "Pécs", time: "09:45" }, { to: "Győr", time: "08:10" }]), ["08:10 Győr", "09:45 Pécs"]));
test('Két vonat egyszerre indul: Ózd előbb, mint Zalaegerszeg', () => equal(board(trains), ["07:55 Győr", "08:10 Ózd", "08:10 Zalaegerszeg", "09:45 Pécs"]));
test('A kapott tömb sorrendje nem változott', () => equal(orderAfter(), ["Pécs", "Zalaegerszeg", "Ózd", "Győr"], 'A függvény átrendezte az eredeti tömböt.'));
test('Üres tábla', () => equal(board([]), []));
```

## Tipikus hibák
A `sort` az eredeti tömböt rendezi át, így máshol is más sorrendben látszanak a vonatok. A `toSorted` másolatot ad.
```js
function board(trains) {
  return trains
    .sort((a, b) => a.time.localeCompare(b.time) || a.to.localeCompare(b.to, "hu"))
    .map((train) => `${train.time} ${train.to}`);
}
```

A `<` a betűk kódját hasonlítja, és az Ó kódja nagyobb, mint a Z-é. Magyar ábécérendet a `localeCompare(…, "hu")` ad.
Minta: `to\s*[<>]\s*\w+\.to`
```js
function board(trains) {
  return trains
    .toSorted((a, b) => a.time.localeCompare(b.time) || (a.to < b.to ? -1 : 1))
    .map((train) => `${train.time} ${train.to}`);
}
```

Az időrend jó, de az egyszerre induló vonatoknál nem döntöttél, így maradt az eredeti sorrend. Ilyenkor a cél neve számítson.
```js
function board(trains) {
  return trains
    .toSorted((a, b) => a.time.localeCompare(b.time))
    .map((train) => `${train.time} ${train.to}`);
}
```
