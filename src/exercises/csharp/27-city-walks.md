---
title: Városi séták
chapter: 12.2
level: 1
---
Egy idegenvezető mai sétái a `walks.csv` fájlban vannak: kezdés, résztvevők száma, közülük hány gyerek. A beolvasás kész, a séták a `walks` listában vannak. Írd ki **LINQ-kel** az összes résztvevőt, a sétánkénti átlagot egy tizedesjegyre, és azt, hány sétán nem volt gyerek.

A mellékelt fájlból ez jön ki:

```text
Összes résztvevő: 86
Átlagosan: 21,5
Gyerek nélküli séta: 1
```

## Fájl: walks.csv
```text
kezdes;resztvevok;gyerekek
9:00;18;4
11:00;27;9
14:00;31;6
18:30;10;0
```

## Kiindulás
```csharp
List<Walk> walks = [];
string[] lines = File.ReadAllLines("walks.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    walks.Add(new Walk { Start = parts[0], Visitors = int.Parse(parts[1]), Children = int.Parse(parts[2]) });
}

// Ide jön a három kiírás.

class Walk
{
    public string Start { get; set; }
    public int Visitors { get; set; }
    public int Children { get; set; }
}
```

## Tippek
- Mindhárom válasz egyetlen metódushívás a listán: `Sum`, `Average`, `Count`.
- A zárójelbe lambda kerül, amely megmondja, a séta melyik adatával számoljon: `walks.Sum(w => w.Visitors)`.
- A `Count` feltételt kap, vagyis igaz vagy hamis eredményű lambdát: `w => w.Children == 0`.

## Megoldás
```csharp
List<Walk> walks = [];
string[] lines = File.ReadAllLines("walks.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    walks.Add(new Walk { Start = parts[0], Visitors = int.Parse(parts[1]), Children = int.Parse(parts[2]) });
}

Console.WriteLine($"Összes résztvevő: {walks.Sum(w => w.Visitors)}");
Console.WriteLine($"Átlagosan: {walks.Average(w => w.Visitors):F1}");
Console.WriteLine($"Gyerek nélküli séta: {walks.Count(w => w.Children == 0)}");

class Walk
{
    public string Start { get; set; }
    public int Visitors { get; set; }
    public int Children { get; set; }
}
```

## Ellenőrzés
```js
test('A mellékelt fájl', { output: `
  Összes résztvevő: 86
  Átlagosan: 21,5
  Gyerek nélküli séta: 1
` });
test('Csendes nap', { files: { 'walks.csv': 'kezdes;resztvevok;gyerekek\n9:00;4;0\n12:00;0;0\n15:00;7;2\n' }, output: `
  Összes résztvevő: 11
  Átlagosan: 3,7
  Gyerek nélküli séta: 2
` });
```

## Kikötések
- tilos: `foreach`, `+=` | Itt saját ciklus nélkül, LINQ-kel válaszolj.

## Tipikus hibák
Az átlagból elveszett a tizedesrész, mert két egész számot osztottál. Az `Average` metódus helyesen, törtként számol.
```csharp
List<Walk> walks = [];
string[] lines = File.ReadAllLines("walks.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    walks.Add(new Walk { Start = parts[0], Visitors = int.Parse(parts[1]), Children = int.Parse(parts[2]) });
}

Console.WriteLine($"Összes résztvevő: {walks.Sum(w => w.Visitors)}");
Console.WriteLine($"Átlagosan: {walks.Sum(w => w.Visitors) / walks.Count:F1}");
Console.WriteLine($"Gyerek nélküli séta: {walks.Count(w => w.Children == 0)}");

class Walk
{
    public string Start { get; set; }
    public int Visitors { get; set; }
    public int Children { get; set; }
}
```

Azokat a sétákat számoltad, amelyeken volt gyerek. A feltétel most a `w.Children == 0`.
```csharp
List<Walk> walks = [];
string[] lines = File.ReadAllLines("walks.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    walks.Add(new Walk { Start = parts[0], Visitors = int.Parse(parts[1]), Children = int.Parse(parts[2]) });
}

Console.WriteLine($"Összes résztvevő: {walks.Sum(w => w.Visitors)}");
Console.WriteLine($"Átlagosan: {walks.Average(w => w.Visitors):F1}");
Console.WriteLine($"Gyerek nélküli séta: {walks.Count(w => w.Children > 0)}");

class Walk
{
    public string Start { get; set; }
    public int Visitors { get; set; }
    public int Children { get; set; }
}
```

Az utolsó sorban minden séta benne van. A `Count` feltétel nélkül a lista hosszát adja, a feltételt a zárójelbe kell írni.
```csharp
List<Walk> walks = [];
string[] lines = File.ReadAllLines("walks.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    walks.Add(new Walk { Start = parts[0], Visitors = int.Parse(parts[1]), Children = int.Parse(parts[2]) });
}

Console.WriteLine($"Összes résztvevő: {walks.Sum(w => w.Visitors)}");
Console.WriteLine($"Átlagosan: {walks.Average(w => w.Visitors):F1}");
Console.WriteLine($"Gyerek nélküli séta: {walks.Count()}");

class Walk
{
    public string Start { get; set; }
    public int Visitors { get; set; }
    public int Children { get; set; }
}
```

Az átlagot nem egy tizedesjegyre írtad ki. A formátum a kapcsos zárójelen belülre, a kifejezés mögé kerül: `:F1`.
```csharp
List<Walk> walks = [];
string[] lines = File.ReadAllLines("walks.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    walks.Add(new Walk { Start = parts[0], Visitors = int.Parse(parts[1]), Children = int.Parse(parts[2]) });
}

Console.WriteLine($"Összes résztvevő: {walks.Sum(w => w.Visitors)}");
Console.WriteLine($"Átlagosan: {walks.Average(w => w.Visitors)}");
Console.WriteLine($"Gyerek nélküli séta: {walks.Count(w => w.Children == 0)}");

class Walk
{
    public string Start { get; set; }
    public int Visitors { get; set; }
    public int Children { get; set; }
}
```

## Megjegyzés
Három ciklus és három segédváltozó helyett három kifejezés. Az `Average` viszont üres listánál kivételt dob: arról a 12.4 szól.
