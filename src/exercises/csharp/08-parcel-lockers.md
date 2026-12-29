---
title: Csomagautomata
chapter: 2.6
level: 2
---
Egy csomagautomatában a rekeszek jele a sor és az oszlop száma, kötőjellel. Kérd be a **sorok**, majd az **oszlopok** számát, és rajzold ki a jeleket. Egy soron belül két jel között egy szóköz legyen.

Minta (2 sor, 3 oszlop):

```text
1-1 1-2 1-3
2-1 2-2 2-3
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
Console.Write("Sorok: ");
int rows = int.Parse(Console.ReadLine());
Console.Write("Oszlopok: ");
int columns = int.Parse(Console.ReadLine());
```

## Tippek
- Két ciklus kell egymásban: a külső a sorokon, a belső az oszlopokon megy végig.
- A belső ciklusban `Console.Write` kell, mert az nem kezd új sort.
- A belső ciklus **után**, de még a külsőben egy üres `Console.WriteLine();` zárja le a sort.

## Megoldás
```csharp
Console.Write("Sorok: ");
int rows = int.Parse(Console.ReadLine());
Console.Write("Oszlopok: ");
int columns = int.Parse(Console.ReadLine());

for (int row = 1; row <= rows; row++)
{
    for (int column = 1; column <= columns; column++)
    {
        Console.Write($"{row}-{column} ");
    }
    Console.WriteLine();
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [2, 3], output: `
  1-1 1-2 1-3
  2-1 2-2 2-3
` });
test('Egyetlen oszlop', { inputs: [3, 1], output: `
  1-1
  2-1
  3-1
` });
test('Széles automata', { inputs: [2, 5], output: `
  1-1 1-2 1-3 1-4 1-5
  2-1 2-2 2-3 2-4 2-5
` });
```

## Tipikus hibák
Minden jel külön sorba került. A belső ciklusban `Console.Write` kell, `WriteLine` csak a sor végén.
```csharp
Console.Write("Sorok: ");
int rows = int.Parse(Console.ReadLine());
Console.Write("Oszlopok: ");
int columns = int.Parse(Console.ReadLine());

for (int row = 1; row <= rows; row++)
{
    for (int column = 1; column <= columns; column++)
    {
        Console.WriteLine($"{row}-{column} ");
    }
}
```

Minden egy sorba került. A belső ciklus után hiányzik a `Console.WriteLine();`.
```csharp
Console.Write("Sorok: ");
int rows = int.Parse(Console.ReadLine());
Console.Write("Oszlopok: ");
int columns = int.Parse(Console.ReadLine());

for (int row = 1; row <= rows; row++)
{
    for (int column = 1; column <= columns; column++)
    {
        Console.Write($"{row}-{column} ");
    }
}
```

A két szám felcserélődött: elöl a sor, utána az oszlop áll.
```csharp
Console.Write("Sorok: ");
int rows = int.Parse(Console.ReadLine());
Console.Write("Oszlopok: ");
int columns = int.Parse(Console.ReadLine());

for (int row = 1; row <= rows; row++)
{
    for (int column = 1; column <= columns; column++)
    {
        Console.Write($"{column}-{row} ");
    }
    Console.WriteLine();
}
```

A sorok és az oszlopok száma felcserélődött a két ciklus feltételében.
```csharp
Console.Write("Sorok: ");
int rows = int.Parse(Console.ReadLine());
Console.Write("Oszlopok: ");
int columns = int.Parse(Console.ReadLine());

for (int row = 1; row <= columns; row++)
{
    for (int column = 1; column <= rows; column++)
    {
        Console.Write($"{row}-{column} ");
    }
    Console.WriteLine();
}
```

## Megjegyzés
A sorok végén álló szóköz itt nem számít hibának. A képernyőn nem látszik, de a 3. fejezet `string.Join` metódusával el is kerülhető.
