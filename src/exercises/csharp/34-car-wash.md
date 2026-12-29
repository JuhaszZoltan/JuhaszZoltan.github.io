---
title: Autómosó
chapter: 16.6
level: 3
---
Egy autómosó kapuja minden autó érkezését feljegyzi az `arrivals.txt` fájlba (soronként egy időpont, például `7:42`). A beolvasás kész. A tulajdonos tudni szeretné, mikor kell megnyitni a második mosóállást. Kérj be egy **határt**, és írd ki LINQ-kel azokat az **órákat**, amelyekben legalább ennyi autó érkezett, az órák sorrendjében.

Minta (3):

```text
7 óra: 4 autó
9 óra: 3 autó
```

Ha egyetlen óra sem éri el a határt, ez legyen a kimenet: `Elég egy mosóállás.` A kérdés szövege szabadon választható.

## Fájl: arrivals.txt
```text
9:05
7:12
7:20
9:31
7:42
8:15
10:02
7:55
9:48
10:40
```

## Kiindulás
```csharp
List<TimeOnly> arrivals = [];
foreach (string line in File.ReadAllLines("arrivals.txt"))
{
    arrivals.Add(TimeOnly.Parse(line));
}

Console.Write("Hány autótól kell második mosóállás? ");
int limit = int.Parse(Console.ReadLine());
```

## Tippek
- A csoportosítás kulcsa számított érték is lehet. Egy időpontból az óra: `t.Hour`.
- A feltétel a **csoportra** vonatkozik, ezért a `Where` a `GroupBy` után áll: `.Where(g => g.Count() >= limit)`.
- Rendezés a kulcs szerint: `.OrderBy(g => g.Key)`. Ha az eredményt listába teszed, a `Count` megmondja, volt-e ilyen óra.

## Megoldás
```csharp
List<TimeOnly> arrivals = [];
foreach (string line in File.ReadAllLines("arrivals.txt"))
{
    arrivals.Add(TimeOnly.Parse(line));
}

Console.Write("Hány autótól kell második mosóállás? ");
int limit = int.Parse(Console.ReadLine());

var busyHours = arrivals
    .GroupBy(t => t.Hour)
    .Where(g => g.Count() >= limit)
    .OrderBy(g => g.Key)
    .ToList();

if (busyHours.Count == 0)
{
    Console.WriteLine("Elég egy mosóállás.");
}
foreach (var group in busyHours)
{
    Console.WriteLine($"{group.Key} óra: {group.Count()} autó");
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [3], output: `
  7 óra: 4 autó
  9 óra: 3 autó
` });
test('Alacsony határ', { inputs: [1], output: `
  7 óra: 4 autó
  8 óra: 1 autó
  9 óra: 3 autó
  10 óra: 2 autó
` });
test('Magas határ', { inputs: [5], output: 'Elég egy mosóállás.' });
```

## Tipikus hibák
Percre pontosan csoportosítottál, ezért szinte minden csoportban egyetlen autó van. A kulcs az időpont órája legyen: `t.Hour`.
```csharp
List<TimeOnly> arrivals = [];
foreach (string line in File.ReadAllLines("arrivals.txt"))
{
    arrivals.Add(TimeOnly.Parse(line));
}

Console.Write("Hány autótól kell második mosóállás? ");
int limit = int.Parse(Console.ReadLine());

var busyHours = arrivals
    .GroupBy(t => t)
    .Where(g => g.Count() >= limit)
    .OrderBy(g => g.Key)
    .ToList();

if (busyHours.Count == 0)
{
    Console.WriteLine("Elég egy mosóállás.");
}
foreach (var group in busyHours)
{
    Console.WriteLine($"{group.Key} óra: {group.Count()} autó");
}
```

A pontosan a határt elérő óra kimaradt. A „legalább” jele a `>=`.
```csharp
List<TimeOnly> arrivals = [];
foreach (string line in File.ReadAllLines("arrivals.txt"))
{
    arrivals.Add(TimeOnly.Parse(line));
}

Console.Write("Hány autótól kell második mosóállás? ");
int limit = int.Parse(Console.ReadLine());

var busyHours = arrivals
    .GroupBy(t => t.Hour)
    .Where(g => g.Count() > limit)
    .OrderBy(g => g.Key)
    .ToList();

if (busyHours.Count == 0)
{
    Console.WriteLine("Elég egy mosóállás.");
}
foreach (var group in busyHours)
{
    Console.WriteLine($"{group.Key} óra: {group.Count()} autó");
}
```

Az órák a fájlban való első előfordulásuk sorrendjében jöttek. A rendezéshez `.OrderBy(g => g.Key)` kell.
```csharp
List<TimeOnly> arrivals = [];
foreach (string line in File.ReadAllLines("arrivals.txt"))
{
    arrivals.Add(TimeOnly.Parse(line));
}

Console.Write("Hány autótól kell második mosóállás? ");
int limit = int.Parse(Console.ReadLine());

var busyHours = arrivals
    .GroupBy(t => t.Hour)
    .Where(g => g.Count() >= limit)
    .ToList();

if (busyHours.Count == 0)
{
    Console.WriteLine("Elég egy mosóállás.");
}
foreach (var group in busyHours)
{
    Console.WriteLine($"{group.Key} óra: {group.Count()} autó");
}
```

Az autók száma szerint rendeztél, nem az órák szerint. A rendezés alapja a csoport kulcsa: `g.Key`.
```csharp
List<TimeOnly> arrivals = [];
foreach (string line in File.ReadAllLines("arrivals.txt"))
{
    arrivals.Add(TimeOnly.Parse(line));
}

Console.Write("Hány autótól kell második mosóállás? ");
int limit = int.Parse(Console.ReadLine());

var busyHours = arrivals
    .GroupBy(t => t.Hour)
    .Where(g => g.Count() >= limit)
    .OrderByDescending(g => g.Count())
    .ToList();

if (busyHours.Count == 0)
{
    Console.WriteLine("Elég egy mosóállás.");
}
foreach (var group in busyHours)
{
    Console.WriteLine($"{group.Key} óra: {group.Count()} autó");
}
```

## Megjegyzés
A `Where` kétféle helyen állhat. A csoportosítás előtt egy-egy autót szűr, utána egész csoportokat. Az SQL-ben ugyanez a különbség a `WHERE` és a `HAVING` között.
