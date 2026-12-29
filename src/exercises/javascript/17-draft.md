---
title: Magától ment
chapter: 6.3
level: 3
kind: page
---
Egy naplóban ne kelljen a mentésre kattintani!

1. Ha a látogató 300 ezredmásodperce nem gépelt, a szöveg kerüljön a `localStorage`-ba, `diary` kulccsal, és a `#status` szövege legyen `Mentve`.
2. Gépelés közben a `#status` szövege `…` legyen (egyetlen karakter, másold innen). Folyamatos gépelésnél ne mentsen minden betűnél.
3. Az oldal megnyitásakor a mentett szöveg kerüljön vissza a mezőbe.

## Oldal
```html
<textarea id="diary" rows="5" aria-label="Napló"></textarea>
<p id="status" role="status"></p>
```

## Kiindulás
```js
const diary = document.querySelector("#diary");
const statusText = document.querySelector("#status");
```

## Tippek
- A `setTimeout` visszaad egy azonosítót. Tedd el egy `let` változóba, amelyet az eseménykezelőn **kívül** hozol létre.
- Minden leütésnél állítsd le az előző időzítőt (`clearTimeout(timer)`), és indíts újat. Így csak az utolsó leütés időzítője jár le.
- Ha még nincs mentés, a `localStorage.getItem` értéke `null`. Ezt pótold üres szöveggel: `?? ""`.

## Megoldás
```js
const diary = document.querySelector("#diary");
const statusText = document.querySelector("#status");

let timer;

diary.value = localStorage.getItem("diary") ?? "";

diary.addEventListener("input", () => {
  statusText.textContent = "…";
  clearTimeout(timer);
  timer = setTimeout(() => {
    localStorage.setItem("diary", diary.value);
    statusText.textContent = "Mentve";
  }, 300);
});
```

## Ellenőrzés
```js
test("Gépelés közben … látszik, és még nincs mentés", () => {
  type("#diary", "Ma esett");
  equal(text("#status"), "…", "Nem stimmel: az állapot rögtön a gépelés után.");
  equal(localStorage.getItem("diary"), null, "Rögtön a gépelés után már mentett.");
});
test("Szünet után ment", async () => {
  type("#diary", "Ma esett");
  await wait(450);
  equal(localStorage.getItem("diary"), "Ma esett", "Nem stimmel: a mentett szöveg fél másodperccel a gépelés után.");
  equal(text("#status"), "Mentve", "Nem stimmel: az állapot fél másodperccel a gépelés után.");
});
test("Folyamatos gépelésnél nem ment közben", async () => {
  for (const value of ["a", "ab", "abc"]) {
    type("#diary", value);
    await wait(200);
  }
  equal(localStorage.getItem("diary"), null, "Gépelés közben is mentett, pedig a leütések között csak 200 ezredmásodperc telt el.");
  await wait(300);
  equal(localStorage.getItem("diary"), "abc", "Nem stimmel: a mentett szöveg a végén.");
});
test("Újratöltés után is ott a szöveg", async () => {
  type("#diary", "tegnapi szöveg");
  await wait(450);
}, () => {
  equal($("#diary").value, "tegnapi szöveg", "Újratöltés után nem a mentett szöveg áll a mezőben.");
});
test("Mentés nélkül üres a mező", () => {
  equal($("#diary").value, "", "Nem stimmel: a mező tartalma, amikor még nincs mentés.");
});
```

## Tipikus hibák
A `timer` a kezelőn belül jön létre, ezért minden leütésnél új, üres változó lesz. A `clearTimeout` így nem az előző időzítőt állítja le. Hozd létre a kezelőn kívül.
Minta: `(=>|\))\s*\{[^{}]*\b(let|const|var)\s+\w+[^{}]*setTimeout`
```js
const diary = document.querySelector("#diary");
const statusText = document.querySelector("#status");

diary.value = localStorage.getItem("diary") ?? "";

diary.addEventListener("input", () => {
  let timer;
  statusText.textContent = "…";
  clearTimeout(timer);
  timer = setTimeout(() => {
    localStorage.setItem("diary", diary.value);
    statusText.textContent = "Mentve";
  }, 300);
});
```

Minden leütés külön időzítőt indít, és mind lejár. Az új indítása előtt állítsd le az előzőt: `clearTimeout(timer)`.
Minta: `^(?![\s\S]*clearTimeout)`
```js
const diary = document.querySelector("#diary");
const statusText = document.querySelector("#status");

let timer;

diary.value = localStorage.getItem("diary") ?? "";

diary.addEventListener("input", () => {
  statusText.textContent = "…";
  
  timer = setTimeout(() => {
    localStorage.setItem("diary", diary.value);
    statusText.textContent = "Mentve";
  }, 300);
});
```

Az időzítő túl hamar jár le. A `setTimeout` második értéke a várakozás ezredmásodpercben: itt 300.
Minta: `\}\s*,\s*[12]?\d?\d\s*\)`
```js
const diary = document.querySelector("#diary");
const statusText = document.querySelector("#status");

let timer;

diary.value = localStorage.getItem("diary") ?? "";

diary.addEventListener("input", () => {
  statusText.textContent = "…";
  clearTimeout(timer);
  timer = setTimeout(() => {
    localStorage.setItem("diary", diary.value);
    statusText.textContent = "Mentve";
  }, 0);
});
```

A mentés jó, de megnyitáskor senki nem olvassa ki. A program elején tedd vissza a mezőbe a `localStorage` értékét.
Minta: `^(?![\s\S]*getItem)`
```js
const diary = document.querySelector("#diary");
const statusText = document.querySelector("#status");

let timer;



diary.addEventListener("input", () => {
  statusText.textContent = "…";
  clearTimeout(timer);
  timer = setTimeout(() => {
    localStorage.setItem("diary", diary.value);
    statusText.textContent = "Mentve";
  }, 300);
});
```
