---
title: Húsmentes ebéd
chapter: 6.4
level: 3
---
Az étlap egy sora így néz ki: `Lecsó;1890;igen`. Az utolsó adat azt mondja meg, **húsmentes-e** az étel (`igen` vagy `nem`). A program üres sorig olvassa az étlapot; ez a rész kész. Írd ki a legolcsóbb húsmentes ételt, az árát ezres tagolással (`:N0`). Ha több egyforma árú van, az elsőt.

Minta (`Gulyás;1690;nem`, `Lecsó;1890;igen`, `Túrós csusza;2100;igen`, majd üres sor):

```text
Lecsó: 1 890 Ft
```

Ha nincs húsmentes étel, ez legyen a kimenet: `Nincs húsmentes étel.`

## Kiindulás
```csharp
List<string> names = [];
List<int> prices = [];
List<bool> meatFree = [];

Console.Write("Étel;ár;húsmentes (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    names.Add(parts[0]);
    prices.Add(int.Parse(parts[1]));
    meatFree.Add(parts[2] == "igen");
    Console.Write("Étel;ár;húsmentes (Enter: vége): ");
    line = Console.ReadLine();
}
```

## Tippek
- Feltételes minimumkeresés: csak azokat az ételeket hasonlítsd össze, amelyekre `meatFree[i]` igaz.
- Nem indulhatsz az első ételről, mert lehet, hogy az húsos. Induljon az index −1-ről: ez jelenti, hogy még nincs találat.
- A feltétel: `meatFree[i] && (best == -1 || prices[i] < prices[best])`. A zárójel fontos.

## Megoldás
```csharp
List<string> names = [];
List<int> prices = [];
List<bool> meatFree = [];

Console.Write("Étel;ár;húsmentes (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    names.Add(parts[0]);
    prices.Add(int.Parse(parts[1]));
    meatFree.Add(parts[2] == "igen");
    Console.Write("Étel;ár;húsmentes (Enter: vége): ");
    line = Console.ReadLine();
}

int best = -1;
for (int i = 0; i < names.Count; i++)
{
    if (meatFree[i] && (best == -1 || prices[i] < prices[best]))
    {
        best = i;
    }
}

if (best == -1)
{
    Console.WriteLine("Nincs húsmentes étel.");
}
else
{
    Console.WriteLine($"{names[best]}: {prices[best]:N0} Ft");
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['Gulyás;1690;nem', 'Lecsó;1890;igen', 'Túrós csusza;2100;igen', ''], output: 'Lecsó: 1 890 Ft' });
test('Minden ételben van hús', { inputs: ['Gulyás;1690;nem', 'Pacal;1990;nem', ''], output: 'Nincs húsmentes étel.' });
test('Két egyforma ár', { inputs: ['Rántott sajt;2200;igen', 'Gombapaprikás;1750;igen', 'Hurka;1200;nem', 'Tökfőzelék;1750;igen', ''], output: 'Gombapaprikás: 1 750 Ft' });
test('Üres étlap', { inputs: [''], output: 'Nincs húsmentes étel.' });
```

## Tipikus hibák
A legolcsóbb ételt írtad ki, akkor is, ha van benne hús. A keresésbe csak a húsmentes ételek számítanak: `meatFree[i] && …`.
```csharp
List<string> names = [];
List<int> prices = [];
List<bool> meatFree = [];

Console.Write("Étel;ár;húsmentes (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    names.Add(parts[0]);
    prices.Add(int.Parse(parts[1]));
    meatFree.Add(parts[2] == "igen");
    Console.Write("Étel;ár;húsmentes (Enter: vége): ");
    line = Console.ReadLine();
}

int best = -1;
for (int i = 0; i < names.Count; i++)
{
    if (best == -1 || prices[i] < prices[best])
    {
        best = i;
    }
}

if (best == -1)
{
    Console.WriteLine("Nincs húsmentes étel.");
}
else
{
    Console.WriteLine($"{names[best]}: {prices[best]:N0} Ft");
}
```

Az első ételről indultál, pedig az húsos, és nála olcsóbb húsmentes nincs. Az első **húsmentes** ételről kell indulni: jelölje −1, hogy még nincs ilyen.
```csharp
List<string> names = [];
List<int> prices = [];
List<bool> meatFree = [];

Console.Write("Étel;ár;húsmentes (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    names.Add(parts[0]);
    prices.Add(int.Parse(parts[1]));
    meatFree.Add(parts[2] == "igen");
    Console.Write("Étel;ár;húsmentes (Enter: vége): ");
    line = Console.ReadLine();
}

int best = 0;
for (int i = 1; i < names.Count; i++)
{
    if (meatFree[i] && prices[i] < prices[best])
    {
        best = i;
    }
}

if (names.Count == 0 || !meatFree[best])
{
    Console.WriteLine("Nincs húsmentes étel.");
}
else
{
    Console.WriteLine($"{names[best]}: {prices[best]:N0} Ft");
}
```

Két egyforma árú étel közül az utolsót írtad ki. A `<=` lecseréli az elsőt, a `<` megtartja.
```csharp
List<string> names = [];
List<int> prices = [];
List<bool> meatFree = [];

Console.Write("Étel;ár;húsmentes (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    names.Add(parts[0]);
    prices.Add(int.Parse(parts[1]));
    meatFree.Add(parts[2] == "igen");
    Console.Write("Étel;ár;húsmentes (Enter: vége): ");
    line = Console.ReadLine();
}

int best = -1;
for (int i = 0; i < names.Count; i++)
{
    if (meatFree[i] && (best == -1 || prices[i] <= prices[best]))
    {
        best = i;
    }
}

if (best == -1)
{
    Console.WriteLine("Nincs húsmentes étel.");
}
else
{
    Console.WriteLine($"{names[best]}: {prices[best]:N0} Ft");
}
```

Leállt a program, mert zárójel nélkül az `&&` erősebb, mint a `||`: húsos ételnél, találat előtt is kiolvasta a `prices[best]` elemet, a −1. helyről. Tedd zárójelbe a `best == -1 || …` részt.
Minta: `&&\s*\w+\s*==\s*-1\s*\|\|`
```csharp
List<string> names = [];
List<int> prices = [];
List<bool> meatFree = [];

Console.Write("Étel;ár;húsmentes (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(';');
    names.Add(parts[0]);
    prices.Add(int.Parse(parts[1]));
    meatFree.Add(parts[2] == "igen");
    Console.Write("Étel;ár;húsmentes (Enter: vége): ");
    line = Console.ReadLine();
}

int best = -1;
for (int i = 0; i < names.Count; i++)
{
    if (meatFree[i] && best == -1 || prices[i] < prices[best])
    {
        best = i;
    }
}

if (best == -1)
{
    Console.WriteLine("Nincs húsmentes étel.");
}
else
{
    Console.WriteLine($"{names[best]}: {prices[best]:N0} Ft");
}
```

## Megjegyzés
A három lista ugyanazon az indexen ugyanarról az ételről szól. A 8. fejezettől ezt egyetlen objektumlista váltja fel, és onnan már nem kell három listát egyszerre jól kezelni.
