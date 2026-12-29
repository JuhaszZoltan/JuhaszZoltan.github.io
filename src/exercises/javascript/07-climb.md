---
title: Mennyit kell fölfelé menni?
chapter: 3.1
level: 2
---
Egy túra útvonaláról magasságadatok érkeznek méterben, sorban: `[210, 340, 300, 415]`. Írj `totalClimb(heights)` függvényt, amely megadja, összesen hány métert kell **fölfelé** menni! A lefelé vezető szakasz nem számít bele, és nem is von le belőle.

```js
totalClimb([210, 340, 300, 415]); // 245, mert 130 + 115
```

## Kiindulás
```js
function totalClimb(heights) {

}
```

## Tippek
- Két szomszédos elemet kell összehasonlítani, ezért a sorszám is kell: `for (let i = …)`.
- Az `i`-edik elem előtti a `heights[i - 1]`. Mi legyen az `i` első értéke, hogy ez mindig létezzen?
- Csak akkor add hozzá a különbséget, ha pozitív.

## Megoldás
```js
function totalClimb(heights) {
  let climb = 0;
  for (let i = 1; i < heights.length; i++) {
    const change = heights[i] - heights[i - 1];
    if (change > 0) {
      climb += change;
    }
  }
  return climb;
}
```

## Ellenőrzés
```js
test('totalClimb([210, 340, 300, 415])', () => equal(totalClimb([210, 340, 300, 415]), 245));
test('totalClimb([500, 400, 300])', () => equal(totalClimb([500, 400, 300]), 0));
test('totalClimb([100, 100, 150])', () => equal(totalClimb([100, 100, 150]), 50));
test('totalClimb([320])', () => equal(totalClimb([320]), 0));
test('totalClimb([])', () => equal(totalClimb([]), 0));
```

## Tipikus hibák
A lefelé vezető szakaszokat is beleszámoltad, azok pedig levontak az összegből. Csak a pozitív különbség kell.
```js
function totalClimb(heights) {
  let climb = 0;
  for (let i = 1; i < heights.length; i++) {
    const change = heights[i] - heights[i - 1];
    if (true) {
      climb += change;
    }
  }
  return climb;
}
```

Az utolsó szakasz kimaradt, mert a ciklus eggyel hamarabb áll le.
```js
function totalClimb(heights) {
  let climb = 0;
  for (let i = 1; i < heights.length - 1; i++) {
    const change = heights[i] - heights[i - 1];
    if (change > 0) {
      climb += change;
    }
  }
  return climb;
}
```
