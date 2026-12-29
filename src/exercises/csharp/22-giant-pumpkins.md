---
title: Óriástök-verseny
chapter: 8.5
level: 2
---
Az őszi vásáron a legnehezebb tök nyer. A versenyzők adatai így érkeznek: `Bogi;214,5` (név és tömeg kilogrammban), üres sorig. Írd meg a `Pumpkin` osztályt két tulajdonsággal (`Grower`, `Weight`), konstruktorral és `ToString` metódussal, majd írd ki a tökök számát és össztömegét, a győztest, és azt, hányan érték el a 200 kilót. A tömegeket mindig egy tizedesjegyre írd ki. Holtversenynél az előbb érkező nyer.

Minta (`Bogi;214,5`, `Kende;98`, `Vilma;200`, majd üres sor):

```text
3 tök, összesen 512,5 kg
Győztes: Bogi (214,5 kg)
Legalább 200 kilós: 2
```

A főprogram beolvasó része kész. Legalább egy tök mindig van.

## Kiindulás
```csharp
List<Pumpkin> pumpkins = [];
Console.Write("Név;tömeg (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    pumpkins.Add(new Pumpkin(parts[0], double.Parse(parts[1])));
    Console.Write("Név;tömeg (Enter: vége): ");
    line = Console.ReadLine();
}

// Ide jön a számolás és a kiírás.

class Pumpkin
{
    // Ide jönnek a tulajdonságok, a konstruktor és a ToString.
}
```

## Tippek
- A szöveges alak: `public override string ToString()`, és a formája `Bogi (214,5 kg)`. Az egy tizedesjegyet az `:F1` adja.
- Az összegzés, a megszámlálás és a győztes keresése egyetlen `foreach` ciklusban elfér.
- A győztes maga is egy objektum: `Pumpkin winner = pumpkins[0];`. A kiírásnál elég a `{winner}`, mert a kiírás a `ToString` metódust hívja.

## Megoldás
```csharp
List<Pumpkin> pumpkins = [];
Console.Write("Név;tömeg (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    pumpkins.Add(new Pumpkin(parts[0], double.Parse(parts[1])));
    Console.Write("Név;tömeg (Enter: vége): ");
    line = Console.ReadLine();
}

const int GiantLimit = 200;

double total = 0;
int giants = 0;
Pumpkin winner = pumpkins[0];
foreach (Pumpkin pumpkin in pumpkins)
{
    total += pumpkin.Weight;
    if (pumpkin.Weight >= GiantLimit)
    {
        giants++;
    }
    if (pumpkin.Weight > winner.Weight)
    {
        winner = pumpkin;
    }
}
Console.WriteLine($"{pumpkins.Count} tök, összesen {total:F1} kg");
Console.WriteLine($"Győztes: {winner}");
Console.WriteLine($"Legalább {GiantLimit} kilós: {giants}");

class Pumpkin
{
    public string Grower { get; }
    public double Weight { get; }

    public Pumpkin(string grower, double weight)
    {
        Grower = grower;
        Weight = weight;
    }

    public override string ToString()
    {
        return $"{Grower} ({Weight:F1} kg)";
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['Bogi;214,5', 'Kende;98', 'Vilma;200', ''], output: `
  3 tök, összesen 512,5 kg
  Győztes: Bogi (214,5 kg)
  Legalább 200 kilós: 2
` });
test('Az utolsó nyer', { inputs: ['Kende;98', 'Vilma;120,3', ''], output: `
  2 tök, összesen 218,3 kg
  Győztes: Vilma (120,3 kg)
  Legalább 200 kilós: 0
` });
test('Holtverseny', { inputs: ['Kende;98', 'Vilma;310', 'Bogi;310', ''], output: `
  3 tök, összesen 718,0 kg
  Győztes: Vilma (310,0 kg)
  Legalább 200 kilós: 2
` });
```

## Tipikus hibák
A győztes helyén az osztály neve jelent meg. A `ToString` metódust felül kell írni az osztályban: `public override string ToString()`.
```csharp
List<Pumpkin> pumpkins = [];
Console.Write("Név;tömeg (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    pumpkins.Add(new Pumpkin(parts[0], double.Parse(parts[1])));
    Console.Write("Név;tömeg (Enter: vége): ");
    line = Console.ReadLine();
}

const int GiantLimit = 200;

double total = 0;
int giants = 0;
Pumpkin winner = pumpkins[0];
foreach (Pumpkin pumpkin in pumpkins)
{
    total += pumpkin.Weight;
    if (pumpkin.Weight >= GiantLimit)
    {
        giants++;
    }
    if (pumpkin.Weight > winner.Weight)
    {
        winner = pumpkin;
    }
}
Console.WriteLine($"{pumpkins.Count} tök, összesen {total:F1} kg");
Console.WriteLine($"Győztes: {winner}");
Console.WriteLine($"Legalább {GiantLimit} kilós: {giants}");

class Pumpkin
{
    public string Grower { get; }
    public double Weight { get; }

    public Pumpkin(string grower, double weight)
    {
        Grower = grower;
        Weight = weight;
    }
}
```

A pontosan 200 kilós tök kimaradt a számolásból. A „legalább” jele a `>=`.
```csharp
List<Pumpkin> pumpkins = [];
Console.Write("Név;tömeg (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    pumpkins.Add(new Pumpkin(parts[0], double.Parse(parts[1])));
    Console.Write("Név;tömeg (Enter: vége): ");
    line = Console.ReadLine();
}

const int GiantLimit = 200;

double total = 0;
int giants = 0;
Pumpkin winner = pumpkins[0];
foreach (Pumpkin pumpkin in pumpkins)
{
    total += pumpkin.Weight;
    if (pumpkin.Weight > GiantLimit)
    {
        giants++;
    }
    if (pumpkin.Weight > winner.Weight)
    {
        winner = pumpkin;
    }
}
Console.WriteLine($"{pumpkins.Count} tök, összesen {total:F1} kg");
Console.WriteLine($"Győztes: {winner}");
Console.WriteLine($"Legalább {GiantLimit} kilós: {giants}");

class Pumpkin
{
    public string Grower { get; }
    public double Weight { get; }

    public Pumpkin(string grower, double weight)
    {
        Grower = grower;
        Weight = weight;
    }

    public override string ToString()
    {
        return $"{Grower} ({Weight:F1} kg)";
    }
}
```

Holtversenynél a később érkező nyert. A `>` megtartja az elsőt, a `>=` lecseréli.
```csharp
List<Pumpkin> pumpkins = [];
Console.Write("Név;tömeg (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    pumpkins.Add(new Pumpkin(parts[0], double.Parse(parts[1])));
    Console.Write("Név;tömeg (Enter: vége): ");
    line = Console.ReadLine();
}

const int GiantLimit = 200;

double total = 0;
int giants = 0;
Pumpkin winner = pumpkins[0];
foreach (Pumpkin pumpkin in pumpkins)
{
    total += pumpkin.Weight;
    if (pumpkin.Weight >= GiantLimit)
    {
        giants++;
    }
    if (pumpkin.Weight >= winner.Weight)
    {
        winner = pumpkin;
    }
}
Console.WriteLine($"{pumpkins.Count} tök, összesen {total:F1} kg");
Console.WriteLine($"Győztes: {winner}");
Console.WriteLine($"Legalább {GiantLimit} kilós: {giants}");

class Pumpkin
{
    public string Grower { get; }
    public double Weight { get; }

    public Pumpkin(string grower, double weight)
    {
        Grower = grower;
        Weight = weight;
    }

    public override string ToString()
    {
        return $"{Grower} ({Weight:F1} kg)";
    }
}
```

Az értékadás iránya felcserélődött: a listaváltozót írtad át, a győztes az első maradt. Helyesen: `winner = pumpkin;`.
```csharp
List<Pumpkin> pumpkins = [];
Console.Write("Név;tömeg (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    pumpkins.Add(new Pumpkin(parts[0], double.Parse(parts[1])));
    Console.Write("Név;tömeg (Enter: vége): ");
    line = Console.ReadLine();
}

const int GiantLimit = 200;

double total = 0;
int giants = 0;
Pumpkin winner = pumpkins[0];
for (int i = 0; i < pumpkins.Count; i++)
{
    Pumpkin pumpkin = pumpkins[i];
    total += pumpkin.Weight;
    if (pumpkin.Weight >= GiantLimit)
    {
        giants++;
    }
    if (pumpkin.Weight > winner.Weight)
    {
        pumpkin = winner;
    }
}
Console.WriteLine($"{pumpkins.Count} tök, összesen {total:F1} kg");
Console.WriteLine($"Győztes: {winner}");
Console.WriteLine($"Legalább {GiantLimit} kilós: {giants}");

class Pumpkin
{
    public string Grower { get; }
    public double Weight { get; }

    public Pumpkin(string grower, double weight)
    {
        Grower = grower;
        Weight = weight;
    }

    public override string ToString()
    {
        return $"{Grower} ({Weight:F1} kg)";
    }
}
```

## Megjegyzés
A `winner` változó nem másolat: ugyanarra az objektumra mutat, amelyik a listában van. Ezért nem kellett külön eltenned a nevet és a tömeget.
