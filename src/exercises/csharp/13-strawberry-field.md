---
title: Szedd magad!
chapter: 5.2
level: 1
---
Az epresben te szeded, amit megveszel. Az első 5 kilogramm ára kilónként 1200 Ft, ami e fölött van, az kilónként már csak 900 Ft. Írd meg a `Price` metódust, amely a kilogrammokból kiszámolja az árat. A főprogram kész, azon ne változtass.

Minta (6 kg):

```text
Fizetendő: 6 900 Ft
Két kilóval többért: 8 700 Ft
```

## Kiindulás
```csharp
Console.Write("Hány kilót szedtél? ");
int kilograms = int.Parse(Console.ReadLine());
Console.WriteLine($"Fizetendő: {Price(kilograms):N0} Ft");
Console.WriteLine($"Két kilóval többért: {Price(kilograms + 2):N0} Ft");

static int Price(int kilograms)
{
    // Ide jön a számolás.
    return 0;
}
```

## Tippek
- A metódus ne írjon ki semmit: számoljon, és a `return` adja vissza az eredményt.
- Két eset van. Legfeljebb 5 kilónál egyetlen szorzás elég.
- 5 kiló fölött az ár két részből áll: az első öt kiló a drágább áron, a többi (`kilograms - 5`) az olcsóbbon.

## Megoldás
```csharp
Console.Write("Hány kilót szedtél? ");
int kilograms = int.Parse(Console.ReadLine());
Console.WriteLine($"Fizetendő: {Price(kilograms):N0} Ft");
Console.WriteLine($"Két kilóval többért: {Price(kilograms + 2):N0} Ft");

static int Price(int kilograms)
{
    int price = kilograms * 1200;
    if (kilograms > 5)
    {
        price = 5 * 1200 + (kilograms - 5) * 900;
    }
    return price;
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [6], output: `
  Fizetendő: 6 900 Ft
  Két kilóval többért: 8 700 Ft
` });
test('Pontosan öt kiló', { inputs: [5], output: `
  Fizetendő: 6 000 Ft
  Két kilóval többért: 7 800 Ft
` });
test('Egy kis kosár', { inputs: [1], output: `
  Fizetendő: 1 200 Ft
  Két kilóval többért: 3 600 Ft
` });
test('Lekvárnak való', { inputs: [20], output: `
  Fizetendő: 19 500 Ft
  Két kilóval többért: 21 300 Ft
` });
```

## Tipikus hibák
Öt kiló fölött az egész mennyiséget olcsóbban számoltad. Az első öt kiló ára ilyenkor is 1200 Ft, a kedvezmény csak a többire jár.
```csharp
Console.Write("Hány kilót szedtél? ");
int kilograms = int.Parse(Console.ReadLine());
Console.WriteLine($"Fizetendő: {Price(kilograms):N0} Ft");
Console.WriteLine($"Két kilóval többért: {Price(kilograms + 2):N0} Ft");

static int Price(int kilograms)
{
    int price = kilograms * 1200;
    if (kilograms > 5)
    {
        price = kilograms * 900;
    }
    return price;
}
```

Az első öt kiló ára kimaradt. A teljes ár két rész összege: `5 * 1200 + (kilograms - 5) * 900`.
```csharp
Console.Write("Hány kilót szedtél? ");
int kilograms = int.Parse(Console.ReadLine());
Console.WriteLine($"Fizetendő: {Price(kilograms):N0} Ft");
Console.WriteLine($"Két kilóval többért: {Price(kilograms + 2):N0} Ft");

static int Price(int kilograms)
{
    int price = kilograms * 1200;
    if (kilograms > 5)
    {
        price = (kilograms - 5) * 900;
    }
    return price;
}
```

Az öt kilót kétszer is kifizettetted: a drágább áron, és az olcsóbb részben is benne maradt. Az olcsóbb részből vond le: `(kilograms - 5) * 900`.
```csharp
Console.Write("Hány kilót szedtél? ");
int kilograms = int.Parse(Console.ReadLine());
Console.WriteLine($"Fizetendő: {Price(kilograms):N0} Ft");
Console.WriteLine($"Két kilóval többért: {Price(kilograms + 2):N0} Ft");

static int Price(int kilograms)
{
    int price = kilograms * 1200;
    if (kilograms > 5)
    {
        price = 5 * 1200 + kilograms * 900;
    }
    return price;
}
```

## Megjegyzés
A metódust kétszer hívtuk, a szabályt mégis csak egyszer kellett leírni. Ha jövőre drágul az eper, egyetlen helyen kell átírni.
