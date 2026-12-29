---
title: Miért nem piros?
chapter: 7.4
level: 2
kind: css
---
Az „Elfogyott” felirat pirosnak (`red`) készült, mégis szürke. A stíluslapban minden szabály helyes, de egy erősebb felülírja.

Javítsd ki úgy, hogy a felirat piros legyen, a másik két bekezdés pedig maradjon szürke (`gray`)! Az `!important` nem ér, és a HTML-hez sem nyúlhatsz.

## Oldal
```html
<div class="card">
  <h2>Hagymás bableves</h2>
  <p>1450 Ft</p>
  <p class="sold-out">Elfogyott</p>
  <p>Glutént tartalmaz.</p>
</div>
```

## Kiindulás
```css
.card p {
  color: gray;
}

.sold-out {
  color: red;
}
```

## Tippek
- Számold össze, hány osztály és hány elem van a két szelektorban! Melyik a pontosabb?
- A `.card p` egy osztály és egy elem, a `.sold-out` csak egy osztály. A sorrend ilyenkor nem számít.
- Tedd pontosabbá a második szelektort: például a kártyán belüli `sold-out` elemekre.

## Megoldás
```css
.card p {
  color: gray;
}

.card .sold-out {
  color: red;
}
```

## Ellenőrzés
```js
const names = { "rgb(255, 0, 0)": "red", "rgb(128, 128, 128)": "gray", "rgb(0, 0, 0)": "fekete" };
const color = (item) => names[style(item, "color")] ?? style(item, "color");
test("Az Elfogyott piros", () => {
  equal(color(".sold-out"), "red", "Nem stimmel: a felirat színe.");
});
test("A másik két bekezdés szürke", () => {
  equal($$("p:not(.sold-out)").map((item) => color(item)), ["gray", "gray"], "Nem stimmel: a bekezdések színe.");
});
test("Nincs !important", () => {
  ok(!/!\s*important/i.test(source), "Az !important nélkül oldd meg.");
});
```

## Tipikus hibák
Az `!important` működik, de legközelebb már csak egy másik `!important` írja felül. Pontosabb szelektor kell.
Minta: `!\s*important`
```css
.card p {
  color: gray;
}

.card .sold-out {
  color: red !important;
}
```

Most a kártya minden bekezdése piros. A szelektorban a `sold-out` osztálynak is szerepelnie kell.
```css
.card p {
  color: gray;
}

.card p {
  color: red;
}
```

## Megjegyzés
A DevTools *Styles* fülén a felülírt szabály át van húzva. Ott egy pillanat alatt látszik, ki győzött.
