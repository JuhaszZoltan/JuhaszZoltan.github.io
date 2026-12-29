---
title: Belefér a buszútba?
chapter: 3.3
level: 1
---
A telefonodon podcastek vannak, mindegyik egy objektum:

```js
const episodes = [
  { title: "Miért sós a tenger?", minutes: 24 },
  { title: "A kávé útja", minutes: 41 },
  { title: "Alvó medvék", minutes: 18 },
];
```

Írj `fitting(episodes, limit)` függvényt! Azoknak a részeknek a **címét** adja vissza, amelyek legfeljebb `limit` percesek, az eredeti sorrendben.

```js
fitting(episodes, 24); // ["Miért sós a tenger?", "Alvó medvék"]
```

## Kiindulás
```js
function fitting(episodes, limit) {

}
```

## Tippek
- Két lépés: előbb válogatsz, aztán a megmaradt objektumokból csak a címet tartod meg.
- A válogatás a `filter`, az átalakítás a `map`. Az egyik eredményén rögtön hívhatod a másikat.

## Megoldás
```js
function fitting(episodes, limit) {
  return episodes
    .filter((episode) => episode.minutes <= limit)
    .map((episode) => episode.title);
}
```

## Ellenőrzés
```js
const list = [
  { title: "Miért sós a tenger?", minutes: 24 },
  { title: "A kávé útja", minutes: 41 },
  { title: "Alvó medvék", minutes: 18 },
];

test('Legfeljebb 24 perc', () => equal(fitting(list, 24), ["Miért sós a tenger?", "Alvó medvék"]));
test('Legfeljebb 60 perc: mind belefér', () => equal(fitting(list, 60), ["Miért sós a tenger?", "A kávé útja", "Alvó medvék"]));
test('Legfeljebb 10 perc: egyik sem', () => equal(fitting(list, 10), []));
test('Üres lista', () => equal(fitting([], 30), []));
```

## Tipikus hibák
„Legfeljebb 24 perc”: a pontosan 24 perces rész is jó. A `<` helyett `<=` kell.
```js
function fitting(episodes, limit) {
  return episodes
    .filter((episode) => episode.minutes < limit)
    .map((episode) => episode.title);
}
```

A jó részeket választottad ki, de az egész objektumokat adtad vissza. A címeket egy `map` szedi ki belőlük.
```js
function fitting(episodes, limit) {
  return episodes
    .filter((episode) => episode.minutes <= limit)
    ;
}
```
