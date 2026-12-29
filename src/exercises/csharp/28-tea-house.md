---
title: Teaház
chapter: 12.4
level: 2
---
Egy teaház tegnapi eladásai a `teas.csv` fájlban vannak: a tea neve, fajtája, és hány csésze fogyott belőle. A beolvasás kész. Kérj be egy **fajtát** (például `gyümölcs`), és írd ki LINQ-kel, hány ilyen tea van, átlagosan hány csésze fogyott belőlük (egy tizedesjegyre), és melyik volt a legnépszerűbb.

Minta (`gyümölcs`):

```text
3 tea, átlagosan 41,7 csésze
Legnépszerűbb: erdei bogyós (58 csésze)
```

Ha nincs ilyen fajta, egyetlen sor kell: `Nincs ilyen fajta.` A kérdés szövege szabadon választható.

## Fájl: teas.csv
```text
tea;fajta;csesze
erdei bogyós;gyümölcs;58
angol reggeli;fekete;96
almás-fahéjas;gyümölcs;45
assam;fekete;71
csipkebogyó;gyümölcs;22
```

## Kiindulás
```csharp
List<Tea> teas = [];
string[] lines = File.ReadAllLines("teas.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    teas.Add(new Tea { Name = parts[0], Kind = parts[1], Cups = int.Parse(parts[2]) });
}

Console.Write("Fajta: ");
string kind = Console.ReadLine();

class Tea
{
    public string Name { get; set; }
    public string Kind { get; set; }
    public int Cups { get; set; }
}
```

## Tippek
- Először számold meg, hány ilyen tea van: `teas.Count(t => t.Kind == kind)`. Ha 0, nincs mit átlagolni: üres sorozatra az `Average` kivételt dob.
- Az átlag előbb szűr, utána számol: `teas.Where(t => t.Kind == kind).Average(t => t.Cups)`.
- A legnépszerűbb tea egy egész objektum, nem egy szám: a szűrés után `MaxBy` kell, nem `Max`.

## Megoldás
```csharp
List<Tea> teas = [];
string[] lines = File.ReadAllLines("teas.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    teas.Add(new Tea { Name = parts[0], Kind = parts[1], Cups = int.Parse(parts[2]) });
}

Console.Write("Fajta: ");
string kind = Console.ReadLine();

int count = teas.Count(t => t.Kind == kind);
if (count == 0)
{
    Console.WriteLine("Nincs ilyen fajta.");
}
else
{
    double average = teas.Where(t => t.Kind == kind).Average(t => t.Cups);
    Tea best = teas.Where(t => t.Kind == kind).MaxBy(t => t.Cups);
    Console.WriteLine($"{count} tea, átlagosan {average:F1} csésze");
    Console.WriteLine($"Legnépszerűbb: {best.Name} ({best.Cups} csésze)");
}

class Tea
{
    public string Name { get; set; }
    public string Kind { get; set; }
    public int Cups { get; set; }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['gyümölcs'], output: `
  3 tea, átlagosan 41,7 csésze
  Legnépszerűbb: erdei bogyós (58 csésze)
` });
test('A másik fajta', { inputs: ['fekete'], output: `
  2 tea, átlagosan 83,5 csésze
  Legnépszerűbb: angol reggeli (96 csésze)
` });
test('Nincs ilyen', { inputs: ['zöld'], output: 'Nincs ilyen fajta.' });
```

## Tipikus hibák
Leállt a program annál a fajtánál, amelyből nincs semmi: üres sorozatnak nincs átlaga. A számolás előtt vizsgáld meg, van-e ilyen tea.
Minta: `^(?=[\s\S]*Average\()(?![\s\S]*Nincs ilyen fajta)`
```csharp
List<Tea> teas = [];
string[] lines = File.ReadAllLines("teas.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    teas.Add(new Tea { Name = parts[0], Kind = parts[1], Cups = int.Parse(parts[2]) });
}

Console.Write("Fajta: ");
string kind = Console.ReadLine();

int count = teas.Count(t => t.Kind == kind);
double average = teas.Where(t => t.Kind == kind).Average(t => t.Cups);
Tea best = teas.Where(t => t.Kind == kind).MaxBy(t => t.Cups);
Console.WriteLine($"{count} tea, átlagosan {average:F1} csésze");
Console.WriteLine($"Legnépszerűbb: {best.Name} ({best.Cups} csésze)");

class Tea
{
    public string Name { get; set; }
    public string Kind { get; set; }
    public int Cups { get; set; }
}
```

Az átlagba minden tea beleszámított. Előbb szűrj, és a szűrt sorozaton hívd az `Average` metódust.
```csharp
List<Tea> teas = [];
string[] lines = File.ReadAllLines("teas.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    teas.Add(new Tea { Name = parts[0], Kind = parts[1], Cups = int.Parse(parts[2]) });
}

Console.Write("Fajta: ");
string kind = Console.ReadLine();

int count = teas.Count(t => t.Kind == kind);
if (count == 0)
{
    Console.WriteLine("Nincs ilyen fajta.");
}
else
{
    double average = teas.Average(t => t.Cups);
    Tea best = teas.Where(t => t.Kind == kind).MaxBy(t => t.Cups);
    Console.WriteLine($"{count} tea, átlagosan {average:F1} csésze");
    Console.WriteLine($"Legnépszerűbb: {best.Name} ({best.Cups} csésze)");
}

class Tea
{
    public string Name { get; set; }
    public string Kind { get; set; }
    public int Cups { get; set; }
}
```

A legnépszerűbb teát az összes közül választottad ki. A keresés elé is kell a szűrés.
```csharp
List<Tea> teas = [];
string[] lines = File.ReadAllLines("teas.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    teas.Add(new Tea { Name = parts[0], Kind = parts[1], Cups = int.Parse(parts[2]) });
}

Console.Write("Fajta: ");
string kind = Console.ReadLine();

int count = teas.Count(t => t.Kind == kind);
if (count == 0)
{
    Console.WriteLine("Nincs ilyen fajta.");
}
else
{
    double average = teas.Where(t => t.Kind == kind).Average(t => t.Cups);
    Tea best = teas.MaxBy(t => t.Cups);
    Console.WriteLine($"{count} tea, átlagosan {average:F1} csésze");
    Console.WriteLine($"Legnépszerűbb: {best.Name} ({best.Cups} csésze)");
}

class Tea
{
    public string Name { get; set; }
    public string Kind { get; set; }
    public int Cups { get; set; }
}
```

A legkevésbé kelendő teát írtad ki. A legnagyobb értékű elemet a `MaxBy` adja, a legkisebbet a `MinBy`.
```csharp
List<Tea> teas = [];
string[] lines = File.ReadAllLines("teas.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    teas.Add(new Tea { Name = parts[0], Kind = parts[1], Cups = int.Parse(parts[2]) });
}

Console.Write("Fajta: ");
string kind = Console.ReadLine();

int count = teas.Count(t => t.Kind == kind);
if (count == 0)
{
    Console.WriteLine("Nincs ilyen fajta.");
}
else
{
    double average = teas.Where(t => t.Kind == kind).Average(t => t.Cups);
    Tea best = teas.Where(t => t.Kind == kind).MinBy(t => t.Cups);
    Console.WriteLine($"{count} tea, átlagosan {average:F1} csésze");
    Console.WriteLine($"Legnépszerűbb: {best.Name} ({best.Cups} csésze)");
}

class Tea
{
    public string Name { get; set; }
    public string Kind { get; set; }
    public int Cups { get; set; }
}
```

## Megjegyzés
Ugyanazt a szűrést háromszor írtuk le. A 14. fejezetben a szűrt elemeket egyszer listába gyűjtjük, és onnan mindhárom kérdésre abból válaszolunk.
