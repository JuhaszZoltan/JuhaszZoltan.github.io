---
title: Etetési rend
chapter: 14.4
level: 2
---
Egy állatpark mai etetései a `feedings.csv` fájlban vannak: állat és időpont. A beolvasás kész. A látogató megadja, **mikor érkezik**. Írd ki LINQ-kel az akkor vagy később kezdődő etetéseket időrendben, az egyszerre kezdődőket az állat neve szerint. Az óra és a perc is két számjegyű legyen (`09:15`).

Minta (`11:00`):

```text
11:00 vidra
14:30 pingvin
14:30 rozmár
```

Ha már nem lesz etetés, ez legyen a kimenet: `Mára vége.` A kérdés szövege szabadon választható.

## Fájl: feedings.csv
```text
allat;kezdes
rozmár;14:30
lemur;9:15
pingvin;14:30
vidra;11:00
```

## Kiindulás
```csharp
List<Feeding> feedings = [];
string[] lines = File.ReadAllLines("feedings.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    feedings.Add(new Feeding { Animal = parts[0], Start = TimeOnly.Parse(parts[1]) });
}

Console.Write("Mikor érkezel (óó:pp)? ");
TimeOnly arrival = TimeOnly.Parse(Console.ReadLine());

class Feeding
{
    public string Animal { get; set; }
    public TimeOnly Start { get; set; }
}
```

## Tippek
- Szűrés: `Where(f => f.Start >= arrival)`. Az időpontok ugyanúgy összehasonlíthatók, mint a számok.
- Az elsődleges szempont az `OrderBy`, a másodlagos a `ThenBy`.
- Az eredményt tedd listába (`ToList()`), így a `Count` megmondja, van-e mit kiírni. Az időpont formátuma `:HH:mm`.

## Megoldás
```csharp
List<Feeding> feedings = [];
string[] lines = File.ReadAllLines("feedings.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    feedings.Add(new Feeding { Animal = parts[0], Start = TimeOnly.Parse(parts[1]) });
}

Console.Write("Mikor érkezel (óó:pp)? ");
TimeOnly arrival = TimeOnly.Parse(Console.ReadLine());

List<Feeding> upcoming = feedings
    .Where(f => f.Start >= arrival)
    .OrderBy(f => f.Start)
    .ThenBy(f => f.Animal)
    .ToList();

if (upcoming.Count == 0)
{
    Console.WriteLine("Mára vége.");
}
foreach (Feeding feeding in upcoming)
{
    Console.WriteLine($"{feeding.Start:HH:mm} {feeding.Animal}");
}

class Feeding
{
    public string Animal { get; set; }
    public TimeOnly Start { get; set; }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['11:00'], output: `
  11:00 vidra
  14:30 pingvin
  14:30 rozmár
` });
test('Nyitásra ott van', { inputs: ['8:00'], output: `
  09:15 lemur
  11:00 vidra
  14:30 pingvin
  14:30 rozmár
` });
test('Lekéste', { inputs: ['16:00'], output: 'Mára vége.' });
```

## Tipikus hibák
Az egyszerre kezdődő etetések nem név szerint jöttek. A másodlagos szempontot a `ThenBy` adja.
```csharp
List<Feeding> feedings = [];
string[] lines = File.ReadAllLines("feedings.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    feedings.Add(new Feeding { Animal = parts[0], Start = TimeOnly.Parse(parts[1]) });
}

Console.Write("Mikor érkezel (óó:pp)? ");
TimeOnly arrival = TimeOnly.Parse(Console.ReadLine());

List<Feeding> upcoming = feedings
    .Where(f => f.Start >= arrival)
    .OrderBy(f => f.Start)
    .ToList();

if (upcoming.Count == 0)
{
    Console.WriteLine("Mára vége.");
}
foreach (Feeding feeding in upcoming)
{
    Console.WriteLine($"{feeding.Start:HH:mm} {feeding.Animal}");
}

class Feeding
{
    public string Animal { get; set; }
    public TimeOnly Start { get; set; }
}
```

A második `OrderBy` elölről kezdte a rendezést, ezért név szerint jött a lista, nem időrendben. A további szempont mindig `ThenBy`.
```csharp
List<Feeding> feedings = [];
string[] lines = File.ReadAllLines("feedings.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    feedings.Add(new Feeding { Animal = parts[0], Start = TimeOnly.Parse(parts[1]) });
}

Console.Write("Mikor érkezel (óó:pp)? ");
TimeOnly arrival = TimeOnly.Parse(Console.ReadLine());

List<Feeding> upcoming = feedings
    .Where(f => f.Start >= arrival)
    .OrderBy(f => f.Start)
    .OrderBy(f => f.Animal)
    .ToList();

if (upcoming.Count == 0)
{
    Console.WriteLine("Mára vége.");
}
foreach (Feeding feeding in upcoming)
{
    Console.WriteLine($"{feeding.Start:HH:mm} {feeding.Animal}");
}

class Feeding
{
    public string Animal { get; set; }
    public TimeOnly Start { get; set; }
}
```

Az érkezéskor kezdődő etetés kimaradt. Arra még odaér a látogató: a feltétel `>=`.
```csharp
List<Feeding> feedings = [];
string[] lines = File.ReadAllLines("feedings.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    feedings.Add(new Feeding { Animal = parts[0], Start = TimeOnly.Parse(parts[1]) });
}

Console.Write("Mikor érkezel (óó:pp)? ");
TimeOnly arrival = TimeOnly.Parse(Console.ReadLine());

List<Feeding> upcoming = feedings
    .Where(f => f.Start > arrival)
    .OrderBy(f => f.Start)
    .ThenBy(f => f.Animal)
    .ToList();

if (upcoming.Count == 0)
{
    Console.WriteLine("Mára vége.");
}
foreach (Feeding feeding in upcoming)
{
    Console.WriteLine($"{feeding.Start:HH:mm} {feeding.Animal}");
}

class Feeding
{
    public string Animal { get; set; }
    public TimeOnly Start { get; set; }
}
```

A lista rendezetlen, a fájl sorrendjében maradt. A szűrés után `OrderBy` és `ThenBy` kell.
```csharp
List<Feeding> feedings = [];
string[] lines = File.ReadAllLines("feedings.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    feedings.Add(new Feeding { Animal = parts[0], Start = TimeOnly.Parse(parts[1]) });
}

Console.Write("Mikor érkezel (óó:pp)? ");
TimeOnly arrival = TimeOnly.Parse(Console.ReadLine());

List<Feeding> upcoming = feedings
    .Where(f => f.Start >= arrival)
    .ToList();

if (upcoming.Count == 0)
{
    Console.WriteLine("Mára vége.");
}
foreach (Feeding feeding in upcoming)
{
    Console.WriteLine($"{feeding.Start:HH:mm} {feeding.Animal}");
}

class Feeding
{
    public string Animal { get; set; }
    public TimeOnly Start { get; set; }
}
```

## Megjegyzés
Ha az időpontot szövegként tárolnánk, a `"9:15"` a `"11:00"` mögé kerülne, mert a szövegeket betűnként hasonlítja össze a program. A `TimeOnly` valódi időpont, ezért jó a sorrend.
