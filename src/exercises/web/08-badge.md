---
title: Matrica a sarokban
chapter: 12.1
level: 2
kind: css
---
A „ÚJ” felirat a kártya **jobb felső** sarkába kerüljön, a kártya szélétől fent és jobbra is 10 képpontra. A kártya többi része ne mozduljon el.

Most a felirat az oldal sarkába ugrana, ha csak a matricának adnál pozíciót. Miért?

## Oldal
```html
<style>
.card { width: 260px; padding: 40px 20px 20px; border: 1px solid #999; }
.badge { padding: 4px 8px; background-color: gold; }
</style>
<link rel="stylesheet" href="style.css">
<h1>Virágbolt</h1>
<div class="card">
  <span class="badge">ÚJ</span>
  <h2>Orchidea</h2>
  <p>4200 Ft</p>
</div>
```

## Kiindulás
```css
.card {

}

.badge {

}
```

## Tippek
- Az `absolute` elem a legközelebbi olyan ősétől számol, amelynek van pozíciója. Ha nincs ilyen, az oldaltól.
- A kártya kapjon `position: relative`-ot: nem mozdul el, csak viszonyítási pont lesz.
- A sarkot a `top` és a `right` adja meg. A távolság a szegély belső szélétől számít.

## Megoldás
```css
.card {
  position: relative;
}

.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}
```

## Ellenőrzés
```js
test("Jobbról és fentről 10 képpont", async () => {
  await resize(700);
  const card = box(".card");
  const badge = box(".badge");
  equal(Math.round(badge.top - card.top), 11, "Nem stimmel: a matrica teteje és a kártya teteje között (10 + 1 képpont szegély).");
  equal(Math.round(card.right - badge.right), 11, "Nem stimmel: a matrica és a kártya jobb széle között (10 + 1 képpont szegély).");
});
test("A kártya a helyén maradt", () => {
  equal(Math.round(box(".card").left), Math.round(box("h1").left), "Nem stimmel: a kártya bal széle.");
  ok(box(".card").top >= box("h1").bottom, "A kártya rácsúszott a címsorra.");
});
```

## Tipikus hibák
A matrica az oldal sarkába került. A kártyának is kell pozíció, hogy hozzá igazodjon: `position: relative`.
```css
.card {
}

.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}
```

A matrica a bal sarokban van. A jobb széltől mért távolságot a `right` adja meg.
```css
.card {
  position: relative;
}

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
}
```

## Megjegyzés
Ha a kártyának nincs pozíciója, a matrica az oldal sarkához igazodik: a legközelebbi, pozícióval rendelkező őst keresi, és nem talál ilyet.
