---
title: Vendéglista
chapter: 5.3
level: 1
kind: page
---
Egy szülinapi buli honlapján a `guests` tömb nevei kerüljenek a listába!

1. Minden névből egy `<li>` legyen a `#guests` listában, a tömb sorrendjében.
2. A `#count` bekezdésben ez álljon: `3 vendég jön.` A számot a program számolja meg.
3. Valaki furcsa nevet adott meg. A listában pontosan az látszódjon, amit beírt.

## Oldal
```html
<h1>Kik jönnek?</h1>
<ul id="guests"></ul>
<p id="count"></p>
```

## Kiindulás
```js
const guests = ["Panni", "Marci", "<b>Dani</b>"];
```

## Tippek
- Egy új elem három lépés: `document.createElement("li")`, a szövege, végül `list.append(…)`.
- Ha Dani neve félkövér lett, HTML-ként tetted be. Szövegként a `textContent` írja ki.
- A darabszámot a tömb hosszából vedd, ne írd be kézzel.

## Megoldás
```js
const guests = ["Panni", "Marci", "<b>Dani</b>"];

const list = document.querySelector("#guests");
for (const guest of guests) {
  const item = document.createElement("li");
  item.textContent = guest;
  list.append(item);
}
document.querySelector("#count").textContent = `${guests.length} vendég jön.`;
```

## Ellenőrzés
```js
test("Három listaelem van", () => {
  equal($$("#guests > li").length, 3, "Nem stimmel: a listaelemek száma.");
});
test("A nevek sorban, pontosan úgy, ahogy beírták", () => {
  equal($$("#guests > li").map((item) => item.textContent), ["Panni", "Marci", "<b>Dani</b>"], "Nem stimmel: a listaelemek szövege.");
});
test("Látszik a darabszám", () => {
  equal($("#count").textContent.trim(), "3 vendég jön.", "Nem stimmel: a bekezdés szövege.");
});
```

## Kikötések
- kell: `.length`, `++`, `+= 1` | A vendégek számát ne kézzel írd be, a program számolja meg.

## Tipikus hibák
Az `innerHTML` HTML-ként értelmezte a nevet, és a címkék eltűntek. A `textContent` pontosan azt írja ki, ami a szövegben van.
```js
const guests = ["Panni", "Marci", "<b>Dani</b>"];

const list = document.querySelector("#guests");
for (const guest of guests) {
  const item = document.createElement("li");
  item.innerHTML = guest;
  list.append(item);
}
document.querySelector("#count").textContent = `${guests.length} vendég jön.`;
```

A `prepend` mindig az elejére tesz, így megfordul a sorrend. A végére az `append` tesz.
```js
const guests = ["Panni", "Marci", "<b>Dani</b>"];

const list = document.querySelector("#guests");
for (const guest of guests) {
  const item = document.createElement("li");
  item.textContent = guest;
  list.prepend(item);
}
document.querySelector("#count").textContent = `${guests.length} vendég jön.`;
```

## Hibás próbák
```js
const guests = ["Panni", "Marci", "<b>Dani</b>"];

const list = document.querySelector("#guests");
for (const guest of guests) {
  const item = document.createElement("li");
  item.textContent = guest;
  list.append(item);
}
document.querySelector("#count").textContent = "3 vendég jön.";
```

## Megjegyzés
Ha az `innerHTML`-lel írtad volna ki, Dani egy `<img onerror=…>` címkével programot is futtathatna az oldaladon. Ez az XSS. Ami a látogatótól jön, az a `textContent`-be kerüljön.
