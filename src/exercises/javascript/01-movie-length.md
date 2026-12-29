---
title: Meddig tart a film?
chapter: 1.2
level: 1
kind: page
---
A mozi honlapja percben adja meg a filmek hosszát. A `minutes` változó már létezik, ne hozd létre újra.

Írd ki a `console.log`-gal ebben a formában, hogy ez hány óra és hány perc:

```text
2 óra 15 perc
```

A nullát is írd ki: 45 percnél `0 óra 45 perc` a jó válasz.

## Oldal
```html
<p>A program ezeket kapja:</p>
<ul>
  <li><code>minutes</code>: 135</li>
</ul>
<script>
  const minutes = 135;
</script>
```

## Kiindulás
```js
// a minutes értéke adott, például 135
```

## Tippek
- Hányszor van meg a 60 egészben a 135-ben? A `/` tört eredményt ad, a `Math.floor` lefelé kerekít.
- Ami az egész órák után marad, azt a `%` adja meg: `minutes % 60`.

## Megoldás
```js
const hours = Math.floor(minutes / 60);
const rest = minutes % 60;
console.log(`${hours} óra ${rest} perc`);
```

## Ellenőrzés
```js
test('minutes = 135', () => output('2 óra 15 perc'));
test('minutes = 120', { replace: { 'const minutes = 135;': 'const minutes = 120;', '<code>minutes</code>: 135<': '<code>minutes</code>: 120<' } }, () => output('2 óra 0 perc'));
test('minutes = 45', { replace: { 'const minutes = 135;': 'const minutes = 45;', '<code>minutes</code>: 135<': '<code>minutes</code>: 45<' } }, () => output('0 óra 45 perc'));
test('minutes = 119', { replace: { 'const minutes = 135;': 'const minutes = 119;', '<code>minutes</code>: 135<': '<code>minutes</code>: 119<' } }, () => output('1 óra 59 perc'));
```

## Tipikus hibák
A `Math.round` a közelebbi egészre kerekít: 45 perc nála már egy óra. Csak az egész órák kellenek, azt a `Math.floor` adja.
```js
const hours = Math.round(minutes / 60);
const rest = minutes % 60;
console.log(`${hours} óra ${rest} perc`);
```

A `/` tört eredményt ad: 135 / 60 az 2.25. Az óra egész részét a `Math.floor` vágja le.
```js
const hours = minutes / 60;
const rest = minutes % 60;
console.log(`${hours} óra ${rest} perc`);
```
