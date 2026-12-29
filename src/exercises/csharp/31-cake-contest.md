---
title: Tortaverseny
chapter: 14.5
level: 3
---
Egy tortaverseny eredményei a `cakes.csv` fájlban vannak: torta, kategória, pontszám. A beolvasás kész. Kérj be egy **kategóriát**, és írd ki LINQ-kel a legjobb **három** tortáját sorszámozva, pontszám szerint csökkenő sorrendben. Egyenlő pontszámnál a név szerinti sorrend döntsön. Ha háromnál kevesebb torta van, írd ki mindet.

Minta (`csokis`):

```text
1. Lávafolyás: 47 pont
2. Bársonykocka: 44 pont
3. Éjfél: 44 pont
```

Ha nincs ilyen kategória, ez legyen a kimenet: `Nincs ilyen kategória.` A kérdés szövege szabadon választható.

## Fájl: cakes.csv
```text
torta;kategoria;pont
Éjfél;csokis;44
Meggyes álom;gyümölcsös;49
Mokkafelhő;csokis;39
Bársonykocka;csokis;44
Szilvakert;gyümölcsös;38
Lávafolyás;csokis;47
```

## Kiindulás
```csharp
List<Cake> cakes = [];
string[] lines = File.ReadAllLines("cakes.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    cakes.Add(new Cake { Name = parts[0], Category = parts[1], Points = int.Parse(parts[2]) });
}

Console.Write("Kategória: ");
string category = Console.ReadLine();

class Cake
{
    public string Name { get; set; }
    public string Category { get; set; }
    public int Points { get; set; }
}
```

## Tippek
- Négy lépés egymás után: szűrés, rendezés, másodlagos rendezés, az első három. A sorrendjük számít.
- A csökkenő sorrendet az `OrderByDescending` adja, utána a `ThenBy` már növekvő név szerint rendez.
- A `Take(3)` akkor sem hibázik, ha csak két elem van. A sorszámhoz `for` ciklus kell: `$"{i + 1}. …"`.

## Megoldás
```csharp
List<Cake> cakes = [];
string[] lines = File.ReadAllLines("cakes.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    cakes.Add(new Cake { Name = parts[0], Category = parts[1], Points = int.Parse(parts[2]) });
}

Console.Write("Kategória: ");
string category = Console.ReadLine();

List<Cake> top = cakes
    .Where(c => c.Category == category)
    .OrderByDescending(c => c.Points)
    .ThenBy(c => c.Name)
    .Take(3)
    .ToList();

if (top.Count == 0)
{
    Console.WriteLine("Nincs ilyen kategória.");
}
for (int i = 0; i < top.Count; i++)
{
    Console.WriteLine($"{i + 1}. {top[i].Name}: {top[i].Points} pont");
}

class Cake
{
    public string Name { get; set; }
    public string Category { get; set; }
    public int Points { get; set; }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['csokis'], output: `
  1. Lávafolyás: 47 pont
  2. Bársonykocka: 44 pont
  3. Éjfél: 44 pont
` });
test('Csak két torta', { inputs: ['gyümölcsös'], output: `
  1. Meggyes álom: 49 pont
  2. Szilvakert: 38 pont
` });
test('Nincs ilyen', { inputs: ['sós'], output: 'Nincs ilyen kategória.' });
```

## Tipikus hibák
Előbb vágtad le az első hármat, és csak utána rendezted. Így nem a három legjobb maradt, hanem a kategória első három tortája a fájl sorrendjében. A `Take` a rendezés után jön.
```csharp
List<Cake> cakes = [];
string[] lines = File.ReadAllLines("cakes.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    cakes.Add(new Cake { Name = parts[0], Category = parts[1], Points = int.Parse(parts[2]) });
}

Console.Write("Kategória: ");
string category = Console.ReadLine();

List<Cake> top = cakes
    .Where(c => c.Category == category)
    .Take(3)
    .OrderByDescending(c => c.Points)
    .ThenBy(c => c.Name)
    .ToList();

if (top.Count == 0)
{
    Console.WriteLine("Nincs ilyen kategória.");
}
for (int i = 0; i < top.Count; i++)
{
    Console.WriteLine($"{i + 1}. {top[i].Name}: {top[i].Points} pont");
}

class Cake
{
    public string Name { get; set; }
    public string Category { get; set; }
    public int Points { get; set; }
}
```

Előbb választottad ki a három legjobbat az összes tortából, és csak utána szűrtél. A kategória szűrése legyen az első lépés.
```csharp
List<Cake> cakes = [];
string[] lines = File.ReadAllLines("cakes.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    cakes.Add(new Cake { Name = parts[0], Category = parts[1], Points = int.Parse(parts[2]) });
}

Console.Write("Kategória: ");
string category = Console.ReadLine();

List<Cake> top = cakes
    .OrderByDescending(c => c.Points)
    .ThenBy(c => c.Name)
    .Take(3)
    .Where(c => c.Category == category)
    .ToList();

if (top.Count == 0)
{
    Console.WriteLine("Nincs ilyen kategória.");
}
for (int i = 0; i < top.Count; i++)
{
    Console.WriteLine($"{i + 1}. {top[i].Name}: {top[i].Points} pont");
}

class Cake
{
    public string Name { get; set; }
    public string Category { get; set; }
    public int Points { get; set; }
}
```

A legrosszabb három jött ki. Az `OrderBy` növekvő sorrendet ad, neked `OrderByDescending` kell.
```csharp
List<Cake> cakes = [];
string[] lines = File.ReadAllLines("cakes.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    cakes.Add(new Cake { Name = parts[0], Category = parts[1], Points = int.Parse(parts[2]) });
}

Console.Write("Kategória: ");
string category = Console.ReadLine();

List<Cake> top = cakes
    .Where(c => c.Category == category)
    .OrderBy(c => c.Points)
    .ThenBy(c => c.Name)
    .Take(3)
    .ToList();

if (top.Count == 0)
{
    Console.WriteLine("Nincs ilyen kategória.");
}
for (int i = 0; i < top.Count; i++)
{
    Console.WriteLine($"{i + 1}. {top[i].Name}: {top[i].Points} pont");
}

class Cake
{
    public string Name { get; set; }
    public string Category { get; set; }
    public int Points { get; set; }
}
```

Az egyforma pontszámúak nem név szerint álltak. A másodlagos szempont: `ThenBy(c => c.Name)`.
```csharp
List<Cake> cakes = [];
string[] lines = File.ReadAllLines("cakes.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    cakes.Add(new Cake { Name = parts[0], Category = parts[1], Points = int.Parse(parts[2]) });
}

Console.Write("Kategória: ");
string category = Console.ReadLine();

List<Cake> top = cakes
    .Where(c => c.Category == category)
    .OrderByDescending(c => c.Points)
    .Take(3)
    .ToList();

if (top.Count == 0)
{
    Console.WriteLine("Nincs ilyen kategória.");
}
for (int i = 0; i < top.Count; i++)
{
    Console.WriteLine($"{i + 1}. {top[i].Name}: {top[i].Points} pont");
}

class Cake
{
    public string Name { get; set; }
    public string Category { get; set; }
    public int Points { get; set; }
}
```

## Megjegyzés
A `Take` pontosan hármat ad vissza, akkor is, ha a negyediknek ugyanannyi pontja van, mint a harmadiknak. Egy igazi versenyen erről előre meg kell egyezni.
