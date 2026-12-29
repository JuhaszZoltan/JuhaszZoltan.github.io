---
title: Torpedó
chapter: 11.3
level: 2
---
A torpedójátékban minden mezőt a sora és az oszlopa azonosít. Az ellenfél hajójának mezői a kiinduló kódban vannak. Kérj be **lövéseket** üres sorig (`2 4`: sor és oszlop, szóközzel), és mindegyikre írd ki, mi történt: `Talált!`, `Mellé.`, vagy ha oda már lőttél, `Ide már lőttél.` A végén írd ki, a hajó hány mezőjét találtad el.

A mező legyen **rekord**, `Cell` néven. Amíg nincs meg, a program nem fordul le.

Minta (`1 1`, `2 4`, `2 4`, `2 3`, majd üres sor):

```text
Mellé.
Talált!
Ide már lőttél.
Talált!
Találatok: 2 / 3
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
List<Cell> ship = [new Cell(2, 3), new Cell(2, 4), new Cell(2, 5)];

// Ide jön a játék, a program végére pedig a rekord.
```

## Tippek
- A rekord egyetlen sor a program végén: `record Cell(int Row, int Column);`.
- Két lista kell: a hajó mezői és az eddigi lövések. Mindkettőben a `Contains` keres.
- Először azt nézd meg, lőttél-e már oda, és csak utána, hogy talált-e. Minden lövés kerüljön a lövések listájába, a mellé ment is.

## Megoldás
```csharp
List<Cell> ship = [new Cell(2, 3), new Cell(2, 4), new Cell(2, 5)];
List<Cell> shots = [];
int hits = 0;

Console.Write("Lövés (sor oszlop, Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(' ');
    Cell target = new(int.Parse(parts[0]), int.Parse(parts[1]));
    if (shots.Contains(target))
    {
        Console.WriteLine("Ide már lőttél.");
    }
    else if (ship.Contains(target))
    {
        Console.WriteLine("Talált!");
        hits++;
    }
    else
    {
        Console.WriteLine("Mellé.");
    }
    shots.Add(target);

    Console.Write("Lövés (sor oszlop, Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Találatok: {hits} / {ship.Count}");

record Cell(int Row, int Column);
```

## Ellenőrzés
```js
test('A minta', { inputs: ['1 1', '2 4', '2 4', '2 3', ''], output: `
  Mellé.
  Talált!
  Ide már lőttél.
  Talált!
  Találatok: 2 / 3
` });
test('Felcserélt sor és oszlop', { inputs: ['3 2', '4 2', '3 2', '2 5', ''], output: `
  Mellé.
  Mellé.
  Ide már lőttél.
  Talált!
  Találatok: 1 / 3
` });
test('Süllyed', { inputs: ['2 3', '2 4', '2 5', ''], output: `
  Talált!
  Talált!
  Talált!
  Találatok: 3 / 3
` });
```

## Tipikus hibák
Egyetlen lövés sem talált. Osztálynál két objektum akkor sem egyenlő, ha az adataik egyformák, ezért a `Contains` semmit nem talál meg. A rekord viszont az adatait hasonlítja össze: `record Cell(int Row, int Column);`.
```csharp
List<Cell> ship = [new Cell(2, 3), new Cell(2, 4), new Cell(2, 5)];
List<Cell> shots = [];
int hits = 0;

Console.Write("Lövés (sor oszlop, Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(' ');
    Cell target = new(int.Parse(parts[0]), int.Parse(parts[1]));
    if (shots.Contains(target))
    {
        Console.WriteLine("Ide már lőttél.");
    }
    else if (ship.Contains(target))
    {
        Console.WriteLine("Talált!");
        hits++;
    }
    else
    {
        Console.WriteLine("Mellé.");
    }
    shots.Add(target);

    Console.Write("Lövés (sor oszlop, Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Találatok: {hits} / {ship.Count}");

class Cell
{
    public int Row { get; }
    public int Column { get; }

    public Cell(int row, int column)
    {
        Row = row;
        Column = column;
    }
}
```

A már eltalált mezőre leadott lövés újra találatnak számított. Előbb azt vizsgáld meg, lőttél-e már oda.
```csharp
List<Cell> ship = [new Cell(2, 3), new Cell(2, 4), new Cell(2, 5)];
List<Cell> shots = [];
int hits = 0;

Console.Write("Lövés (sor oszlop, Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(' ');
    Cell target = new(int.Parse(parts[0]), int.Parse(parts[1]));
    if (ship.Contains(target))
    {
        Console.WriteLine("Talált!");
        hits++;
    }
    else if (shots.Contains(target))
    {
        Console.WriteLine("Ide már lőttél.");
    }
    else
    {
        Console.WriteLine("Mellé.");
    }
    shots.Add(target);

    Console.Write("Lövés (sor oszlop, Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Találatok: {hits} / {ship.Count}");

record Cell(int Row, int Column);
```

A mellé ment lövések nem kerültek a listába, ezért a program másodszorra sem ismeri fel őket. A `shots.Add(target);` minden lövés után fusson le.
```csharp
List<Cell> ship = [new Cell(2, 3), new Cell(2, 4), new Cell(2, 5)];
List<Cell> shots = [];
int hits = 0;

Console.Write("Lövés (sor oszlop, Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(' ');
    Cell target = new(int.Parse(parts[0]), int.Parse(parts[1]));
    if (shots.Contains(target))
    {
        Console.WriteLine("Ide már lőttél.");
    }
    else if (ship.Contains(target))
    {
        Console.WriteLine("Talált!");
        hits++;
        shots.Add(target);
    }
    else
    {
        Console.WriteLine("Mellé.");
    }

    Console.Write("Lövés (sor oszlop, Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Találatok: {hits} / {ship.Count}");

record Cell(int Row, int Column);
```

A sor és az oszlop felcserélődött. A rekord első adata a sor (`Row`), a második az oszlop (`Column`).
```csharp
List<Cell> ship = [new Cell(2, 3), new Cell(2, 4), new Cell(2, 5)];
List<Cell> shots = [];
int hits = 0;

Console.Write("Lövés (sor oszlop, Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(' ');
    Cell target = new(int.Parse(parts[1]), int.Parse(parts[0]));
    if (shots.Contains(target))
    {
        Console.WriteLine("Ide már lőttél.");
    }
    else if (ship.Contains(target))
    {
        Console.WriteLine("Talált!");
        hits++;
    }
    else
    {
        Console.WriteLine("Mellé.");
    }
    shots.Add(target);

    Console.Write("Lövés (sor oszlop, Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Találatok: {hits} / {ship.Count}");

record Cell(int Row, int Column);
```

## Megjegyzés
Ha a rekordot egyben írod ki, `Cell { Row = 2, Column = 4 }` alakban jelenik meg. Hibakereséskor ez sokat segít: nem kell külön `ToString` metódus.
