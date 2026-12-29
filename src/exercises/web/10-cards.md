---
title: Egy, kettő, négy
chapter: 14.4
level: 3
kind: css
---
Egy állatmenhely négy kártyája telefonon egymás alatt legyen, szélesebb képernyőn egymás mellett:

| Szélesség | Oszlopok |
|---|---|
| 599 képpontig | 1 |
| 600 képponttól | 2 |
| 1000 képponttól | 4 |

Az oszlopok egyforma szélesek, a kártyák között mindig 16 képpont hely legyen. Dolgozz ráccsal, és a telefonos változattal kezdd (mobile first).

## Oldal
```html
<style>
body { margin: 0; }
article { padding: 24px; background-color: #f2e6d0; }
</style>
<link rel="stylesheet" href="style.css">
<div class="animals">
  <article>Bogyó, kutya</article>
  <article>Mirci, macska</article>
  <article>Tódor, nyúl</article>
  <article>Szösz, tengerimalac</article>
</div>
```

## Kiindulás
```css
.animals {

}
```

## Tippek
- A telefonos változathoz nem kell médialekérdezés: `display: grid` és `gap`. Egy oszlop az alap.
- A szélesebb képernyő szabálya: `@media (min-width: 600px) { … }`, benne a teljes szabály, szelektorral együtt.
- A nagyobb töréspont kerüljön később. Fordított sorrendben a kisebb felülírná.

## Megoldás
```css
.animals {
  display: grid;
  gap: 16px;
}

@media (min-width: 600px) {
  .animals {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1000px) {
  .animals {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## Ellenőrzés
```js
const columns = () => new Set($$("article").map((item) => Math.round(box(item).left))).size;
test("Telefonon egy oszlop", async () => {
  await resize(360);
  equal(columns(), 1, "Nem stimmel: az oszlopok száma 360 képponton.");
  await resize(599);
  equal(columns(), 1, "Nem stimmel: az oszlopok száma 599 képponton.");
});
test("600 képponttól kettő", async () => {
  await resize(600);
  equal(columns(), 2, "Nem stimmel: az oszlopok száma 600 képponton.");
  await resize(999);
  equal(columns(), 2, "Nem stimmel: az oszlopok száma 999 képponton.");
});
test("1000 képponttól négy", async () => {
  await resize(1000);
  equal(columns(), 4, "Nem stimmel: az oszlopok száma 1000 képponton.");
});
test("A közök 16 képpontosak, az oszlopok egyformák", async () => {
  await resize(360);
  equal(Math.round(box("article:nth-child(2)").top - box("article").bottom), 16, "Nem stimmel: két egymás alatti kártya között.");
  await resize(1000);
  equal(Math.round(box("article:nth-child(2)").left - box("article").right), 16, "Nem stimmel: két egymás melletti kártya között.");
  const widths = $$("article").map((item) => Math.round(box(item).width));
  ok(Math.max(...widths) - Math.min(...widths) <= 1, `A kártyák szélessége: ${widths.join(", ")}.`);
});
```

## Kikötések
- kell: `grid` | Itt ráccsal dolgozz: display: grid.

## Tipikus hibák
A kártyák összeérnek. A rács celláit a `gap` választja el.
```css
.animals {
  display: grid;
}

@media (min-width: 600px) {
  .animals {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1000px) {
  .animals {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

A `min-width` a megadott értéktől érvényes, azzal együtt. Az 1000 képponthoz tehát 1000px kell.
```css
.animals {
  display: grid;
  gap: 16px;
}

@media (min-width: 600px) {
  .animals {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1001px) {
  .animals {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## Hibás próbák
```css
.animals {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

article {
  box-sizing: border-box;
  width: 100%;
}

@media (min-width: 600px) {
  article {
    width: calc((100% - 16px) / 2);
  }
}

@media (min-width: 1000px) {
  article {
    width: calc((100% - 48px) / 4);
  }
}
```

```css
.animals {
  display: grid;
  gap: 16px;
}

@media (min-width: 1200px) { .x { color: red; } }
@media (min-width: 601px) {
  .animals {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1000px) {
  .animals {
    grid-template-columns: repeat(4, 1fr);
  }
}
```
