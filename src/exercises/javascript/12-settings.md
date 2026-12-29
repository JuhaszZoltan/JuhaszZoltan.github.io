---
title: Elmentett beállítások
chapter: 4.3
level: 2
---
Egy zenelejátszó JSON-szövegben menti a beállításait. A régi mentésekből hiányozhat néhány beállítás, az első indításkor pedig nincs is mentés, ilyenkor a szöveg `null`.

Írj `readSettings(text)` függvényt! Egy objektumot ad vissza, amelyben mindhárom beállítás benne van. Ami a mentésből hiányzik, annak ez az alapértéke:

| Név | Alapérték |
|---|---|
| `volume` | `50` |
| `shuffle` | `false` |
| `theme` | `"light"` |

```js
readSettings('{ "volume": 0, "theme": "dark" }');
// { volume: 0, shuffle: false, theme: "dark" }
```

## Kiindulás
```js
function readSettings(text) {

}
```

## Tippek
- A szövegből a `JSON.parse` csinál objektumot.
- Két objektumot a `{ ...a, ...b }` olvaszt össze. Ha egy név mindkettőben megvan, a **második** értéke marad.
- A hangerő 0 is lehet. Ha `||`-lal pótolod a hiányzót, a némításból 50 lesz.

## Megoldás
```js
function readSettings(text) {
  const defaults = { volume: 50, shuffle: false, theme: "light" };
  const saved = text === null ? {} : JSON.parse(text);
  return { ...defaults, ...saved };
}
```

## Ellenőrzés
```js
test('readSettings(\'{ "volume": 0, "theme": "dark" }\')', () => equal(readSettings('{ "volume": 0, "theme": "dark" }'), { volume: 0, shuffle: false, theme: "dark" }));
test('Első indítás: readSettings(null)', () => equal(readSettings(null), { volume: 50, shuffle: false, theme: "light" }));
test('readSettings("{}")', () => equal(readSettings("{}"), { volume: 50, shuffle: false, theme: "light" }));
test('readSettings(\'{ "shuffle": true, "volume": 80, "theme": "light" }\')', () => equal(readSettings('{ "shuffle": true, "volume": 80, "theme": "light" }'), { volume: 80, shuffle: true, theme: "light" }));
```

## Tipikus hibák
Az összeolvasztásnál a később álló objektum értéke marad meg. Előbb jöjjenek az alapértékek, utánuk a mentett beállítások.
```js
function readSettings(text) {
  const defaults = { volume: 50, shuffle: false, theme: "light" };
  const saved = text === null ? {} : JSON.parse(text);
  return { ...saved, ...defaults };
}
```

A 0 hamisnak számít, ezért a `||` 50-re cseréli a némítást. Használd a `??` jelet, vagy olvaszd össze a két objektumot.
```js
function readSettings(text) {
  const defaults = { volume: 50, shuffle: false, theme: "light" };
  const saved = text === null ? {} : JSON.parse(text);
  return { volume: saved.volume || 50, shuffle: saved.shuffle || false, theme: saved.theme || "light" };
}
```
