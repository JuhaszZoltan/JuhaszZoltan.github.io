---
title: Asztalfoglalás
chapter: 7.5
level: 2
kind: page
---
Egy étterem űrlapja elküldéskor ne töltse újra az oldalt.

1. Ha minden mező érvényes, a `#result` szövege legyen például: `Kovács, 4 fő, 19:30`, az űrlap pedig ürüljön ki.
2. Ha valamelyik mező hibás, a `#result` szövege `Hiányos foglalás.` legyen, és a beírt adatok maradjanak a helyükön.

A szabályokat (kötelező mező, 1–8 fő) a HTML már tartalmazza, a `novalidate` miatt viszont a böngésző nem ellenőriz magától: neked kell rákérdezned.

## Oldal
```html
<form id="booking" novalidate>
  <label>Név <input name="guest" required></label>
  <label>Létszám <input name="people" type="number" min="1" max="8" required></label>
  <label>Időpont <input name="time" type="time" required></label>
  <button type="submit">Foglalok</button>
</form>
<p id="result" role="status"></p>
```

## Kiindulás
```js
const form = document.querySelector("#booking");
const result = document.querySelector("#result");
```

## Tippek
- A `submit` eseményt az űrlapra kösd, és az első sora legyen `event.preventDefault();`.
- A `form.checkValidity()` megmondja, minden mező megfelel-e a HTML-ben leírt szabályoknak.
- A mezők értékét a `new FormData(form)` gyűjti össze, a `get` a mező `name` attribútumát várja. Olvasd ki őket, **mielőtt** kiüríted az űrlapot.

## Megoldás
```js
const form = document.querySelector("#booking");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    result.textContent = "Hiányos foglalás.";
    return;
  }

  const data = new FormData(form);
  result.textContent = `${data.get("guest").trim()}, ${data.get("people")} fő, ${data.get("time")}`;
  form.reset();
});
```

## Ellenőrzés
```js
const fill = (guest, people, time) => {
  type("[name=guest]", guest);
  type("[name=people]", people);
  type("[name=time]", time);
};
test("Jó adatokkal kiírja a foglalást, és kiürül", () => {
  fill("Kovács", "4", "19:30");
  click("button");
  equal(text("#result"), "Kovács, 4 fő, 19:30", "Nem stimmel: a kiírt foglalás.");
  equal($("[name=guest]").value, "", "Küldés után nem ürült ki a név mező.");
});
test("Üresen elküldve hiányos", () => {
  click("button");
  equal(text("#result"), "Hiányos foglalás.", "Nem stimmel: az üzenet üres űrlapnál.");
});
test("Kilenc fő nem fér el, és a beírt név megmarad", () => {
  fill("Szabó", "9", "18:00");
  click("button");
  equal(text("#result"), "Hiányos foglalás.", "Nem stimmel: az üzenet kilenc főnél.");
  equal($("[name=guest]").value, "Szabó", "A hibás foglalás után eltűnt a beírt név.");
});
```

## Tipikus hibák
A `novalidate` miatt a böngésző nem szól a hibás mezőkről. A `form.checkValidity()` mondja meg, minden rendben van-e.
Minta: `^(?![\s\S]*checkValidity)`
```js
const form = document.querySelector("#booking");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (false) {
    result.textContent = "Hiányos foglalás.";
    return;
  }

  const data = new FormData(form);
  result.textContent = `${data.get("guest").trim()}, ${data.get("people")} fő, ${data.get("time")}`;
  form.reset();
});
```

A mezőket már a kiolvasás előtt kiürítetted. Előbb `new FormData(form)`, a végén `form.reset()`.
```js
const form = document.querySelector("#booking");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    result.textContent = "Hiányos foglalás.";
    return;
  }

  form.reset(); const data = new FormData(form);
  result.textContent = `${data.get("guest").trim()}, ${data.get("people")} fő, ${data.get("time")}`;
  form.reset();
});
```

## Hibás próbák
```js
const form = document.querySelector("#booking");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  

  if (!form.checkValidity()) {
    result.textContent = "Hiányos foglalás.";
    return;
  }

  const data = new FormData(form);
  result.textContent = `${data.get("guest").trim()}, ${data.get("people")} fő, ${data.get("time")}`;
  form.reset();
});
```
