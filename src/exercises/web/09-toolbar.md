---
title: Név balra, menü jobbra
chapter: 13.1
level: 2
kind: css
---
Egy edzőterem fejlécében a név és a menü most egymás alatt van. Flexboxszal rendezd el:

1. A név a bal szélen, a menü a jobb szélen legyen, egy sorban.
2. Függőlegesen a közepük legyen egy vonalban.
3. A menü pontjai is egymás mellett álljanak, közöttük 24 képpont hellyel.

## Oldal
```html
<style>
body { margin: 0; }
header { background-color: #e8eef4; padding: 0 16px; }
h1 { font-size: 40px; margin: 16px 0; }
ul { list-style: none; margin: 0; padding: 0; }
</style>
<link rel="stylesheet" href="style.css">
<header>
  <h1>Súlyzó</h1>
  <ul>
    <li>Órarend</li>
    <li>Bérletek</li>
    <li>Edzők</li>
  </ul>
</header>
```

## Kiindulás
```css
header {

}

ul {

}
```

## Tippek
- A `display: flex` a **szülőé**, és a közvetlen gyerekei állnak egy sorba. Itt két ilyen szülő van: a `header` és az `ul`.
- A főtengelyen a `justify-content` oszt el. Két elemnél a `space-between` a két szélre teszi őket.
- A másik irányban az `align-items` igazít.

## Megoldás
```css
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

ul {
  display: flex;
  gap: 24px;
}
```

## Ellenőrzés
```js
test("A név bal, a menü jobb szélen", async () => {
  await resize(700);
  equal(Math.round(box("h1").left - box("header").left), 16, "Nem stimmel: a név távolsága a fejléc bal szélétől.");
  equal(Math.round(box("header").right - box("ul").right), 16, "Nem stimmel: a menü távolsága a fejléc jobb szélétől.");
  ok(box("ul").top < box("h1").bottom, "A menü még a név alatt van.");
});
test("A név és a menü közepe egy vonalban van", () => {
  const middle = (selector) => {
    const range = document.createRange();
    range.selectNodeContents($(selector));
    const { top, bottom } = range.getBoundingClientRect();
    return (top + bottom) / 2;
  };
  ok(Math.abs(middle("h1") - middle("li")) <= 1, `A két középvonal között ${Math.round(Math.abs(middle("h1") - middle("li")))} képpont az eltérés.`);
});
test("A menüpontok egymás mellett, 24 képpontra", () => {
  const items = $$("li").map((item) => box(item));
  equal([items[1].left - items[0].right, items[2].left - items[1].right].map(Math.round), [24, 24], "Nem stimmel: a menüpontok közötti távolság.");
});
```

## Tipikus hibák
A név és a menü egy sorban van, de a menü feljebb. A másik irányban az `align-items` igazít.
Minta: `^(?![\s\S]*align-)`
```css
header {
  display: flex;
  justify-content: space-between;
}

ul {
  display: flex;
  gap: 24px;
}
```

A két elem egymás mellett maradt a bal oldalon. A maradék helyet a `justify-content: space-between` osztja közéjük.
```css
header {
  display: flex;
  align-items: center;
}

ul {
  display: flex;
  gap: 24px;
}
```

A menüpontok összeérnek. A rugalmas sor elemei közé a `gap` tesz helyet.
```css
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

ul {
  display: flex;
}
```
