---
title: Kívánságlista
chapter: 6.2
level: 2
kind: page
---
1. A „Felveszem” gombra a beírt szöveg új `<li>` elemként a `#wishes` lista **végére** kerül, a mező pedig kiürül. A szöveg elején és végén lévő szóközök ne kerüljenek a listába.
2. Ha a mezőben csak szóköz van vagy semmi, ne történjen semmi.
3. Egy kívánságra kattintva az elem megkapja a `done` osztályt, még egyszer kattintva elveszíti. A később felvettekkel is működjön.

## Oldal
```html
<input id="wish" aria-label="Kívánság">
<button id="add" type="button">Felveszem</button>
<ul id="wishes">
  <li>társasjáték</li>
  <li>meleg zokni</li>
</ul>
```

## Stílus
```css
.done { text-decoration: line-through; }
#wishes li { cursor: pointer; }
```

## Kiindulás
```js
const input = document.querySelector("#wish");
const addButton = document.querySelector("#add");
const list = document.querySelector("#wishes");
```

## Tippek
- Az üres mező kiszűréséhez előbb vágd le a szóközöket: `input.value.trim()`.
- Ha minden `<li>` külön kap eseménykezelőt, a később felvettek kimaradnak. Egyetlen kezelő kell, a listára.
- A lista kezelőjében az `event.target.closest("li")` adja meg, melyik elemre kattintottak. Ha a lista üres részére, `null`.

## Megoldás
```js
const input = document.querySelector("#wish");
const addButton = document.querySelector("#add");
const list = document.querySelector("#wishes");

addButton.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) {
    item.classList.toggle("done");
  }
});
```

## Ellenőrzés
```js
test("Új kívánság kerül a lista végére", () => {
  type("#wish", "  gördeszka ");
  click("#add");
  equal($$("#wishes > li").map((item) => item.textContent), ["társasjáték", "meleg zokni", "gördeszka"], "Nem stimmel: a lista.");
  equal($("#wish").value, "", "Nem stimmel: a mező értéke a felvétel után.");
});
test("Üres szöveget nem vesz fel", () => {
  click("#add");
  type("#wish", "   ");
  click("#add");
  equal($$("#wishes > li").length, 2, "Nem stimmel: a lista elemeinek száma.");
});
test("Kattintásra kész, még egyre mégsem", () => {
  click("#wishes > li");
  ok($("#wishes > li").classList.contains("done"), "Az első kattintás után hiányzik a done osztály.");
  click("#wishes > li");
  ok(!$("#wishes > li").classList.contains("done"), "A második kattintás után is rajta van a done osztály.");
});
test("A később felvett is kattintható", () => {
  type("#wish", "könyv");
  click("#add");
  click("#wishes > li:last-child");
  ok($("#wishes > li:last-child").classList.contains("done"), "Az új elemre kattintva nem kapta meg a done osztályt.");
  equal($$("#wishes .done").length, 1, "Nem stimmel: a kész kívánságok száma.");
});
test("A lista szélére kattintva nincs hiba", () => {
  click("#wishes");
  ok(!$("#wishes").classList.contains("done"), "Maga a lista kapta meg a done osztályt.");
  equal($$("#wishes .done").length, 0, "Nem stimmel: a kész kívánságok száma.");
});
```

## Tipikus hibák
Az eseménykezelőt csak azok az elemek kapták meg, amelyek induláskor megvoltak. Tedd inkább a listára, és a `closest("li")` mondja meg, melyikre kattintottak.
```js
const input = document.querySelector("#wish");
const addButton = document.querySelector("#add");
const list = document.querySelector("#wishes");

addButton.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
  input.value = "";
});

for (const item of list.children) {
  item.addEventListener("click", () => item.classList.toggle("done"));
}
```

A lista üres részére kattintva az `event.target` maga a lista. A `closest("li")` ilyenkor `null`, ezt kell megvizsgálni.
```js
const input = document.querySelector("#wish");
const addButton = document.querySelector("#add");
const list = document.querySelector("#wishes");

addButton.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const item = event.target;
  if (item) {
    item.classList.toggle("done");
  }
});
```

A szóközök is bekerültek a szövegbe, és a csupa szóköz is új kívánság lett. A `trim()` levágja őket.
```js
const input = document.querySelector("#wish");
const addButton = document.querySelector("#add");
const list = document.querySelector("#wishes");

addButton.addEventListener("click", () => {
  const text = input.value;
  if (text === "") {
    return;
  }
  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) {
    item.classList.toggle("done");
  }
});
```

Felvétel után ott maradt a szöveg a mezőben. Az `input.value = ""` kiüríti.
Minta: `^(?![\s\S]*value\s*=\s*[\"'`]{2})`
```js
const input = document.querySelector("#wish");
const addButton = document.querySelector("#add");
const list = document.querySelector("#wishes");

addButton.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
  
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) {
    item.classList.toggle("done");
  }
});
```

## Megjegyzés
Ez az eseménydelegálás: egyetlen kezelő figyel a listán, ezért a később felvett elemekkel sincs külön dolga.
