---
title: Fogytán a készlet
chapter: 5.1
level: 2
kind: page
---
Egy festékbolt táblázatában minden sor `data-stock` attribútuma megmondja, hány doboz van raktáron.

1. Amelyik sorban 5-nél kevesebb van, az kapja meg a `low` osztályt.
2. A `#summary` bekezdésben ez álljon: `2 színből kell rendelni.`, a valódi darabszámmal.

A HTML-hez ne nyúlj, és a programod akkor is működjön, ha holnap más számok állnak a táblázatban.

## Oldal
```html
<table>
  <tbody>
    <tr data-stock="12"><td>fehér</td></tr>
    <tr data-stock="4"><td>okker</td></tr>
    <tr data-stock="5"><td>zöld</td></tr>
    <tr data-stock="0"><td>korall</td></tr>
    <tr data-stock="30"><td>szürke</td></tr>
  </tbody>
</table>
<p id="summary"></p>
```

## Stílus
```css
.low { background-color: #ffd6cc; }
```

## Kiindulás
```js
const rows = document.querySelectorAll("tr");
```

## Tippek
- A `data-stock` attribútum értéke: `row.dataset.stock`. Ez mindig szöveg, számmá a `Number` alakítja.
- A sorokon a `for (const row of rows)` megy végig, az osztályt a `row.classList.add("low")` teszi rá.
- A darabszámhoz a ciklus előtt indíts egy számlálót.

## Megoldás
```js
const rows = document.querySelectorAll("tr");

let low = 0;
for (const row of rows) {
  if (Number(row.dataset.stock) < 5) {
    row.classList.add("low");
    low++;
  }
}
document.querySelector("#summary").textContent = `${low} színből kell rendelni.`;
```

## Ellenőrzés
```js
test("Az okker és a korall sor kapta meg a low osztályt", () => {
  equal($$("tr.low").map(text), ["okker", "korall"], "Nem stimmel: a megjelölt sorok.");
});
test("Az összegzés jó", () => {
  equal(text("#summary"), "2 színből kell rendelni.", "Nem stimmel: az összegzés szövege.");
});
test("Más számokkal is működik", { replace: { 'data-stock="12"': 'data-stock="3"', 'data-stock="0"': 'data-stock="100"', 'data-stock="30"': 'data-stock="1"' } }, () => {
  equal($$("tr.low").map(text), ["fehér", "okker", "szürke"], "Nem stimmel: a megjelölt sorok, ha más a készlet.");
  equal(text("#summary"), "3 színből kell rendelni.", "Nem stimmel: az összegzés szövege, ha más a készlet.");
});
```

## Tipikus hibák
Az 5 dobozos zöld is megjelölve maradt, pedig csak az 5-**nél kevesebb** számít.
```js
const rows = document.querySelectorAll("tr");

let low = 0;
for (const row of rows) {
  if (Number(row.dataset.stock) <= 5) {
    row.classList.add("low");
    low++;
  }
}
document.querySelector("#summary").textContent = `${low} színből kell rendelni.`;
```

A darabszám be van írva a szövegbe, ezért más készletnél hamis. Számold meg a ciklusban.
```js
const rows = document.querySelectorAll("tr");

let low = 0;
for (const row of rows) {
  if (Number(row.dataset.stock) < 5) {
    row.classList.add("low");
    low++;
  }
}
document.querySelector("#summary").textContent = "2 színből kell rendelni.";
```
