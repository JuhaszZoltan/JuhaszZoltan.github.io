---
title: Pontosan 320
chapter: 9.3
level: 2
kind: css
---
A `ticket` osztályú doboz egy koncertjegy.

1. A teljes szélessége, a térközzel és a szegéllyel **együtt**, 320 képpont legyen.
2. A belső térköze minden oldalon 20 képpont, a szegélye 4 képpontos, folytonos (`solid`), `purple` színű.
3. Vízszintesen középen álljon, fölötte és alatta 30 képpont hely legyen.

## Oldal
```html
<div class="ticket">
  <h2>Kásahegy zenekar</h2>
  <p>Szombat, 20 óra, Művelődési Ház</p>
</div>
```

## Kiindulás
```css
.ticket {

}
```

## Tippek
- Alapesetben a `width` csak a tartalomé, a térköz és a szegély hozzáadódik: 320 + 40 + 8. A `box-sizing: border-box` ezen változtat.
- A szegély egy sorban: `border: vastagság stílus szín;`.
- Középre a jobb és bal oldali `auto` margó tesz. Két értékkel: `margin: fent-lent jobb-bal;`.

## Megoldás
```css
.ticket {
  box-sizing: border-box;
  width: 320px;
  padding: 20px;
  border: 4px solid purple;
  margin: 30px auto;
}
```

## Ellenőrzés
```js
const color = (value) => (value === "rgb(128, 0, 128)" ? "purple" : value);
test("A teljes szélesség 320 képpont", () => {
  equal(Math.round(box(".ticket").width), 320, "Nem stimmel: a doboz szélessége.");
});
test("Belső térköz és szegély", () => {
  equal(["padding-top", "padding-right", "padding-bottom", "padding-left"].map((side) => style(".ticket", side)), ["20px", "20px", "20px", "20px"], "Nem stimmel: a belső térközök.");
  equal(["top", "right", "bottom", "left"].map((side) => `${style(".ticket", `border-${side}-width`)} ${style(".ticket", `border-${side}-style`)} ${color(style(".ticket", `border-${side}-color`))}`), Array(4).fill("4px solid purple"), "Nem stimmel: a szegélyek.");
});
test("Középen áll", async () => {
  await resize(800);
  const { left, right } = box(".ticket");
  ok(Math.abs(left - (document.documentElement.clientWidth - right)) <= 1, `Balra ${Math.round(left)}, jobbra ${Math.round(document.documentElement.clientWidth - right)} képpont hely van.`);
});
test("Fölötte és alatta 30 képpont", () => {
  equal([style(".ticket", "margin-top"), style(".ticket", "margin-bottom")], ["30px", "30px"], "Nem stimmel: a felső és az alsó margó.");
});
```

## Tipikus hibák
A térköz és a szegély hozzáadódott a szélességhez: 320 + 2 × 20 + 2 × 4 = 368. A `box-sizing: border-box` beleszámolja őket.
```css
.ticket {
  width: 320px;
  padding: 20px;
  border: 4px solid purple;
  margin: 30px auto;
}
```

A doboz a bal szélen maradt. Középre a jobb és bal oldali `auto` margó teszi: `margin: 30px auto;`.
Minta: `^(?![\s\S]*auto)`
```css
.ticket {
  box-sizing: border-box;
  width: 320px;
  padding: 20px;
  border: 4px solid purple;
  margin: 30px;
}
```
