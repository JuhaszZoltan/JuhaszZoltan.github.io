---
title: Javítsd ki: parkolás
chapter: 1.3
level: 1
---
A program bekéri, hány **órára** parkolsz, és kiírja a díjat. Egy óra 425,5 Ft. A program azonban nem fordul le: három hiba van benne. Javítsd ki őket.

Minta (3 óra):

```text
Fizetendő: 1276,5 Ft
```

Futtasd, és olvasd el, melyik sorban mi a baj. Itt egyszerre egy hibát látsz: ha kijavítottad, futtasd újra.

## Kiindulás
```csharp
decimal price = 425.5;

Console.Write("Hány órára? ")
int hours = Console.ReadLine();

Console.WriteLine($"Fizetendő: {hours * price} Ft");
```

## Tippek
- Az egyik sor végéről hiányzik valami.
- A `decimal` szám végére egy betű kell: `m`.
- A `Console.ReadLine()` szöveget ad. Egész számot az `int.Parse(…)` csinál belőle.

## Megoldás
```csharp
decimal price = 425.5m;

Console.Write("Hány órára? ");
int hours = int.Parse(Console.ReadLine());

Console.WriteLine($"Fizetendő: {hours * price} Ft");
```

## Ellenőrzés
```js
test('3 óra', { inputs: [3], output: 'Fizetendő: 1276,5 Ft' });
test('10 óra', { inputs: [10], output: 'Fizetendő: 4255,0 Ft' });
```

## Tipikus hibák
A pénz típusa `decimal`, nem `double`; a szám végére `m` kell.
Minta: `double\s+price`
```csharp
double price = 425.5;

Console.Write("Hány órára? ");
int hours = int.Parse(Console.ReadLine());

Console.WriteLine($"Fizetendő: {hours * price} Ft");
```

A `decimal` szám végéről hiányzik az `m`. Nélküle a fordító `double` számnak veszi, és azt nem alakítja át magától.
Minta: `425\.5\s*;`
```csharp
decimal price = 425.5;

Console.Write("Hány órára? ");
int hours = int.Parse(Console.ReadLine());

Console.WriteLine($"Fizetendő: {hours * price} Ft");
```

A `ReadLine()` mindig szöveget ad, az `hours` viszont egész szám. Tedd köré: `int.Parse(…)`.
Minta: `=\s*Console\.ReadLine\(\)`
```csharp
decimal price = 425.5m;

Console.Write("Hány órára? ");
int hours = Console.ReadLine();

Console.WriteLine($"Fizetendő: {hours * price} Ft");
```

Az `int` levágta az ár törtrészét. Maradjon `decimal`, a szám végén `m` betűvel.
```csharp
int price = 425;

Console.Write("Hány órára? ");
int hours = int.Parse(Console.ReadLine());

Console.WriteLine($"Fizetendő: {hours * price} Ft");
```

## Megjegyzés
A kódban a tizedesjel pont, a képernyőn viszont vessző jelenik meg, mert a program a magyar beállítást követi.
