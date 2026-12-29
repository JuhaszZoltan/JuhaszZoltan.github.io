---
title: Visszaszámlálás
chapter: 2.1
level: 1
---
Írj `countdown(from)` függvényt, amely egyetlen szövegben adja vissza a visszaszámlálást!

```js
countdown(5); // "5, 4, 3, 2, 1, Rajt!"
countdown(1); // "1, Rajt!"
countdown(0); // "Rajt!"
```

## Kiindulás
```js
function countdown(from) {

}
```

## Tippek
- Üres szövegből indulj (`let text = "";`), és a ciklus minden körében fűzz hozzá egy darabot: `text += …`.
- A ciklus visszafelé is mehet: `for (let i = from; i > 0; i--)`.
- A `Rajt!` a ciklus **után** kerül a végére, egyszer. Előtte mindig vessző és szóköz áll, ezért azt a szám mögé tedd.

## Megoldás
```js
function countdown(from) {
  let text = "";
  for (let i = from; i > 0; i--) {
    text += `${i}, `;
  }
  return text + "Rajt!";
}
```

## Ellenőrzés
```js
test('countdown(5)', () => equal(countdown(5), "5, 4, 3, 2, 1, Rajt!"));
test('countdown(1)', () => equal(countdown(1), "1, Rajt!"));
test('countdown(0)', () => equal(countdown(0), "Rajt!"));
test('countdown(12)', () => equal(countdown(12), "12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, Rajt!"));
```

## Tipikus hibák
A ciklus egy körrel tovább megy, ezért a 0 is bekerül. Az `i >= 0` helyett `i > 0` kell.
```js
function countdown(from) {
  let text = "";
  for (let i = from; i >= 0; i--) {
    text += `${i}, `;
  }
  return text + "Rajt!";
}
```

A `return` az első körben kilép a függvényből, a többi szám már nem készül el. A ciklusban csak gyűjts, és utána térj vissza.
```js
function countdown(from) {
  let text = "";
  for (let i = from; i > 0; i--) {
    return text + `${i}, `;
  }
  return text + "Rajt!";
}
```
