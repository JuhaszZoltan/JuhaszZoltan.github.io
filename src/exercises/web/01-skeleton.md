---
title: Egy oldal váza
chapter: 1.1
level: 1
---
Írd meg egy kerékpárszerviz honlapjának vázát, a `<!DOCTYPE html>` sortól a `</html>` címkéig!

1. Az oldal nyelve magyar, a kódolása UTF-8.
2. A böngészőfülön ez álljon: `Láncszem Szerviz`.
3. Az oldalon egy egyes szintű címsor legyen, `Láncszem Szerviz` szöveggel, alatta egy bekezdés: `Hozd be reggel, vidd haza délután!`

## Kiindulás
```html
<!DOCTYPE html>
```

## Tippek
- Két fő rész van: a `<head>` az oldalról szól, a `<body>` az, ami látszik. Mindkettő a `<html>` belsejében van.
- A nyelvet a `<html>` elem `lang` attribútuma adja meg, a kódolást egy `<meta>` a `<head>` elején.
- A fül felirata a `<title>`, az pedig a `<head>`-be kerül.

## Megoldás
```html
<!DOCTYPE html>
<html lang="hu">
  <head>
    <meta charset="UTF-8">
    <title>Láncszem Szerviz</title>
  </head>
  <body>
    <h1>Láncszem Szerviz</h1>
    <p>Hozd be reggel, vidd haza délután!</p>
  </body>
</html>
```

## Ellenőrzés
```js
test("A dokumentum típusa HTML", () => {
  ok(/^\s*<!doctype html>/i.test(source), "Az első sor a <!DOCTYPE html> legyen.");
});
test("Magyar nyelvű, UTF-8 kódolású", () => {
  equal(document.documentElement.lang, "hu", "Nem stimmel: a html elem lang attribútuma.");
  ok(/<meta\s[^>]*charset\s*=\s*["']?utf-8/i.test(source), "Hiányzik a <meta charset=\"UTF-8\"> a head-ből.");
});
test("A böngészőfül felirata", () => {
  equal($("head > title")?.textContent.trim(), "Láncszem Szerviz", "Nem stimmel: a title szövege.");
});
test("Címsor és bekezdés", () => {
  equal($$("body > h1").map((item) => item.textContent.trim()), ["Láncszem Szerviz"], "Nem stimmel: a h1 címsorok.");
  equal($("body > h1 + p")?.textContent.trim(), "Hozd be reggel, vidd haza délután!", "Nem stimmel: a címsor alatti bekezdés.");
});
```

## Tipikus hibák
Hiányzik a nyelv. A képernyőolvasó ebből tudja, hogyan ejtse ki a szöveget: `<html lang="hu">`.
Minta: `<html\s*>`
```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Láncszem Szerviz</title>
  </head>
  <body>
    <h1>Láncszem Szerviz</h1>
    <p>Hozd be reggel, vidd haza délután!</p>
  </body>
</html>
```

Hiányzik a kódolás, nélküle az ékezetes betűk elromolhatnak: `<meta charset="UTF-8">`.
Minta: `^(?![\s\S]*charset)`
```html
<!DOCTYPE html>
<html lang="hu">
  <head>
    <title>Láncszem Szerviz</title>
  </head>
  <body>
    <h1>Láncszem Szerviz</h1>
    <p>Hozd be reggel, vidd haza délután!</p>
  </body>
</html>
```

## Hibás próbák
```html
<!DOCTYPE html>
<html lang="hu">
  <head>
    <meta charset="UTF-8">
  </head>
  <body>
    <h1>Láncszem Szerviz</h1>
    <p>Hozd be reggel, vidd haza délután!</p>
  </body>
</html>
```
