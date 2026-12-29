---
title: Öltözőszekrények
chapter: 13.4
level: 2
---
Az uszoda szekrényeinek listája a `lockers.csv` fájlban van: szám, méret, szabad-e. A beolvasás kész. Kérd be egy szekrény **számát**, keresd meg LINQ-kel, és írd ki az adatait. A második sorban mindig az áll, van-e még szabad nagy szekrény.

Minta (12):

```text
A 12. szekrény kicsi és foglalt.
Szabad nagy szekrény: van
```

Ha nincs ilyen számú szekrény (például a 99-es), az első sor ez: `Nincs 99. szekrény.` A kérdés szövege szabadon választható.

## Fájl: lockers.csv
```text
szam;meret;szabad
11;kicsi;igen
12;kicsi;nem
13;nagy;nem
14;nagy;igen
```

## Kiindulás
```csharp
List<Locker> lockers = [];
string[] lines = File.ReadAllLines("lockers.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    lockers.Add(new Locker { Number = int.Parse(parts[0]), Size = parts[1], IsFree = parts[2] == "igen" });
}

Console.Write("Melyik szekrény? ");
int number = int.Parse(Console.ReadLine());

class Locker
{
    public int Number { get; set; }
    public string Size { get; set; }
    public bool IsFree { get; set; }
}
```

## Tippek
- Nem biztos, hogy lesz találat, ezért `FirstOrDefault` kell: ha nincs ilyen elem, `null` az eredménye.
- A `null` eredményt még a használata előtt vizsgáld meg: `if (found is null)`.
- A második sorhoz eldöntés kell, vagyis `Any`. A feltételben két dolog szerepel: a méret `"nagy"`, **és** a szekrény szabad.

## Megoldás
```csharp
List<Locker> lockers = [];
string[] lines = File.ReadAllLines("lockers.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    lockers.Add(new Locker { Number = int.Parse(parts[0]), Size = parts[1], IsFree = parts[2] == "igen" });
}

Console.Write("Melyik szekrény? ");
int number = int.Parse(Console.ReadLine());

Locker found = lockers.FirstOrDefault(l => l.Number == number);
if (found is null)
{
    Console.WriteLine($"Nincs {number}. szekrény.");
}
else
{
    Console.WriteLine($"A {number}. szekrény {found.Size} és {(found.IsFree ? "szabad" : "foglalt")}.");
}

bool hasLarge = lockers.Any(l => l.Size == "nagy" && l.IsFree);
Console.WriteLine($"Szabad nagy szekrény: {(hasLarge ? "van" : "nincs")}");

class Locker
{
    public int Number { get; set; }
    public string Size { get; set; }
    public bool IsFree { get; set; }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [12], output: `
  A 12. szekrény kicsi és foglalt.
  Szabad nagy szekrény: van
` });
test('Nincs ilyen szám', { inputs: [99], output: `
  Nincs 99. szekrény.
  Szabad nagy szekrény: van
` });
test('Minden nagy szekrény foglalt', { inputs: [3], files: { 'lockers.csv': 'szam;meret;szabad\n2;nagy;nem\n3;kicsi;igen\n4;nagy;nem\n' }, output: `
  A 3. szekrény kicsi és szabad.
  Szabad nagy szekrény: nincs
` });
```

## Tipikus hibák
Nem létező számnál leállt a program. A `First` kivételt dob, ha nincs találat; a `FirstOrDefault` ilyenkor `null` értéket ad.
Minta: `\.(First|Single)\(`
```csharp
List<Locker> lockers = [];
string[] lines = File.ReadAllLines("lockers.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    lockers.Add(new Locker { Number = int.Parse(parts[0]), Size = parts[1], IsFree = parts[2] == "igen" });
}

Console.Write("Melyik szekrény? ");
int number = int.Parse(Console.ReadLine());

Locker found = lockers.First(l => l.Number == number);
if (found is null)
{
    Console.WriteLine($"Nincs {number}. szekrény.");
}
else
{
    Console.WriteLine($"A {number}. szekrény {found.Size} és {(found.IsFree ? "szabad" : "foglalt")}.");
}

bool hasLarge = lockers.Any(l => l.Size == "nagy" && l.IsFree);
Console.WriteLine($"Szabad nagy szekrény: {(hasLarge ? "van" : "nincs")}");

class Locker
{
    public int Number { get; set; }
    public string Size { get; set; }
    public bool IsFree { get; set; }
}
```

Nem létező számnál leállt a program (`NullReferenceException`): a `null` eredménynek nincs `Size` adata. Előbb vizsgáld meg: `if (found is null)`.
Minta: `^(?=[\s\S]*FirstOrDefault)(?![\s\S]*(null|\?\.))`
```csharp
List<Locker> lockers = [];
string[] lines = File.ReadAllLines("lockers.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    lockers.Add(new Locker { Number = int.Parse(parts[0]), Size = parts[1], IsFree = parts[2] == "igen" });
}

Console.Write("Melyik szekrény? ");
int number = int.Parse(Console.ReadLine());

Locker found = lockers.FirstOrDefault(l => l.Number == number);
Console.WriteLine($"A {number}. szekrény {found.Size} és {(found.IsFree ? "szabad" : "foglalt")}.");

bool hasLarge = lockers.Any(l => l.Size == "nagy" && l.IsFree);
Console.WriteLine($"Szabad nagy szekrény: {(hasLarge ? "van" : "nincs")}");

class Locker
{
    public int Number { get; set; }
    public string Size { get; set; }
    public bool IsFree { get; set; }
}
```

Azt vizsgáltad, hogy **mind** nagy és szabad-e. A „van-e legalább egy” kérdésre az `Any` válaszol, nem az `All`.
```csharp
List<Locker> lockers = [];
string[] lines = File.ReadAllLines("lockers.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    lockers.Add(new Locker { Number = int.Parse(parts[0]), Size = parts[1], IsFree = parts[2] == "igen" });
}

Console.Write("Melyik szekrény? ");
int number = int.Parse(Console.ReadLine());

Locker found = lockers.FirstOrDefault(l => l.Number == number);
if (found is null)
{
    Console.WriteLine($"Nincs {number}. szekrény.");
}
else
{
    Console.WriteLine($"A {number}. szekrény {found.Size} és {(found.IsFree ? "szabad" : "foglalt")}.");
}

bool hasLarge = lockers.All(l => l.Size == "nagy" && l.IsFree);
Console.WriteLine($"Szabad nagy szekrény: {(hasLarge ? "van" : "nincs")}");

class Locker
{
    public int Number { get; set; }
    public string Size { get; set; }
    public bool IsFree { get; set; }
}
```

A nagy szekrényeket kerested, de azt nem nézted, szabadok-e. A két feltételt `&&` kapcsolja össze.
```csharp
List<Locker> lockers = [];
string[] lines = File.ReadAllLines("lockers.csv");
for (int i = 1; i < lines.Length; i++)
{
    string[] parts = lines[i].Split(';');
    lockers.Add(new Locker { Number = int.Parse(parts[0]), Size = parts[1], IsFree = parts[2] == "igen" });
}

Console.Write("Melyik szekrény? ");
int number = int.Parse(Console.ReadLine());

Locker found = lockers.FirstOrDefault(l => l.Number == number);
if (found is null)
{
    Console.WriteLine($"Nincs {number}. szekrény.");
}
else
{
    Console.WriteLine($"A {number}. szekrény {found.Size} és {(found.IsFree ? "szabad" : "foglalt")}.");
}

bool hasLarge = lockers.Any(l => l.Size == "nagy");
Console.WriteLine($"Szabad nagy szekrény: {(hasLarge ? "van" : "nincs")}");

class Locker
{
    public int Number { get; set; }
    public string Size { get; set; }
    public bool IsFree { get; set; }
}
```

## Megjegyzés
Ha egyetlen elemet keresel, és biztosan van, a `First` is jó: ott a kivétel hasznos, mert hibát jelez. Ha a keresett értéket a felhasználó írja be, mindig `FirstOrDefault` kell.
