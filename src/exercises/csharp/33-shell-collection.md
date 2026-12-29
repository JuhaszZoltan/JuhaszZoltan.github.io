---
title: Kagylógyűjtés
chapter: 16.3
level: 2
---
Egy tengerparti nyaraláson minden este feljegyezték, aznap melyik kagylóból hányat találtak. Az adatok a `shells.csv` fájlban vannak, a beolvasás kész. Írd ki LINQ-kel **fajonként** az összes darabot és azt, hány napon találtak ilyet (egy sor egy nap). A legtöbb darabbal kezdd, egyenlőségnél a faj neve döntsön.

A mellékelt fájlból ez jön ki:

```text
szívkagyló: 13 db, 2 nap
fésűkagyló: 7 db, 3 nap
kékkagyló: 7 db, 1 nap
```

## Fájl: shells.csv
```text
faj;db
kékkagyló;7
fésűkagyló;2
szívkagyló;9
fésűkagyló;4
fésűkagyló;1
szívkagyló;4
```

## Kiindulás
```csharp
List<Find> finds = [];
string[] lines = File.ReadAllLines("shells.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    finds.Add(new Find { Species = parts[0], Pieces = int.Parse(parts[1]) });
}

// Ide jön a csoportosítás és a kiírás.

class Find
{
    public string Species { get; set; }
    public int Pieces { get; set; }
}
```

## Tippek
- Csoportosítás: `finds.GroupBy(f => f.Species)`. Egy csoport kulcsa (`Key`) a faj neve, a csoport maga is sorozat.
- A napok száma a csoport elemszáma (`Count()`), a daraboké viszont összeg: `g.Sum(f => f.Pieces)`.
- A csoportokat is lehet rendezni: `.OrderByDescending(g => g.Sum(f => f.Pieces)).ThenBy(g => g.Key)`.

## Megoldás
```csharp
List<Find> finds = [];
string[] lines = File.ReadAllLines("shells.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    finds.Add(new Find { Species = parts[0], Pieces = int.Parse(parts[1]) });
}

var groups = finds
    .GroupBy(f => f.Species)
    .OrderByDescending(g => g.Sum(f => f.Pieces))
    .ThenBy(g => g.Key);

foreach (var group in groups)
{
    Console.WriteLine($"{group.Key}: {group.Sum(f => f.Pieces)} db, {group.Count()} nap");
}

class Find
{
    public string Species { get; set; }
    public int Pieces { get; set; }
}
```

## Ellenőrzés
```js
test('A mellékelt fájl', { output: `
  szívkagyló: 13 db, 2 nap
  fésűkagyló: 7 db, 3 nap
  kékkagyló: 7 db, 1 nap
` });
test('Másik hét', { files: { 'shells.csv': 'faj;db\nborotvakagyló;1\nkékkagyló;1\nkékkagyló;1\nszívkagyló;12\n' }, output: `
  szívkagyló: 12 db, 1 nap
  kékkagyló: 2 db, 2 nap
  borotvakagyló: 1 db, 1 nap
` });
```

## Tipikus hibák
A darabok helyett kétszer írtad ki a napok számát. Egy nap több kagylót is találhattak, ezért itt a `Pieces` értékek összege kell.
```csharp
List<Find> finds = [];
string[] lines = File.ReadAllLines("shells.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    finds.Add(new Find { Species = parts[0], Pieces = int.Parse(parts[1]) });
}

var groups = finds
    .GroupBy(f => f.Species)
    .OrderByDescending(g => g.Sum(f => f.Pieces))
    .ThenBy(g => g.Key);

foreach (var group in groups)
{
    Console.WriteLine($"{group.Key}: {group.Count()} db, {group.Count()} nap");
}

class Find
{
    public string Species { get; set; }
    public int Pieces { get; set; }
}
```

A csoportok a fájl sorrendjében maradtak. A csoportosítás nem rendez, ahhoz `OrderByDescending` és `ThenBy` kell.
```csharp
List<Find> finds = [];
string[] lines = File.ReadAllLines("shells.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    finds.Add(new Find { Species = parts[0], Pieces = int.Parse(parts[1]) });
}

var groups = finds
    .GroupBy(f => f.Species);

foreach (var group in groups)
{
    Console.WriteLine($"{group.Key}: {group.Sum(f => f.Pieces)} db, {group.Count()} nap");
}

class Find
{
    public string Species { get; set; }
    public int Pieces { get; set; }
}
```

A napok száma szerint rendeztél. A sorrendet a darabok összege dönti el: `g.Sum(f => f.Pieces)`.
```csharp
List<Find> finds = [];
string[] lines = File.ReadAllLines("shells.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    finds.Add(new Find { Species = parts[0], Pieces = int.Parse(parts[1]) });
}

var groups = finds
    .GroupBy(f => f.Species)
    .OrderByDescending(g => g.Count())
    .ThenBy(g => g.Key);

foreach (var group in groups)
{
    Console.WriteLine($"{group.Key}: {group.Sum(f => f.Pieces)} db, {group.Count()} nap");
}

class Find
{
    public string Species { get; set; }
    public int Pieces { get; set; }
}
```

Egyenlő darabszámnál nem a név döntött, hanem a fájl sorrendje. A második szempont: `.ThenBy(g => g.Key)`.
```csharp
List<Find> finds = [];
string[] lines = File.ReadAllLines("shells.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    finds.Add(new Find { Species = parts[0], Pieces = int.Parse(parts[1]) });
}

var groups = finds
    .GroupBy(f => f.Species)
    .OrderByDescending(g => g.Sum(f => f.Pieces));

foreach (var group in groups)
{
    Console.WriteLine($"{group.Key}: {group.Sum(f => f.Pieces)} db, {group.Count()} nap");
}

class Find
{
    public string Species { get; set; }
    public int Pieces { get; set; }
}
```

## Megjegyzés
Ugyanez szótárral a 6.7 feladat módszere: ott kulcsonként két számlálót kellene vezetni, és a rendezés külön lépés lenne.
