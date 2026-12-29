---
title: Hátizsák
chapter: 19.2
level: 3
---
Egy hátizsákba csak korlátozott tömeg fér. Írd meg a `Backpack` osztályt:

- A konstruktor a legnagyobb tömeget kapja meg grammban.
- Az `Add(string item, int grams)` csak akkor teszi be a tárgyat, ha vele együtt sem lépi túl a korlátot, és azt adja vissza, sikerült-e.
- A `Weight` a hátizsák mostani tömege, kívülről csak olvasható.
- Az `Items` a tárgyak nevének **másolatát** adja vissza. A főprogram ezt ki is próbálja: a másolatba beletesz egy téglát, a hátizsákban ennek nem szabad megjelennie.

Minta (1000, majd `könyv;400`, `laptop;900`, `alma;200`, üres sor):

```text
Betéve: könyv
Nem fér bele: laptop
Betéve: alma
Tartalom: könyv, alma (600 g)
```

A főprogram kész, azon ne változtass.

## Kiindulás
```csharp
Console.Write("Legfeljebb hány gramm? ");
Backpack backpack = new(int.Parse(Console.ReadLine()));

Console.Write("Tárgy;gramm (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    bool added = backpack.Add(parts[0], int.Parse(parts[1]));
    Console.WriteLine(added ? $"Betéve: {parts[0]}" : $"Nem fér bele: {parts[0]}");
    Console.Write("Tárgy;gramm (Enter: vége): ");
    line = Console.ReadLine();
}

List<string> copy = backpack.Items;
copy.Add("tégla");
Console.WriteLine($"Tartalom: {string.Join(", ", backpack.Items)} ({backpack.Weight} g)");

class Backpack
{
    // Ide jönnek az adatok, a konstruktor és az Add metódus.
}
```

## Tippek
- A tárgyak listája a hátizsák magánügye: `private readonly List<string> items = [];`. Kifelé az `Items` tulajdonság másolatot ad: `public List<string> Items => items.ToList();`.
- A `Weight` nulláról indul, és csak az `Add` növeli: `public int Weight { get; private set; }`.
- Az `Add` előbb dönt, utána cselekszik: `bool fits = Weight + grams <= Limit;`. Ha belefér, a lista és a tömeg is változik.

## Megoldás
```csharp
Console.Write("Legfeljebb hány gramm? ");
Backpack backpack = new(int.Parse(Console.ReadLine()));

Console.Write("Tárgy;gramm (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    bool added = backpack.Add(parts[0], int.Parse(parts[1]));
    Console.WriteLine(added ? $"Betéve: {parts[0]}" : $"Nem fér bele: {parts[0]}");
    Console.Write("Tárgy;gramm (Enter: vége): ");
    line = Console.ReadLine();
}

List<string> copy = backpack.Items;
copy.Add("tégla");
Console.WriteLine($"Tartalom: {string.Join(", ", backpack.Items)} ({backpack.Weight} g)");

class Backpack
{
    private readonly List<string> items = [];

    public int Limit { get; }
    public int Weight { get; private set; }
    public List<string> Items => items.ToList();

    public Backpack(int limit)
    {
        Limit = limit;
    }

    public bool Add(string item, int grams)
    {
        bool fits = Weight + grams <= Limit;
        if (fits)
        {
            items.Add(item);
            Weight += grams;
        }
        return fits;
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [1000, 'könyv;400', 'laptop;900', 'alma;200', ''], output: `
  Betéve: könyv
  Nem fér bele: laptop
  Betéve: alma
  Tartalom: könyv, alma (600 g)
` });
test('Pontosan megtelik', { inputs: [500, 'pulóver;300', 'kulacs;200', 'toll;10', ''], output: `
  Betéve: pulóver
  Betéve: kulacs
  Nem fér bele: toll
  Tartalom: pulóver, kulacs (500 g)
` });
test('Egyenként beférne, együtt nem', { inputs: [700, 'sátor;600', 'bögre;600', ''], output: `
  Betéve: sátor
  Nem fér bele: bögre
  Tartalom: sátor (600 g)
` });
```

## Tipikus hibák
A tégla bekerült a hátizsákba. Az `Items` magát a belső listát adta ki, így kívülről bárki módosíthatja. Másolatot adj vissza: `items.ToList()`.
```csharp
Console.Write("Legfeljebb hány gramm? ");
Backpack backpack = new(int.Parse(Console.ReadLine()));

Console.Write("Tárgy;gramm (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    bool added = backpack.Add(parts[0], int.Parse(parts[1]));
    Console.WriteLine(added ? $"Betéve: {parts[0]}" : $"Nem fér bele: {parts[0]}");
    Console.Write("Tárgy;gramm (Enter: vége): ");
    line = Console.ReadLine();
}

List<string> copy = backpack.Items;
copy.Add("tégla");
Console.WriteLine($"Tartalom: {string.Join(", ", backpack.Items)} ({backpack.Weight} g)");

class Backpack
{
    private readonly List<string> items = [];

    public int Limit { get; }
    public int Weight { get; private set; }
    public List<string> Items => items;

    public Backpack(int limit)
    {
        Limit = limit;
    }

    public bool Add(string item, int grams)
    {
        bool fits = Weight + grams <= Limit;
        if (fits)
        {
            items.Add(item);
            Weight += grams;
        }
        return fits;
    }
}
```

A korlátot csak az új tárgy tömegével hasonlítottad össze. Az számít, hogy a már bent lévőkkel **együtt** mennyi lenne: `Weight + grams <= Limit`.
```csharp
Console.Write("Legfeljebb hány gramm? ");
Backpack backpack = new(int.Parse(Console.ReadLine()));

Console.Write("Tárgy;gramm (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    bool added = backpack.Add(parts[0], int.Parse(parts[1]));
    Console.WriteLine(added ? $"Betéve: {parts[0]}" : $"Nem fér bele: {parts[0]}");
    Console.Write("Tárgy;gramm (Enter: vége): ");
    line = Console.ReadLine();
}

List<string> copy = backpack.Items;
copy.Add("tégla");
Console.WriteLine($"Tartalom: {string.Join(", ", backpack.Items)} ({backpack.Weight} g)");

class Backpack
{
    private readonly List<string> items = [];

    public int Limit { get; }
    public int Weight { get; private set; }
    public List<string> Items => items.ToList();

    public Backpack(int limit)
    {
        Limit = limit;
    }

    public bool Add(string item, int grams)
    {
        bool fits = grams <= Limit;
        if (fits)
        {
            items.Add(item);
            Weight += grams;
        }
        return fits;
    }
}
```

A hátizsák tömege 0 maradt. A tárgy betételekor a `Weight` értékét is növelni kell.
```csharp
Console.Write("Legfeljebb hány gramm? ");
Backpack backpack = new(int.Parse(Console.ReadLine()));

Console.Write("Tárgy;gramm (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    bool added = backpack.Add(parts[0], int.Parse(parts[1]));
    Console.WriteLine(added ? $"Betéve: {parts[0]}" : $"Nem fér bele: {parts[0]}");
    Console.Write("Tárgy;gramm (Enter: vége): ");
    line = Console.ReadLine();
}

List<string> copy = backpack.Items;
copy.Add("tégla");
Console.WriteLine($"Tartalom: {string.Join(", ", backpack.Items)} ({backpack.Weight} g)");

class Backpack
{
    private readonly List<string> items = [];

    public int Limit { get; }
    public int Weight { get; private set; }
    public List<string> Items => items.ToList();

    public Backpack(int limit)
    {
        Limit = limit;
    }

    public bool Add(string item, int grams)
    {
        bool fits = Weight + grams <= Limit;
        if (fits)
        {
            items.Add(item);
        }
        return fits;
    }
}
```

A hátizsák nem telhetett meg egészen. Pontosan a korlátig még belefér: `<=`.
```csharp
Console.Write("Legfeljebb hány gramm? ");
Backpack backpack = new(int.Parse(Console.ReadLine()));

Console.Write("Tárgy;gramm (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    bool added = backpack.Add(parts[0], int.Parse(parts[1]));
    Console.WriteLine(added ? $"Betéve: {parts[0]}" : $"Nem fér bele: {parts[0]}");
    Console.Write("Tárgy;gramm (Enter: vége): ");
    line = Console.ReadLine();
}

List<string> copy = backpack.Items;
copy.Add("tégla");
Console.WriteLine($"Tartalom: {string.Join(", ", backpack.Items)} ({backpack.Weight} g)");

class Backpack
{
    private readonly List<string> items = [];

    public int Limit { get; }
    public int Weight { get; private set; }
    public List<string> Items => items.ToList();

    public Backpack(int limit)
    {
        Limit = limit;
    }

    public bool Add(string item, int grams)
    {
        bool fits = Weight + grams < Limit;
        if (fits)
        {
            items.Add(item);
            Weight += grams;
        }
        return fits;
    }
}
```

## Megjegyzés
A `readonly` csak annyit ígér, hogy az `items` mindig ugyanarra a listára mutat. A lista tartalma ettől még változhat, ezért kell a másolat.
