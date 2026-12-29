---
title: Libegő
chapter: 9.3
level: 2
---
A libegő napi utasszámai a `chairlift.csv` fájlban vannak. Az első sor fejléc, utána soronként egy nap következik: a dátum és az utasok száma, pontosvesszővel elválasztva. Olvasd be a fájlt objektumlistába, és írd ki a napok számát, az összes utast ezres tagolással (`:N0`) és a legforgalmasabb napot (holtversenynél az elsőt).

A mellékelt fájlból ez jön ki:

```text
Napok száma: 4
Összes utas: 1 266
Legforgalmasabb: 07-11 (540 utas)
```

A fájl itt a program mellett van, ezért elég a neve: `"chairlift.csv"`. Visual Studióban a `data` mappa útvonala is kellene elé (9.1).

## Fájl: chairlift.csv
```text
datum;utasok
07-10;318
07-11;540
07-12;76
07-13;332
```

## Kiindulás
```csharp
List<Day> days = [];

// Ide jön a beolvasás és a számolás.

class Day
{
    public string Date { get; set; }
    public int Passengers { get; set; }
}
```

## Tippek
- Beolvasás: `string[] lines = File.ReadAllLines("chairlift.csv");`, vagy soronként, `StreamReader` segítségével.
- A fejlécet hagyd ki: a ciklus az 1 indexről indul. Egy sorból egy objektum lesz: `Split(';')`, majd `new Day { Date = parts[0], Passengers = int.Parse(parts[1]) }`.
- A legforgalmasabb nap keresése az első nappal indul: `Day busiest = days[0];`.

## Megoldás
```csharp
List<Day> days = [];

string[] lines = File.ReadAllLines("chairlift.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    days.Add(new Day { Date = parts[0], Passengers = int.Parse(parts[1]) });
}

int total = 0;
Day busiest = days[0];
foreach (Day day in days)
{
    total += day.Passengers;
    if (day.Passengers > busiest.Passengers)
    {
        busiest = day;
    }
}
Console.WriteLine($"Napok száma: {days.Count}");
Console.WriteLine($"Összes utas: {total:N0}");
Console.WriteLine($"Legforgalmasabb: {busiest.Date} ({busiest.Passengers} utas)");

class Day
{
    public string Date { get; set; }
    public int Passengers { get; set; }
}
```

## Ellenőrzés
```js
test('A mellékelt fájl', { output: `
  Napok száma: 4
  Összes utas: 1 266
  Legforgalmasabb: 07-11 (540 utas)
` });
test('Másik fájllal', { files: { 'chairlift.csv': 'datum;utasok\n08-20;710\n08-21;95\n' }, output: `
  Napok száma: 2
  Összes utas: 805
  Legforgalmasabb: 08-20 (710 utas)
` });
test('Holtverseny', { files: { 'chairlift.csv': 'datum;utasok\n09-05;120\n09-06;300\n09-07;300\n' }, output: `
  Napok száma: 3
  Összes utas: 720
  Legforgalmasabb: 09-06 (300 utas)
` });
```

## Tipikus hibák
A fejlécet is számmá akartad alakítani, ezért leállt a program (`FormatException`). A ciklus az 1 indexről induljon.
Minta: `int\s+i\s*=\s*0\s*;\s*i\s*<\s*lines\.Length`
```csharp
List<Day> days = [];

string[] lines = File.ReadAllLines("chairlift.csv");
for (int i = 0; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    days.Add(new Day { Date = parts[0], Passengers = int.Parse(parts[1]) });
}

int total = 0;
Day busiest = days[0];
foreach (Day day in days)
{
    total += day.Passengers;
    if (day.Passengers > busiest.Passengers)
    {
        busiest = day;
    }
}
Console.WriteLine($"Napok száma: {days.Count}");
Console.WriteLine($"Összes utas: {total:N0}");
Console.WriteLine($"Legforgalmasabb: {busiest.Date} ({busiest.Passengers} utas)");

class Day
{
    public string Date { get; set; }
    public int Passengers { get; set; }
}
```

A napok számába a fejléc is beleszámított. A beolvasott objektumokat számold: `days.Count`.
```csharp
List<Day> days = [];

string[] lines = File.ReadAllLines("chairlift.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    days.Add(new Day { Date = parts[0], Passengers = int.Parse(parts[1]) });
}

int total = 0;
Day busiest = days[0];
foreach (Day day in days)
{
    total += day.Passengers;
    if (day.Passengers > busiest.Passengers)
    {
        busiest = day;
    }
}
Console.WriteLine($"Napok száma: {lines.Length}");
Console.WriteLine($"Összes utas: {total:N0}");
Console.WriteLine($"Legforgalmasabb: {busiest.Date} ({busiest.Passengers} utas)");

class Day
{
    public string Date { get; set; }
    public int Passengers { get; set; }
}
```

Holtversenynél az utolsó napot írtad ki. A `>` megtartja az elsőt, a `>=` lecseréli.
```csharp
List<Day> days = [];

string[] lines = File.ReadAllLines("chairlift.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    days.Add(new Day { Date = parts[0], Passengers = int.Parse(parts[1]) });
}

int total = 0;
Day busiest = days[0];
foreach (Day day in days)
{
    total += day.Passengers;
    if (day.Passengers >= busiest.Passengers)
    {
        busiest = day;
    }
}
Console.WriteLine($"Napok száma: {days.Count}");
Console.WriteLine($"Összes utas: {total:N0}");
Console.WriteLine($"Legforgalmasabb: {busiest.Date} ({busiest.Passengers} utas)");

class Day
{
    public string Date { get; set; }
    public int Passengers { get; set; }
}
```

Az utolsó nap kimaradt. A tömb utolsó indexe `lines.Length - 1`, ezért a feltétel `i < lines.Length`.
```csharp
List<Day> days = [];

string[] lines = File.ReadAllLines("chairlift.csv");
for (int i = 1; i < lines.Length - 1; i++)
{
    string[] parts = lines[i].Split(';');
    days.Add(new Day { Date = parts[0], Passengers = int.Parse(parts[1]) });
}

int total = 0;
Day busiest = days[0];
foreach (Day day in days)
{
    total += day.Passengers;
    if (day.Passengers > busiest.Passengers)
    {
        busiest = day;
    }
}
Console.WriteLine($"Napok száma: {days.Count}");
Console.WriteLine($"Összes utas: {total:N0}");
Console.WriteLine($"Legforgalmasabb: {busiest.Date} ({busiest.Passengers} utas)");

class Day
{
    public string Date { get; set; }
    public int Passengers { get; set; }
}
```

## Megjegyzés
A két további próba más tartalmú fájllal fut. Így derül ki, hogy a program tényleg a fájlból dolgozik, és nem a mintában látott számokat írja ki.
