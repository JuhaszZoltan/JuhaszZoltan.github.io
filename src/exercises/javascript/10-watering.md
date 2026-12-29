---
title: Meglocsoltam a fikuszt
chapter: 4.1
level: 2
---
A növényeid egy tömbben vannak: `{ id: 2, name: "fikusz", days: 6 }`. A `days` az utolsó öntözés óta eltelt napok száma.

Írj `water(plants, id)` függvényt! Egy **új** tömböt ad vissza, amelyben a megadott azonosítójú növény `days` értéke 0. A kapott tömb és a benne lévő objektumok ne változzanak: a keretrendszerek ebből veszik észre, mi lett más.

```js
const plants = [
  { id: 1, name: "kaktusz", days: 20 },
  { id: 2, name: "fikusz", days: 6 },
];
water(plants, 2);
// [{ id: 1, name: "kaktusz", days: 20 }, { id: 2, name: "fikusz", days: 0 }]
plants[1].days; // továbbra is 6
```

## Kiindulás
```js
function water(plants, id) {

}
```

## Tippek
- Ugyanolyan hosszú új tömb kell, amelyben egy elem más: ez a `map` dolga.
- A módosított növény is legyen új objektum: `{ ...plant, days: 0 }`. A többit add vissza változatlanul.
- Ha a nyíl után objektum áll, tedd zárójelbe, különben a kapcsos zárójel függvénytörzset jelent.

## Megoldás
```js
function water(plants, id) {
  return plants.map((plant) => (plant.id === id ? { ...plant, days: 0 } : plant));
}
```

## Ellenőrzés
```js
const make = () => [
  { id: 1, name: "kaktusz", days: 20 },
  { id: 2, name: "fikusz", days: 6 },
];
function originalAfter() {
  const plants = make();
  water(plants, 2);
  return plants;
}
function isNewArray() {
  const plants = make();
  return water(plants, 2) !== plants;
}

test('A fikusz megkapta a vizet', () => equal(water(make(), 2), [{ id: 1, name: "kaktusz", days: 20 }, { id: 2, name: "fikusz", days: 0 }]));
test('Az eredeti növények nem változtak', () => equal(originalAfter(), [{ id: 1, name: "kaktusz", days: 20 }, { id: 2, name: "fikusz", days: 6 }], 'Az eredeti tömb egyik növénye is megváltozott.'));
test('Új tömböt ad vissza', () => equal(isNewArray(), true, 'Ugyanazt a tömböt adtad vissza, nem egy újat.'));
test('Nincs ilyen azonosító: minden marad', () => equal(water(make(), 9), [{ id: 1, name: "kaktusz", days: 20 }, { id: 2, name: "fikusz", days: 6 }]));
```

## Tipikus hibák
Az új tömbben ugyanazok az objektumok vannak, és az egyiket átírtad: így az eredeti is megváltozott. A módosított növény legyen új objektum: `{ ...plant, days: 0 }`.
```js
function water(plants, id) {
  return plants.map((plant) => (plant.id === id ? Object.assign(plant, { days: 0 }) : plant));
}
```

Csak a meglocsolt növény maradt meg. A többit is add vissza, változatlanul: a `filter` helyett `map` kell.
```js
function water(plants, id) {
  return plants.filter((plant) => plant.id === id).map((plant) => ({ ...plant, days: 0 }));
}
```
