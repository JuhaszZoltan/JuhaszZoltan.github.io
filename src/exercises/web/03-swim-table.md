---
title: Úszórend
chapter: 3.4
level: 2
---
Készítsd el egy uszoda táblázatát!

| Nap | Délelőtt | Délután |
|---|---|---|
| Hétfő | 8–11 | 14–19 |
| Kedd | 8–11 | 15–19 |

Ez alá még egy sor kerül: a szerda nevű nap, mellette pedig **egyetlen** cella két oszlop szélességben, `zárva` szöveggel.

1. A fejléc sora külön részben legyen (`thead`), a többi a `tbody`-ban.
2. A fejléc cellái fejléccellák legyenek, a többi közönséges cella.

## Kiindulás
```html
<table>

</table>
```

## Tippek
- Egy sor a `<tr>`, benne a cellák: a fejlécben `<th>`, máshol `<td>`.
- Két oszlopot a `colspan="2"` foglal el. Abban a sorban eggyel kevesebb cellát írj.
- A nagykötőjelet (–) másold a feladat szövegéből.

## Megoldás
```html
<table>
  <thead>
    <tr>
      <th>Nap</th>
      <th>Délelőtt</th>
      <th>Délután</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Hétfő</td>
      <td>8–11</td>
      <td>14–19</td>
    </tr>
    <tr>
      <td>Kedd</td>
      <td>8–11</td>
      <td>15–19</td>
    </tr>
    <tr>
      <td>Szerda</td>
      <td colspan="2">zárva</td>
    </tr>
  </tbody>
</table>
```

## Ellenőrzés
```js
const cells = (row) => [...(row?.cells ?? [])].map((cell) => cell.textContent.trim());
test("A fejléc", () => {
  equal(cells($("thead > tr")), ["Nap", "Délelőtt", "Délután"], "Nem stimmel: a thead cellái.");
  equal($$("thead th").length, 3, "Nem stimmel: a fejléccellák száma.");
});
test("Hétfő és kedd", () => {
  equal(cells($$("tbody > tr")[0]), ["Hétfő", "8–11", "14–19"], "Nem stimmel: a tbody 1. sora.");
  equal(cells($$("tbody > tr")[1]), ["Kedd", "8–11", "15–19"], "Nem stimmel: a tbody 2. sora.");
});
test("A törzsben közönséges cellák vannak", () => {
  equal($$("tbody th").length, 0, "Nem stimmel: a fejléccellák száma a tbody részben.");
});
test("Szerdán egyetlen széles cella", () => {
  equal(cells($$("tbody > tr")[2]), ["Szerda", "zárva"], "Nem stimmel: a tbody 3. sora.");
  equal($$("tbody > tr")[2]?.cells[1]?.colSpan, 2, "Nem stimmel: az oszlopok, amelyeket a zárva cella elfoglal.");
});
```

## Tipikus hibák
A „zárva” csak egy oszlopot foglal el, ezért a sor vége üres. A `colspan="2"` két oszlop szélesre nyújtja.
```html
<table>
  <thead>
    <tr>
      <th>Nap</th>
      <th>Délelőtt</th>
      <th>Délután</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Hétfő</td>
      <td>8–11</td>
      <td>14–19</td>
    </tr>
    <tr>
      <td>Kedd</td>
      <td>8–11</td>
      <td>15–19</td>
    </tr>
    <tr>
      <td>Szerda</td>
      <td>zárva</td>
    </tr>
  </tbody>
</table>
```

A fejlécben sima cella is van. Az oszlop nevét `<th>` jelöli, ebből tudja a képernyőolvasó, mihez tartozik egy adat.
```html
<table>
  <thead>
    <tr>
      <td>Nap</td>
      <th>Délelőtt</th>
      <th>Délután</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Hétfő</td>
      <td>8–11</td>
      <td>14–19</td>
    </tr>
    <tr>
      <td>Kedd</td>
      <td>8–11</td>
      <td>15–19</td>
    </tr>
    <tr>
      <td>Szerda</td>
      <td colspan="2">zárva</td>
    </tr>
  </tbody>
</table>
```

## Hibás próbák
```html
<table>
  <thead>
    <tr>
      <th>Nap</th>
      <th>Délelőtt</th>
      <th>Délután</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>Hétfő</th>
      <td>8–11</td>
      <td>14–19</td>
    </tr>
    <tr>
      <td>Kedd</td>
      <td>8–11</td>
      <td>15–19</td>
    </tr>
    <tr>
      <td>Szerda</td>
      <td colspan="2">zárva</td>
    </tr>
  </tbody>
</table>
```
