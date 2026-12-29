---
title: Szökőév
chapter: 1.3
level: 2
kind: page
---
A `year` változó már létezik. Döntsd el, hogy szökőév-e, és írd ki:

```text
2028 szökőév
2027 nem szökőév
```

A szabály: szökőév az, ami osztható 4-gyel. Kivétel a kerek évszázad: az csak akkor szökőév, ha 400-zal is osztható. A 2000 tehát az volt, az 1900 nem.

## Oldal
```html
<p>A program ezeket kapja:</p>
<ul>
  <li><code>year</code>: 2028</li>
</ul>
<script>
  const year = 2028;
</script>
```

## Kiindulás
```js
// a year értéke adott, például 2028
```

## Tippek
- Osztható 4-gyel: a 4-gyel való osztás maradéka nulla, vagyis `year % 4 === 0`.
- Két eset van, amikor szökőév. Az egyik: osztható 4-gyel, **és** nem osztható 100-zal. A másik: osztható 400-zal. A kettő között `||` áll.

## Megoldás
```js
const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
console.log(isLeap ? `${year} szökőév` : `${year} nem szökőév`);
```

## Ellenőrzés
```js
test('year = 2028', () => output('2028 szökőév'));
test('year = 2027', { replace: { 'const year = 2028;': 'const year = 2027;', '<code>year</code>: 2028<': '<code>year</code>: 2027<' } }, () => output('2027 nem szökőév'));
test('year = 1900', { replace: { 'const year = 2028;': 'const year = 1900;', '<code>year</code>: 2028<': '<code>year</code>: 1900<' } }, () => output('1900 nem szökőév'));
test('year = 2000', { replace: { 'const year = 2028;': 'const year = 2000;', '<code>year</code>: 2028<': '<code>year</code>: 2000<' } }, () => output('2000 szökőév'));
```

## Tipikus hibák
Az 1900 is osztható 4-gyel, mégsem szökőév. A kerek évszázadokat külön kell megnézned.
```js
const isLeap = year % 4 === 0;
console.log(isLeap ? `${year} szökőév` : `${year} nem szökőév`);
```

A 2000 szökőév volt, mert 400-zal is osztható. Ez a harmadik feltétel hiányzik.
```js
const isLeap = (year % 4 === 0 && year % 100 !== 0);
console.log(isLeap ? `${year} szökőév` : `${year} nem szökőév`);
```
