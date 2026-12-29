---
title: Mindenhol div
chapter: 4.2
level: 2
---
Egy cukrászda oldala csupa `div`-ből áll. Cseréld ki őket olyan elemre, amelynek a neve elárulja a szerepét!

1. A fejlécnek, a menünek, a fő tartalomnak, a két témának és a láblécnek is megvan a maga eleme. A fejléc nem része a fő tartalomnak.
2. A menü két linkje az oldalon belül ugorjon a megfelelő szakaszhoz. Ehhez a szakaszok `cakes` és `opening` azonosítót kapjanak.
3. A szövegek és a sorrend nem változik. `div` ne maradjon.

## Kiindulás
```html
<div>
  <h1>Habcsók Cukrászda</h1>
  <div>
    <a href="">Torták</a>
    <a href="">Nyitvatartás</a>
  </div>
</div>
<div>
  <div>
    <h2>Torták</h2>
    <p>Minden nap hatféle.</p>
  </div>
  <div>
    <h2>Nyitvatartás</h2>
    <p>Hétfőn zárva.</p>
  </div>
</div>
<div>Habcsók, 2027</div>
```

## Tippek
- Az oldal három nagy része: `header`, `main`, `footer`. A linkek csoportja a `nav`.
- Egy téma saját címsorral: `section`.
- Az azonosítót a szakasz kapja (`id="cakes"`), a link pedig kettőskereszttel hivatkozik rá: `href="#cakes"`.

## Megoldás
```html
<header>
  <h1>Habcsók Cukrászda</h1>
  <nav>
    <a href="#cakes">Torták</a>
    <a href="#opening">Nyitvatartás</a>
  </nav>
</header>
<main>
  <section id="cakes">
    <h2>Torták</h2>
    <p>Minden nap hatféle.</p>
  </section>
  <section id="opening">
    <h2>Nyitvatartás</h2>
    <p>Hétfőn zárva.</p>
  </section>
</main>
<footer>Habcsók, 2027</footer>
```

## Ellenőrzés
```js
test("Fejléc, tartalom, lábléc, ebben a sorrendben", () => {
  equal($$("body > *:not(script)").map((item) => item.localName), ["header", "main", "footer"], "Nem stimmel: a body közvetlen gyerekei.");
});
test("A menü a fejlécben van", () => {
  equal($$("header nav a").map((item) => item.textContent.trim()), ["Torták", "Nyitvatartás"], "Nem stimmel: a nav linkjei.");
});
test("Két szakasz, azonosítóval", () => {
  equal($$("main > section").map((item) => item.id), ["cakes", "opening"], "Nem stimmel: a szakaszok azonosítói.");
  equal($$("main > section > h2").map((item) => item.textContent.trim()), ["Torták", "Nyitvatartás"], "Nem stimmel: a szakaszok címsorai.");
});
test("A linkek a szakaszokhoz visznek", () => {
  equal($$("header nav a").map((item) => item.getAttribute("href")), ["#cakes", "#opening"], "Nem stimmel: a linkek címe.");
});
test("A szövegek megmaradtak", () => {
  equal(text("header h1"), "Habcsók Cukrászda", "Nem stimmel: a főcím.");
  equal($$("main p").map(text), ["Minden nap hatféle.", "Hétfőn zárva."], "Nem stimmel: a bekezdések.");
});
test("A lábléc szövege megmaradt", () => {
  equal(text("footer"), "Habcsók, 2027", "Nem stimmel: a lábléc szövege.");
});
test("Nem maradt div", () => {
  equal($$("div").length, 0, "Nem stimmel: a div elemek száma.");
});
```

## Tipikus hibák
A `cakes` egy fájl neve lenne. Az oldalon belüli ugráshoz kettőskereszt kell: `#cakes`.
```html
<header>
  <h1>Habcsók Cukrászda</h1>
  <nav>
    <a href="cakes">Torták</a>
    <a href="#opening">Nyitvatartás</a>
  </nav>
</header>
<main>
  <section id="cakes">
    <h2>Torták</h2>
    <p>Minden nap hatféle.</p>
  </section>
  <section id="opening">
    <h2>Nyitvatartás</h2>
    <p>Hétfőn zárva.</p>
  </section>
</main>
<footer>Habcsók, 2027</footer>
```

Maradt egy `div`. Melyik elem való az oldal aljára?
```html
<header>
  <h1>Habcsók Cukrászda</h1>
  <nav>
    <a href="#cakes">Torták</a>
    <a href="#opening">Nyitvatartás</a>
  </nav>
</header>
<main>
  <section id="cakes">
    <h2>Torták</h2>
    <p>Minden nap hatféle.</p>
  </section>
  <section id="opening">
    <h2>Nyitvatartás</h2>
    <p>Hétfőn zárva.</p>
  </section>
</main>
<div>Habcsók, 2027</div>
```

## Hibás próbák
```html
<header>
  <h1>Habcsók Cukrászda</h1>
  <nav>
    <a href="#cakes">Torták</a>
    <a href="#opening">Nyitvatartás</a>
  </nav>
</header>
<main>
  <section id="cakes">
    <h2>Torták</h2>
    <p>Minden nap hatféle.</p>
  </section>
  <section id="opening">
    <h2>Nyitvatartás</h2>
  </section>
</main>
<footer>Habcsók, 2027</footer>
```
