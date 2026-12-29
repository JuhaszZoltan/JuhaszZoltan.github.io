---
title: Összeadás két mezőből
chapter: 1.2
level: 2
kind: page
---
Egy számológép két mezőjéből jön az `a` és a `b`. Mindkettő **szöveg**, mint minden, amit a látogató beír. A `unit` a mértékegység, vagy `null`, ha nem választott.

1. Add össze a két számot, és írd ki: `12.5 + 7 = 19.5 kg`.
2. Ha nincs mértékegység, `db` álljon a helyén.
3. Ha valamelyik mezőben nem szám van, csak ennyit írj ki: `Két számot adj meg!`

A három változó már létezik. A `Number.isNaN(x)` igaz, ha az `x` értéke `NaN`.

## Oldal
```html
<p>A program ezeket kapja:</p>
<ul>
  <li><code>a</code>: "12.5"</li>
  <li><code>b</code>: "7"</li>
  <li><code>unit</code>: "kg"</li>
</ul>
<script>
  const a = "12.5";
  const b = "7";
  const unit = "kg";
</script>
```

## Kiindulás
```js
// adott: a, b (szöveg) és unit (szöveg vagy null)
```

## Tippek
- Két szöveg között a `+` összefűz: `"12.5" + "7"` az `"12.57"`. Előbb mindkettőt alakítsd számmá: `Number(a)`.
- Ha a `Number` nem tud számot csinálni a szövegből, `NaN` lesz. A `NaN` bármivel összeadva is `NaN`, ezért elég az összeget megnézni.
- A `null` helyett más értéket a `??` ad: `unit ?? "db"`.

## Megoldás
```js
const sum = Number(a) + Number(b);

if (Number.isNaN(sum)) {
  console.log("Két számot adj meg!");
} else {
  console.log(`${a} + ${b} = ${sum} ${unit ?? "db"}`);
}
```

## Ellenőrzés
```js
test('a = "12.5", b = "7", unit = "kg"', () => output('12.5 + 7 = 19.5 kg'));
test('a = "3", b = "4", unit = null', { replace: { 'const a = "12.5";': 'const a = "3";', 'const b = "7";': 'const b = "4";', 'const unit = "kg";': 'const unit = null;', '<code>a</code>: "12.5"<': '<code>a</code>: "3"<', '<code>b</code>: "7"<': '<code>b</code>: "4"<', '<code>unit</code>: "kg"<': '<code>unit</code>: null<' } }, () => output('3 + 4 = 7 db'));
test('a = "három", b = "4", unit = "kg"', { replace: { 'const a = "12.5";': 'const a = "három";', 'const b = "7";': 'const b = "4";', '<code>a</code>: "12.5"<': '<code>a</code>: "három"<', '<code>b</code>: "7"<': '<code>b</code>: "4"<' } }, () => output('Két számot adj meg!'));
test('a = "-2", b = "2", unit = "°C"', { replace: { 'const a = "12.5";': 'const a = "-2";', 'const b = "7";': 'const b = "2";', 'const unit = "kg";': 'const unit = "°C";', '<code>a</code>: "12.5"<': '<code>a</code>: "-2"<', '<code>b</code>: "7"<': '<code>b</code>: "2"<', '<code>unit</code>: "kg"<': '<code>unit</code>: "°C"<' } }, () => output('-2 + 2 = 0 °C'));
```

## Tipikus hibák
Két szöveg között a `+` összefűz: a 12.5 és a 7 így 12.57 lesz. Mindkettőt alakítsd számmá a `Number`-rel, még az összeadás előtt.
```js
const sum = a + b;

if (Number.isNaN(sum)) {
  console.log("Két számot adj meg!");
} else {
  console.log(`${a} + ${b} = ${sum} ${unit ?? "db"}`);
}
```

A 0 is hamisnak számít, ezért a `!sum` a −2 + 2 összegre is hibát jelez. A `Number.isNaN` csak a `NaN`-ra igaz.
```js
const sum = Number(a) + Number(b);

if (!sum) {
  console.log("Két számot adj meg!");
} else {
  console.log(`${a} + ${b} = ${sum} ${unit ?? "db"}`);
}
```

Ha nincs mértékegység, a `null` szó kerül a szövegbe. A `??` jellel adhatsz helyette mást.
```js
const sum = Number(a) + Number(b);

if (Number.isNaN(sum)) {
  console.log("Két számot adj meg!");
} else {
  console.log(`${a} + ${b} = ${sum} ${unit}`);
}
```
