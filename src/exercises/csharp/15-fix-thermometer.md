---
title: Javítsd ki: rossz hőmérő
chapter: 5.5
level: 2
---
Kiderült, hogy a kerti hőmérő mindig **3 fokkal többet** mutat. A program bekér négy mérést, kijavítja, és kiírja a legmelegebbet. A főprogram jó, de **mindkét metódusban van egy hiba**. Keresd meg és javítsd ki őket.

Minta (5, 8, -1, 2):

```text
Javítva: 2 5 -4 -1
Legmelegebb: 5 °C
```

## Kiindulás
```csharp
int[] temperatures = new int[4];
for (int i = 0; i < temperatures.Length; i++)
{
    Console.Write($"{i + 1}. mérés: ");
    temperatures[i] = int.Parse(Console.ReadLine());
}

Correct(temperatures);
Console.WriteLine($"Javítva: {string.Join(" ", temperatures)}");
Console.WriteLine($"Legmelegebb: {Warmest(temperatures)} °C");

static void Correct(int[] values)
{
    for (int i = 0; i < values.Length; i++)
    {
        int value = values[i];
        value -= 3;
    }
}

static int Warmest(int[] values)
{
    int warmest = 0;
    foreach (int value in values)
    {
        if (value > warmest)
        {
            warmest = value;
        }
    }
    return warmest;
}
```

## Tippek
- Próbáld ki pozitív mérésekkel, aztán csupa negatívval is: más-más hiba látszik.
- Az `int value = values[i];` másolatot készít. Ha a másolatot módosítod, a tömb eleme nem változik.
- A `Warmest` 0-ról indul, de a mérések között talán nincs is 0 vagy annál nagyobb. Induljon a tömb első eleméről: `values[0]`.

## Megoldás
```csharp
int[] temperatures = new int[4];
for (int i = 0; i < temperatures.Length; i++)
{
    Console.Write($"{i + 1}. mérés: ");
    temperatures[i] = int.Parse(Console.ReadLine());
}

Correct(temperatures);
Console.WriteLine($"Javítva: {string.Join(" ", temperatures)}");
Console.WriteLine($"Legmelegebb: {Warmest(temperatures)} °C");

static void Correct(int[] values)
{
    for (int i = 0; i < values.Length; i++)
    {
        values[i] -= 3;
    }
}

static int Warmest(int[] values)
{
    int warmest = values[0];
    foreach (int value in values)
    {
        if (value > warmest)
        {
            warmest = value;
        }
    }
    return warmest;
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [5, 8, -1, 2], output: `
  Javítva: 2 5 -4 -1
  Legmelegebb: 5 °C
` });
test('Hideg hét', { inputs: [1, -2, 0, -7], output: `
  Javítva: -2 -5 -3 -10
  Legmelegebb: -2 °C
` });
```

## Tipikus hibák
A mérések javítása már jó, de a hideg héten 0 fok lett a legmelegebb, pedig a javított mérések között nincs is 0. A keresés a tömb első eleméről induljon.
```csharp
int[] temperatures = new int[4];
for (int i = 0; i < temperatures.Length; i++)
{
    Console.Write($"{i + 1}. mérés: ");
    temperatures[i] = int.Parse(Console.ReadLine());
}

Correct(temperatures);
Console.WriteLine($"Javítva: {string.Join(" ", temperatures)}");
Console.WriteLine($"Legmelegebb: {Warmest(temperatures)} °C");

static void Correct(int[] values)
{
    for (int i = 0; i < values.Length; i++)
    {
        values[i] -= 3;
    }
}

static int Warmest(int[] values)
{
    int warmest = 0;
    foreach (int value in values)
    {
        if (value > warmest)
        {
            warmest = value;
        }
    }
    return warmest;
}
```

A legmelegebb keresése már jó, de a mérések nem változtak. A `value` csak másolat: magát a tömbelemet csökkentsd, `values[i] -= 3;`.
```csharp
int[] temperatures = new int[4];
for (int i = 0; i < temperatures.Length; i++)
{
    Console.Write($"{i + 1}. mérés: ");
    temperatures[i] = int.Parse(Console.ReadLine());
}

Correct(temperatures);
Console.WriteLine($"Javítva: {string.Join(" ", temperatures)}");
Console.WriteLine($"Legmelegebb: {Warmest(temperatures)} °C");

static void Correct(int[] values)
{
    for (int i = 0; i < values.Length; i++)
    {
        int value = values[i];
        value -= 3;
    }
}

static int Warmest(int[] values)
{
    int warmest = values[0];
    foreach (int value in values)
    {
        if (value > warmest)
        {
            warmest = value;
        }
    }
    return warmest;
}
```

Minden mérés helyére −3 került. A `values[i] = -3` értékadás, a csökkentés `values[i] -= 3`.
```csharp
int[] temperatures = new int[4];
for (int i = 0; i < temperatures.Length; i++)
{
    Console.Write($"{i + 1}. mérés: ");
    temperatures[i] = int.Parse(Console.ReadLine());
}

Correct(temperatures);
Console.WriteLine($"Javítva: {string.Join(" ", temperatures)}");
Console.WriteLine($"Legmelegebb: {Warmest(temperatures)} °C");

static void Correct(int[] values)
{
    for (int i = 0; i < values.Length; i++)
    {
        values[i] = -3;
    }
}

static int Warmest(int[] values)
{
    int warmest = values[0];
    foreach (int value in values)
    {
        if (value > warmest)
        {
            warmest = value;
        }
    }
    return warmest;
}
```

## Megjegyzés
A tömb referenciatípus: a metódus ugyanazt a tömböt kapja, amelyik a főprogramé, ezért kell csak `void` a `Correct` elé. Az `int` viszont érték, abból mindig másolat készül.
