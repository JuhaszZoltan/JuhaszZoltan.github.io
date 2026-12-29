---
title: Csak azt, amit kell
chapter: 7.3
level: 1
kind: css
---
Egy buszjárat oldalát kell színezni, de a HTML-t nem módosíthatod. Írj három szabályt:

1. Minden `h2` címsor színe legyen `navy`.
2. A `delay` osztályú elemek színe legyen `crimson`.
3. Csak a **menüben** lévő linkek színe legyen `green`. A lap alján lévő link maradjon, amilyen.

## Oldal
```html
<nav>
  <a href="#stops">Megállók</a>
  <a href="#news">Hírek</a>
</nav>
<h2 id="stops">Megállók</h2>
<ul>
  <li>Vasútállomás</li>
  <li class="delay">Piac tér: 5 perc késés</li>
</ul>
<h2 id="news">Hírek</h2>
<p class="delay">Kedden terelőúton jár.</p>
<p><a href="https://example.com">Utazási feltételek</a></p>
```

## Kiindulás
```css
h2 {

}
```

## Tippek
- Osztályra a pont hivatkozik: `.delay`. A HTML-ben viszont pont nélkül áll.
- „A menün belüli linkek”: két szelektor, közöttük szóköz.
- Ha az alsó link is zöld lett, az `a` szelektor túl sok elemre illik.

## Megoldás
```css
h2 {
  color: navy;
}

.delay {
  color: crimson;
}

nav a {
  color: green;
}
```

## Ellenőrzés
```js
const names = { "rgb(0, 0, 128)": "navy", "rgb(220, 20, 60)": "crimson", "rgb(0, 128, 0)": "green", "rgb(0, 0, 0)": "fekete", "rgb(0, 0, 238)": "a böngésző linkszíne" };
const color = (item) => names[style(item, "color")] ?? style(item, "color");
test("A címsorok sötétkékek", () => {
  equal($$("h2").map((item) => color(item)), ["navy", "navy"], "Nem stimmel: a h2 címsorok színe.");
});
test("A késések pirosak", () => {
  equal($$(".delay").map((item) => color(item)), ["crimson", "crimson"], "Nem stimmel: a delay osztályú elemek színe.");
  ok(color("li") !== "crimson", "A Vasútállomás is piros lett, pedig nincs delay osztálya.");
});
test("A menü linkjei zöldek", () => {
  equal($$("nav a").map((item) => color(item)), ["green", "green"], "Nem stimmel: a menü linkjeinek színe.");
});
test("Az alsó link nem változott", () => {
  ok(color("p a") !== "green", "Az Utazási feltételek link is zöld lett.");
});
```

## Tipikus hibák
Az `a` szelektor minden linkre illik. A menüben lévőkhöz a `nav a` kell.
Minta: `(^|\}|,)\s*a\s*[,{]`
```css
h2 {
  color: navy;
}

.delay {
  color: crimson;
}

a {
  color: green;
}
```

A `li.delay` csak a listaelemekre illik, a bekezdésre nem. Az osztály elé ne írj elemnevet.
```css
h2 {
  color: navy;
}

li.delay {
  color: crimson;
}

nav a {
  color: green;
}
```
