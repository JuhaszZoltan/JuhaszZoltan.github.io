---
title: Fénymásolda
chapter: 1.4
level: 1
---
Kérd be, hány **oldalt** nyomtatsz (egész szám), és mennyi egy oldal **ára** forintban (lehet tört, például `38,5`). Írd ki az egységárat két tizedesjegyre, a végösszeget pedig egész forintra kerekítve, ezres tagolással.

Minta (120 és 38,5):

```text
Egy oldal: 38,50 Ft
Összesen: 4 620 Ft
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Tippek
- Az ár tört szám, és pénz: `decimal.Parse(Console.ReadLine())`.
- A formátum a kapcsos zárójelben, kettőspont után áll: `{price:F2}` két tizedesjegy.
- Ezres tagolás, tizedesjegy nélkül: `:N0`.

## Megoldás
```csharp
Console.Write("Hány oldal? ");
int pages = int.Parse(Console.ReadLine());
Console.Write("Egy oldal ára (Ft): ");
decimal price = decimal.Parse(Console.ReadLine());

decimal total = pages * price;
Console.WriteLine($"Egy oldal: {price:F2} Ft");
Console.WriteLine($"Összesen: {total:N0} Ft");
```

## Ellenőrzés
```js
test('A minta', { inputs: [120, '38,5'], output: `
  Egy oldal: 38,50 Ft
  Összesen: 4 620 Ft
` });
test('Nagy rendelés', { inputs: [52000, '24,9'], output: `
  Egy oldal: 24,90 Ft
  Összesen: 1 294 800 Ft
` });
test('Kerekíteni kell', { inputs: [3, '42,6'], output: `
  Egy oldal: 42,60 Ft
  Összesen: 128 Ft
` });
```

## Tipikus hibák
Hiányzik az ezres tagolás. Az `F0` csak kerekít, az `N0` tagol is.
```csharp
Console.Write("Hány oldal? ");
int pages = int.Parse(Console.ReadLine());
Console.Write("Egy oldal ára (Ft): ");
decimal price = decimal.Parse(Console.ReadLine());

decimal total = pages * price;
Console.WriteLine($"Egy oldal: {price:F2} Ft");
Console.WriteLine($"Összesen: {total:F0} Ft");
```

Az `N` magában két tizedesjegyet ír ki. Egész forinthoz `N0` kell.
```csharp
Console.Write("Hány oldal? ");
int pages = int.Parse(Console.ReadLine());
Console.Write("Egy oldal ára (Ft): ");
decimal price = decimal.Parse(Console.ReadLine());

decimal total = pages * price;
Console.WriteLine($"Egy oldal: {price:F2} Ft");
Console.WriteLine($"Összesen: {total:N} Ft");
```

A végösszeg jó, de az egységár formátum nélkül jelent meg. Két tizedesjegy: `{price:F2}`.
```csharp
Console.Write("Hány oldal? ");
int pages = int.Parse(Console.ReadLine());
Console.Write("Egy oldal ára (Ft): ");
decimal price = decimal.Parse(Console.ReadLine());

decimal total = pages * price;
Console.WriteLine($"Egy oldal: {price} Ft");
Console.WriteLine($"Összesen: {total:N0} Ft");
```

A törtrész levágódott: 127,8-ból 127 lett. Az `(int)` nem kerekít, az `N0` viszont igen.
```csharp
Console.Write("Hány oldal? ");
int pages = int.Parse(Console.ReadLine());
Console.Write("Egy oldal ára (Ft): ");
decimal price = decimal.Parse(Console.ReadLine());

decimal total = pages * price;
Console.WriteLine($"Egy oldal: {price:F2} Ft");
Console.WriteLine($"Összesen: {(int)total:N0} Ft");
```

## Megjegyzés
A formátum csak a kiírást változtatja meg. A `total` értéke ugyanaz marad, a további számolás a pontos értékkel megy.
