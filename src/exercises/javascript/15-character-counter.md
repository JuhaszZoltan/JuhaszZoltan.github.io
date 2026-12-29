---
title: Hány karakter maradt?
chapter: 6.1
level: 1
kind: page
---
Egy képeslapra legfeljebb 60 karakter fér.

1. Gépelés közben a `#counter` mindig mutassa, mennyit írtál: `12 / 60`.
2. Ha több lett 60-nál, a `#counter` kapja meg a `too-long` osztályt. Ha újra belefér, vegye le róla.
3. Az oldal megnyitásakor is a helyes állás látszódjon: `0 / 60`.

## Oldal
```html
<label for="message">Üzenet</label>
<textarea id="message" rows="3"></textarea>
<p id="counter"></p>
```

## Stílus
```css
.too-long { color: #b3261e; font-weight: 700; }
```

## Kiindulás
```js
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");
```

## Tippek
- Az `input` esemény minden változásnál megtörténik. A `change` csak akkor, amikor elhagyod a mezőt.
- A mező szövege a `message.value`, annak van `length` tulajdonsága.
- Tedd függvénybe a kiírást. Azt add át az eseménynek, és a program végén egyszer te is hívd meg.
- A `classList.toggle("too-long", feltétel)` a feltétel szerint teszi rá vagy veszi le az osztályt. Egy `if`–`else` is jó.

## Megoldás
```js
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");

function update() {
  counter.textContent = `${message.value.length} / 60`;
  counter.classList.toggle("too-long", message.value.length > 60);
}

message.addEventListener("input", update);
update();
```

## Ellenőrzés
```js
// csak az input esemény jön, mint gépelés közben; a change majd a mező elhagyásakor
const write = (value) => {
  $("#message").value = value;
  $("#message").dispatchEvent(new Event("input", { bubbles: true }));
};
test("Induláskor 0 / 60 látszik", () => {
  equal($("#counter").textContent.trim(), "0 / 60", "Nem stimmel: a számláló.");
});
test("Gépelés közben frissül", () => {
  write("Szia, itt süt");
  equal($("#counter").textContent.trim(), "13 / 60", "Nem stimmel: a számláló.");
});
test("Hatvan karakter még belefér, hatvanegy már nem", () => {
  write("a".repeat(60));
  ok(!$("#counter").classList.contains("too-long"), "60 karakternél még nem kell a too-long osztály.");
  write("a".repeat(61));
  ok($("#counter").classList.contains("too-long"), "61 karakternél hiányzik a too-long osztály.");
});
test("Törlés után lekerül a jelzés", () => {
  write("a".repeat(70));
  write("rövid");
  ok(!$("#counter").classList.contains("too-long"), "Rövid szövegnél is rajta maradt a too-long osztály.");
  equal($("#counter").textContent.trim(), "5 / 60", "Nem stimmel: a számláló.");
});
```

## Tipikus hibák
A `change` csak akkor történik meg, amikor a látogató elhagyja a mezőt. Gépelés közben az `input` esemény jön.
Minta: `[\"'`]change[\"'`]`
```js
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");

function update() {
  counter.textContent = `${message.value.length} / 60`;
  counter.classList.toggle("too-long", message.value.length > 60);
}

message.addEventListener("change", update);
update();
```

Gépeléskor jó, de megnyitáskor még üres. A frissítő függvényt a program végén egyszer magadnak is meg kell hívnod.
Minta: `^(?![\s\S]*update\(\);)`
```js
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");

function update() {
  counter.textContent = `${message.value.length} / 60`;
  counter.classList.toggle("too-long", message.value.length > 60);
}

message.addEventListener("input", update);
```

Az osztály rákerül, de soha nem kerül le. Ha a szöveg belefér, `classList.remove` kell, vagy `toggle` a feltétellel.
```js
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");

function update() {
  counter.textContent = `${message.value.length} / 60`;
  if (message.value.length > 60) counter.classList.add("too-long");
}

message.addEventListener("input", update);
update();
```

Pontosan 60 karakter még belefér. A feltétel `> 60` legyen.
```js
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");

function update() {
  counter.textContent = `${message.value.length} / 60`;
  counter.classList.toggle("too-long", message.value.length >= 60);
}

message.addEventListener("input", update);
update();
```
