---
title: Eltévedt útvonalak
chapter: 2.3
level: 2
---
Egy iskolaújság fájljai:

```text
newspaper
├─ index.html
├─ articles
│  ├─ interview.html
│  └─ quiz.html
└─ images
   ├─ logo.png
   └─ teacher.jpg
```

A kód az `articles/interview.html` egy részlete. Az összes `href` és `src` rossz: írd át őket relatív útvonalra! A képek helyettesítő szövege is hiányzik: a logóé `Suliújság`, a fényképé `Kiss tanárnő a laborban`.

## Kiindulás
```html
<a href="C:\newspaper\index.html"><img src="logo.png" alt=""></a>
<h1>Interjú Kiss tanárnővel</h1>
<img src="images/teacher.jpg" alt="">
<p>A végén <a href="articles/quiz.html">kvíz</a> is van!</p>
```

## Tippek
- Képzeld magad az `articles` mappába: onnan kell odatalálni mindenhová.
- Egy mappával feljebb a `../` visz. Onnan már be tudsz lépni az `images` mappába.
- A kvíz ugyanabban a mappában van, mint ez az oldal: elég a fájl neve.

## Megoldás
```html
<a href="../index.html"><img src="../images/logo.png" alt="Suliújság"></a>
<h1>Interjú Kiss tanárnővel</h1>
<img src="../images/teacher.jpg" alt="Kiss tanárnő a laborban">
<p>A végén <a href="quiz.html">kvíz</a> is van!</p>
```

## Ellenőrzés
```js
const clean = (path) => path?.trim().replace(/^\.\//, "").replace(/\/\.\//g, "/");
test("A logó a kezdőlapra visz", () => {
  equal(clean($$("a")[0]?.getAttribute("href")), "../index.html", "Nem stimmel: az első link címe.");
});
test("A logó képe", () => {
  equal(clean($$("img")[0]?.getAttribute("src")), "../images/logo.png", "Nem stimmel: a logó útvonala.");
  equal($$("img")[0]?.alt, "Suliújság", "Nem stimmel: a logó helyettesítő szövege.");
});
test("A fénykép", () => {
  equal(clean($$("img")[1]?.getAttribute("src")), "../images/teacher.jpg", "Nem stimmel: a fénykép útvonala.");
  equal($$("img")[1]?.alt, "Kiss tanárnő a laborban", "Nem stimmel: a fénykép helyettesítő szövege.");
});
test("A kvíz linkje", () => {
  equal(clean($("p a")?.getAttribute("href")), "quiz.html", "Nem stimmel: a kvíz címe.");
});
```

## Tipikus hibák
Az `articles` mappán belül nincs `images`. Előbb egy szinttel feljebb kell lépni: `../`.
```html
<a href="../index.html"><img src="../images/logo.png" alt="Suliújság"></a>
<h1>Interjú Kiss tanárnővel</h1>
<img src="images/teacher.jpg" alt="Kiss tanárnő a laborban">
<p>A végén <a href="quiz.html">kvíz</a> is van!</p>
```

Az üres `alt` azt jelenti, hogy a kép csak díszítés. Ez a logó viszont link: a szövege nélkül nem derül ki, hová visz.
Minta: `alt=[\"']{2}`
```html
<a href="../index.html"><img src="../images/logo.png" alt=""></a>
<h1>Interjú Kiss tanárnővel</h1>
<img src="../images/teacher.jpg" alt="Kiss tanárnő a laborban">
<p>A végén <a href="quiz.html">kvíz</a> is van!</p>
```
