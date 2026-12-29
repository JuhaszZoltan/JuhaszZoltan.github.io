---
title: Tojásosdoboz
chapter: 1.5
level: 2
---
A tanyán tízes dobozokba csomagolják a tojást. Kérd be, hány **tojás** gyűlt össze, és írd ki, hány doboz lesz tele, hány tojás marad ki, és hány doboz kell, ha a maradékot is becsomagolják.

Minta (47):

```text
Teli doboz: 4
Kimarad: 7
Az összeshez kell: 5
```

Legyen a doboz mérete konstans. A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
const int BoxSize = 10;

Console.Write("Hány tojás van? ");
int eggs = int.Parse(Console.ReadLine());
```

## Tippek
- Két egész szám osztása egész: `eggs / BoxSize` a teli dobozok száma.
- Az osztás maradéka: `eggs % BoxSize`.
- Felfelé kerekítés: `Math.Ceiling(…)`. Ha mindkét szám egész, a törtrész már az osztáskor elvész: az egyiket előbb alakítsd át: `(double)eggs / BoxSize`.

## Megoldás
```csharp
const int BoxSize = 10;

Console.Write("Hány tojás van? ");
int eggs = int.Parse(Console.ReadLine());

int full = eggs / BoxSize;
int rest = eggs % BoxSize;
double needed = Math.Ceiling((double)eggs / BoxSize);

Console.WriteLine($"Teli doboz: {full}");
Console.WriteLine($"Kimarad: {rest}");
Console.WriteLine($"Az összeshez kell: {needed}");
```

## Ellenőrzés
```js
test('A minta', { inputs: [47], output: `
  Teli doboz: 4
  Kimarad: 7
  Az összeshez kell: 5
` });
test('Pont kijön', { inputs: [60], output: `
  Teli doboz: 6
  Kimarad: 0
  Az összeshez kell: 6
` });
test('Egy doboz sem telik meg', { inputs: [4], output: `
  Teli doboz: 0
  Kimarad: 4
  Az összeshez kell: 1
` });
```

## Tipikus hibák
Amikor pont kijön, eggyel több dobozt számolsz. 60 tojáshoz hat doboz elég.
```csharp
const int BoxSize = 10;

Console.Write("Hány tojás van? ");
int eggs = int.Parse(Console.ReadLine());

int full = eggs / BoxSize;
int rest = eggs % BoxSize;
int needed = full + 1;

Console.WriteLine($"Teli doboz: {full}");
Console.WriteLine($"Kimarad: {rest}");
Console.WriteLine($"Az összeshez kell: {needed}");
```

Két egész szám osztása már egész, így nincs mit felfelé kerekíteni. Az osztás előtt alakítsd át az egyiket: `(double)eggs / BoxSize`.
```csharp
const int BoxSize = 10;

Console.Write("Hány tojás van? ");
int eggs = int.Parse(Console.ReadLine());

int full = eggs / BoxSize;
int rest = eggs % BoxSize;
double needed = Math.Ceiling((double)(eggs / BoxSize));

Console.WriteLine($"Teli doboz: {full}");
Console.WriteLine($"Kimarad: {rest}");
Console.WriteLine($"Az összeshez kell: {needed}");
```

A `Math.Round` a közelebbi egészre kerekít: 4 tojásból 0 doboz lesz. Felfelé a `Math.Ceiling` kerekít.
```csharp
const int BoxSize = 10;

Console.Write("Hány tojás van? ");
int eggs = int.Parse(Console.ReadLine());

int full = eggs / BoxSize;
int rest = eggs % BoxSize;
double needed = Math.Round((double)eggs / BoxSize);

Console.WriteLine($"Teli doboz: {full}");
Console.WriteLine($"Kimarad: {rest}");
Console.WriteLine($"Az összeshez kell: {needed}");
```

## Megjegyzés
Feltétel nélkül, csupa egész számmal is megy: `(eggs + BoxSize - 1) / BoxSize`. Próbáld ki 47-tel és 60-nal.
