---
title: Rúdugrás
chapter: 24.1
level: 3
---
Rúdugrásban az nyer, aki magasabbra ugrott. A holtverseny szabályát itt egyszerűsítve használjuk: egyforma magasságnál az áll előbb, akinek **kevesebb rontott ugrása** volt, és ha ez is egyforma, a név döntsön. A beolvasás és a kiírás kész. Tedd a `Vaulter` osztályt rendezhetővé: vállalja az `IComparable<Vaulter>` szerződést, és a `CompareTo` írja le ezt a sorrendet.

Minta (`Kende;410;2`, `Bogi;430;3`, `Vilma;430;1`, majd üres sor):

```text
1. Vilma (430 cm, rontott: 1)
2. Bogi (430 cm, rontott: 3)
3. Kende (410 cm, rontott: 2)
```

## Kiindulás
```csharp
List<Vaulter> vaulters = [];
Console.Write("Név;magasság;rontott (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    vaulters.Add(new Vaulter(parts[0], int.Parse(parts[1]), int.Parse(parts[2])));
    Console.Write("Név;magasság;rontott (Enter: vége): ");
    line = Console.ReadLine();
}

vaulters.Sort();
for (int i = 0; i < vaulters.Count; i++)
{
    Console.WriteLine($"{i + 1}. {vaulters[i]}");
}

class Vaulter
{
    public string Name { get; }
    public int Height { get; }
    public int Failures { get; }

    public Vaulter(string name, int height, int failures)
    {
        Name = name;
        Height = height;
        Failures = failures;
    }

    public override string ToString()
    {
        return $"{Name} ({Height} cm, rontott: {Failures})";
    }
}
```

## Tippek
- A szerződés az osztály fejébe kerül: `class Vaulter : IComparable<Vaulter>`, a metódus feje pedig `public int CompareTo(Vaulter other)`.
- A számok is összehasonlíthatók így: `Height.CompareTo(other.Height)` növekvő sorrendet ad. A csökkenőhöz cseréld meg a két oldalt: `other.Height.CompareTo(Height)`.
- Ha az eredmény 0, a magasság egyforma: ekkor a rontott ugrásokat hasonlítsd össze (kevesebb előbb), és ha az is 0, a neveket.

## Megoldás
```csharp
List<Vaulter> vaulters = [];
Console.Write("Név;magasság;rontott (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    vaulters.Add(new Vaulter(parts[0], int.Parse(parts[1]), int.Parse(parts[2])));
    Console.Write("Név;magasság;rontott (Enter: vége): ");
    line = Console.ReadLine();
}

vaulters.Sort();
for (int i = 0; i < vaulters.Count; i++)
{
    Console.WriteLine($"{i + 1}. {vaulters[i]}");
}

class Vaulter : IComparable<Vaulter>
{
    public string Name { get; }
    public int Height { get; }
    public int Failures { get; }

    public Vaulter(string name, int height, int failures)
    {
        Name = name;
        Height = height;
        Failures = failures;
    }

    public int CompareTo(Vaulter other)
    {
        int result = other.Height.CompareTo(Height);
        if (result == 0)
        {
            result = Failures.CompareTo(other.Failures);
        }
        if (result == 0)
        {
            result = Name.CompareTo(other.Name);
        }
        return result;
    }

    public override string ToString()
    {
        return $"{Name} ({Height} cm, rontott: {Failures})";
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['Kende;410;2', 'Bogi;430;3', 'Vilma;430;1', ''], output: `
  1. Vilma (430 cm, rontott: 1)
  2. Bogi (430 cm, rontott: 3)
  3. Kende (410 cm, rontott: 2)
` });
test('Minden egyforma, a név dönt', { inputs: ['Vilma;380;2', 'Bogi;380;2', 'Kende;395;4', ''], output: `
  1. Kende (395 cm, rontott: 4)
  2. Bogi (380 cm, rontott: 2)
  3. Vilma (380 cm, rontott: 2)
` });
test('Öt versenyző', { inputs: ['Zille;400;0', 'Bogi;405;5', 'Kende;400;1', 'Vilma;390;0', 'Botond;400;0', ''], output: `
  1. Bogi (405 cm, rontott: 5)
  2. Botond (400 cm, rontott: 0)
  3. Zille (400 cm, rontott: 0)
  4. Kende (400 cm, rontott: 1)
  5. Vilma (390 cm, rontott: 0)
` });
```

## Kikötések
- tilos: `.OrderBy(`, `.OrderByDescending(` | A sorrendet most az osztály `CompareTo` metódusa adja meg, nem LINQ.

## Tipikus hibák
A legalacsonyabbat ugró került előre. A csökkenő sorrendhez a két oldal helyet cserél: `other.Height.CompareTo(Height)`.
```csharp
List<Vaulter> vaulters = [];
Console.Write("Név;magasság;rontott (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    vaulters.Add(new Vaulter(parts[0], int.Parse(parts[1]), int.Parse(parts[2])));
    Console.Write("Név;magasság;rontott (Enter: vége): ");
    line = Console.ReadLine();
}

vaulters.Sort();
for (int i = 0; i < vaulters.Count; i++)
{
    Console.WriteLine($"{i + 1}. {vaulters[i]}");
}

class Vaulter : IComparable<Vaulter>
{
    public string Name { get; }
    public int Height { get; }
    public int Failures { get; }

    public Vaulter(string name, int height, int failures)
    {
        Name = name;
        Height = height;
        Failures = failures;
    }

    public int CompareTo(Vaulter other)
    {
        int result = Height.CompareTo(other.Height);
        if (result == 0)
        {
            result = Failures.CompareTo(other.Failures);
        }
        if (result == 0)
        {
            result = Name.CompareTo(other.Name);
        }
        return result;
    }

    public override string ToString()
    {
        return $"{Name} ({Height} cm, rontott: {Failures})";
    }
}
```

Egyforma magasságnál az áll elöl, aki többet rontott. A rontott ugrásoknál növekvő sorrend kell: `Failures.CompareTo(other.Failures)`.
```csharp
List<Vaulter> vaulters = [];
Console.Write("Név;magasság;rontott (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    vaulters.Add(new Vaulter(parts[0], int.Parse(parts[1]), int.Parse(parts[2])));
    Console.Write("Név;magasság;rontott (Enter: vége): ");
    line = Console.ReadLine();
}

vaulters.Sort();
for (int i = 0; i < vaulters.Count; i++)
{
    Console.WriteLine($"{i + 1}. {vaulters[i]}");
}

class Vaulter : IComparable<Vaulter>
{
    public string Name { get; }
    public int Height { get; }
    public int Failures { get; }

    public Vaulter(string name, int height, int failures)
    {
        Name = name;
        Height = height;
        Failures = failures;
    }

    public int CompareTo(Vaulter other)
    {
        int result = other.Height.CompareTo(Height);
        if (result == 0)
        {
            result = other.Failures.CompareTo(Failures);
        }
        if (result == 0)
        {
            result = Name.CompareTo(other.Name);
        }
        return result;
    }

    public override string ToString()
    {
        return $"{Name} ({Height} cm, rontott: {Failures})";
    }
}
```

Egyforma magasságnál rögtön a név döntött, a rontott ugrások kimaradtak. A név csak akkor számít, ha a magasság és a rontott ugrások száma is egyforma.
```csharp
List<Vaulter> vaulters = [];
Console.Write("Név;magasság;rontott (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    vaulters.Add(new Vaulter(parts[0], int.Parse(parts[1]), int.Parse(parts[2])));
    Console.Write("Név;magasság;rontott (Enter: vége): ");
    line = Console.ReadLine();
}

vaulters.Sort();
for (int i = 0; i < vaulters.Count; i++)
{
    Console.WriteLine($"{i + 1}. {vaulters[i]}");
}

class Vaulter : IComparable<Vaulter>
{
    public string Name { get; }
    public int Height { get; }
    public int Failures { get; }

    public Vaulter(string name, int height, int failures)
    {
        Name = name;
        Height = height;
        Failures = failures;
    }

    public int CompareTo(Vaulter other)
    {
        int result = other.Height.CompareTo(Height);
        if (result == 0)
        {
            result = Name.CompareTo(other.Name);
        }
        return result;
    }

    public override string ToString()
    {
        return $"{Name} ({Height} cm, rontott: {Failures})";
    }
}
```

A `Sort()` leállt (`InvalidOperationException`), mert nem tudja, hogyan hasonlítsa össze az elemeket. Van ugyan `CompareTo` metódus, de az osztály fejében is vállalni kell a szerződést: `class Vaulter : IComparable<Vaulter>`.
Minta: `class Vaulter\s*\{[\s\S]*CompareTo\(`
```csharp
List<Vaulter> vaulters = [];
Console.Write("Név;magasság;rontott (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    vaulters.Add(new Vaulter(parts[0], int.Parse(parts[1]), int.Parse(parts[2])));
    Console.Write("Név;magasság;rontott (Enter: vége): ");
    line = Console.ReadLine();
}

vaulters.Sort();
for (int i = 0; i < vaulters.Count; i++)
{
    Console.WriteLine($"{i + 1}. {vaulters[i]}");
}

class Vaulter
{
    public string Name { get; }
    public int Height { get; }
    public int Failures { get; }

    public Vaulter(string name, int height, int failures)
    {
        Name = name;
        Height = height;
        Failures = failures;
    }

    public int CompareTo(Vaulter other)
    {
        int result = other.Height.CompareTo(Height);
        if (result == 0)
        {
            result = Failures.CompareTo(other.Failures);
        }
        if (result == 0)
        {
            result = Name.CompareTo(other.Name);
        }
        return result;
    }

    public override string ToString()
    {
        return $"{Name} ({Height} cm, rontott: {Failures})";
    }
}
```

## Megjegyzés
A `CompareTo` nemcsak a `Sort()` metódusnak jó: a `vaulters.Min()` ettől kezdve a győztest adja, mert a sorrendben ő áll legelöl.
