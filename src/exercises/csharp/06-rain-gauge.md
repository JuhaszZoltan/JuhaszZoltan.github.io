---
title: Csapadékmérő
chapter: 2.3
level: 2
---
Kérd be, hány **napig** mérték a csapadékot, majd naponként a mért mennyiséget milliméterben (lehet tört). Írd ki az összeget és az átlagot egy tizedesjegyre, és azt, hány napon esett az eső. Ha 0 nap volt, az átlag sora maradjon ki.

Minta (4 nap: 0; 12,5; 3; 0):

```text
Összesen: 15,5 mm
Átlag: 3,9 mm
Esős napok: 2
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
Console.Write("Hány nap? ");
int days = int.Parse(Console.ReadLine());
```

## Tippek
- Az összeget és az esős napok számát a ciklus **előtt** hozd létre, nulláról indítva.
- A ciklus: `for (int i = 1; i <= days; i++)`. Benne kérd be a mennyiséget, add az összeghez, és ha nagyobb 0-nál, növeld a számlálót.
- Az átlagot csak akkor írd ki, ha `days > 0`. Egy tizedesjegy: `:F1`.

## Megoldás
```csharp
Console.Write("Hány nap? ");
int days = int.Parse(Console.ReadLine());

double total = 0;
int rainyDays = 0;
for (int i = 1; i <= days; i++)
{
    Console.Write($"{i}. nap (mm): ");
    double amount = double.Parse(Console.ReadLine());
    total += amount;
    if (amount > 0)
    {
        rainyDays++;
    }
}

Console.WriteLine($"Összesen: {total:F1} mm");
if (days > 0)
{
    Console.WriteLine($"Átlag: {total / days:F1} mm");
}
Console.WriteLine($"Esős napok: {rainyDays}");
```

## Ellenőrzés
```js
test('A minta', { inputs: [4, 0, '12,5', 3, 0], output: `
  Összesen: 15,5 mm
  Átlag: 3,9 mm
  Esős napok: 2
` });
test('Végig esett', { inputs: [3, '0,4', '1,2', '20,1'], output: `
  Összesen: 21,7 mm
  Átlag: 7,2 mm
  Esős napok: 3
` });
test('0 nap', { inputs: [0], output: `
  Összesen: 0,0 mm
  Esős napok: 0
` });
```

## Tipikus hibák
Eggyel kevesebb napot kérsz be. Ha 1-ről indulsz, a feltétel `i <= days`.
```csharp
Console.Write("Hány nap? ");
int days = int.Parse(Console.ReadLine());

double total = 0;
int rainyDays = 0;
for (int i = 1; i < days; i++)
{
    Console.Write($"{i}. nap (mm): ");
    double amount = double.Parse(Console.ReadLine());
    total += amount;
    if (amount > 0)
    {
        rainyDays++;
    }
}

Console.WriteLine($"Összesen: {total:F1} mm");
if (days > 0)
{
    Console.WriteLine($"Átlag: {total / days:F1} mm");
}
Console.WriteLine($"Esős napok: {rainyDays}");
```

A 0 napnál is megjelent az átlag, `NaN` értékkel: 0-t osztottál 0-val. Elé kell egy feltétel: `if (days > 0)`.
```csharp
Console.Write("Hány nap? ");
int days = int.Parse(Console.ReadLine());

double total = 0;
int rainyDays = 0;
for (int i = 1; i <= days; i++)
{
    Console.Write($"{i}. nap (mm): ");
    double amount = double.Parse(Console.ReadLine());
    total += amount;
    if (amount > 0)
    {
        rainyDays++;
    }
}

Console.WriteLine($"Összesen: {total:F1} mm");
Console.WriteLine($"Átlag: {total / days:F1} mm");
Console.WriteLine($"Esős napok: {rainyDays}");
```

A 0 mm nem esős nap, a programod mégis beleszámolja. `> 0` kell, nem `>= 0`.
```csharp
Console.Write("Hány nap? ");
int days = int.Parse(Console.ReadLine());

double total = 0;
int rainyDays = 0;
for (int i = 1; i <= days; i++)
{
    Console.Write($"{i}. nap (mm): ");
    double amount = double.Parse(Console.ReadLine());
    total += amount;
    if (amount >= 0)
    {
        rainyDays++;
    }
}

Console.WriteLine($"Összesen: {total:F1} mm");
if (days > 0)
{
    Console.WriteLine($"Átlag: {total / days:F1} mm");
}
Console.WriteLine($"Esős napok: {rainyDays}");
```

Az összeg mindig csak az utolsó nap értéke. A `=` felülír, a `+=` hozzáad.
```csharp
Console.Write("Hány nap? ");
int days = int.Parse(Console.ReadLine());

double total = 0;
int rainyDays = 0;
for (int i = 1; i <= days; i++)
{
    Console.Write($"{i}. nap (mm): ");
    double amount = double.Parse(Console.ReadLine());
    total = amount;
    if (amount > 0)
    {
        rainyDays++;
    }
}

Console.WriteLine($"Összesen: {total:F1} mm");
if (days > 0)
{
    Console.WriteLine($"Átlag: {total / days:F1} mm");
}
Console.WriteLine($"Esős napok: {rainyDays}");
```

## Megjegyzés
A `double` osztásnál a 0 osztó nem állítja le a programot: `NaN` vagy `∞` lesz az eredmény. Két `int` osztásakor `DivideByZeroException` jönne.
