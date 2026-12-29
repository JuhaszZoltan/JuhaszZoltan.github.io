---
title: Matricacsere
chapter: 7.2
level: 2
---
Két gyűjtő matricát cserél. Mindketten megadják, melyik **számú** matricájuk van meg (szóközzel elválasztva, ismétlődés nélkül). Írd ki, melyik van meg mindkettőjüknek, mit adhat az első, és mit adhat a második. A sorrend mindig a bekért sorrend legyen. Ahol nincs semmi, oda kötőjel kerül.

Minta (`4 12 7 30`, majd `9 12 4`):

```text
Közös: 4 12
Az első adhat: 7 30
A második adhat: 9
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
Console.Write("Az első matricái: ");
List<string> first = [.. Console.ReadLine().Split(' ')];
Console.Write("A második matricái: ");
List<string> second = [.. Console.ReadLine().Split(' ')];
```

## Tippek
- Járd be az első listát. Ami a másodikban is benne van (`second.Contains(card)`), az közös, a többit az első adhatja.
- A második csak azt adhatja, ami az elsőből hiányzik. Ehhez a második listát kell bejárni.
- A kötőjelhez elég egyetlen metódus: `static string ToText(List<string> cards)`, amely üres listára `"-"` értéket ad, különben a `string.Join(" ", cards)` eredményét.

## Megoldás
```csharp
Console.Write("Az első matricái: ");
List<string> first = [.. Console.ReadLine().Split(' ')];
Console.Write("A második matricái: ");
List<string> second = [.. Console.ReadLine().Split(' ')];

List<string> common = [];
List<string> fromFirst = [];
foreach (string card in first)
{
    if (second.Contains(card))
    {
        common.Add(card);
    }
    else
    {
        fromFirst.Add(card);
    }
}

List<string> fromSecond = [];
foreach (string card in second)
{
    if (!first.Contains(card))
    {
        fromSecond.Add(card);
    }
}

Console.WriteLine($"Közös: {ToText(common)}");
Console.WriteLine($"Az első adhat: {ToText(fromFirst)}");
Console.WriteLine($"A második adhat: {ToText(fromSecond)}");

static string ToText(List<string> cards)
{
    return cards.Count == 0 ? "-" : string.Join(" ", cards);
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['4 12 7 30', '9 12 4'], output: `
  Közös: 4 12
  Az első adhat: 7 30
  A második adhat: 9
` });
test('Nincs közös', { inputs: ['1 2', '3'], output: `
  Közös: -
  Az első adhat: 1 2
  A második adhat: 3
` });
test('Az elsőnek nincs mit adnia', { inputs: ['25 3', '3 5 25'], output: `
  Közös: 25 3
  Az első adhat: -
  A második adhat: 5
` });
```

## Kikötések
- tilos: `.Intersect(`, `.Except(`, `.Where(` | Itt a saját ciklusod keressen. A kész LINQ-metódusok a 15. fejezetben jönnek.

## Tipikus hibák
A „közös” rész jó, de a két „adhat” sor felcserélődött. Az első azt adhatja, ami nála megvan, a másodiknál nincs.
```csharp
Console.Write("Az első matricái: ");
List<string> first = [.. Console.ReadLine().Split(' ')];
Console.Write("A második matricái: ");
List<string> second = [.. Console.ReadLine().Split(' ')];

List<string> common = [];
List<string> fromFirst = [];
foreach (string card in first)
{
    if (second.Contains(card))
    {
        common.Add(card);
    }
    else
    {
        fromFirst.Add(card);
    }
}

List<string> fromSecond = [];
foreach (string card in second)
{
    if (!first.Contains(card))
    {
        fromSecond.Add(card);
    }
}

Console.WriteLine($"Közös: {ToText(common)}");
Console.WriteLine($"Az első adhat: {ToText(fromSecond)}");
Console.WriteLine($"A második adhat: {ToText(fromFirst)}");

static string ToText(List<string> cards)
{
    return cards.Count == 0 ? "-" : string.Join(" ", cards);
}
```

Az üres listánál nem jelent meg a kötőjel. A `string.Join` üres listára üres szöveget ad, ezt külön kell kezelni.
```csharp
Console.Write("Az első matricái: ");
List<string> first = [.. Console.ReadLine().Split(' ')];
Console.Write("A második matricái: ");
List<string> second = [.. Console.ReadLine().Split(' ')];

List<string> common = [];
List<string> fromFirst = [];
foreach (string card in first)
{
    if (second.Contains(card))
    {
        common.Add(card);
    }
    else
    {
        fromFirst.Add(card);
    }
}

List<string> fromSecond = [];
foreach (string card in second)
{
    if (!first.Contains(card))
    {
        fromSecond.Add(card);
    }
}

Console.WriteLine($"Közös: {ToText(common)}");
Console.WriteLine($"Az első adhat: {ToText(fromFirst)}");
Console.WriteLine($"A második adhat: {ToText(fromSecond)}");

static string ToText(List<string> cards)
{
    return string.Join(" ", cards);
}
```

A második gyűjtő minden matricáját kiírtad. Csak az kell, ami az elsőnél nincs meg: `if (!first.Contains(card))`.
```csharp
Console.Write("Az első matricái: ");
List<string> first = [.. Console.ReadLine().Split(' ')];
Console.Write("A második matricái: ");
List<string> second = [.. Console.ReadLine().Split(' ')];

List<string> common = [];
List<string> fromFirst = [];
foreach (string card in first)
{
    if (second.Contains(card))
    {
        common.Add(card);
    }
    else
    {
        fromFirst.Add(card);
    }
}

List<string> fromSecond = [];
foreach (string card in second)
{
    fromSecond.Add(card);
}

Console.WriteLine($"Közös: {ToText(common)}");
Console.WriteLine($"Az első adhat: {ToText(fromFirst)}");
Console.WriteLine($"A második adhat: {ToText(fromSecond)}");

static string ToText(List<string> cards)
{
    return cards.Count == 0 ? "-" : string.Join(" ", cards);
}
```

Szövegben kerestél, nem listában: a `"25"` szövegben a `"5"` is benne van. Előbb darabold fel a sort, és a listában keress.
```csharp
Console.Write("Az első matricái: ");
string firstText = Console.ReadLine();
Console.Write("A második matricái: ");
string secondText = Console.ReadLine();

List<string> common = [];
List<string> fromFirst = [];
foreach (string card in firstText.Split(' '))
{
    if (secondText.Contains(card))
    {
        common.Add(card);
    }
    else
    {
        fromFirst.Add(card);
    }
}

List<string> fromSecond = [];
foreach (string card in secondText.Split(' '))
{
    if (!firstText.Contains(card))
    {
        fromSecond.Add(card);
    }
}

Console.WriteLine($"Közös: {ToText(common)}");
Console.WriteLine($"Az első adhat: {ToText(fromFirst)}");
Console.WriteLine($"A második adhat: {ToText(fromSecond)}");

static string ToText(List<string> cards)
{
    return cards.Count == 0 ? "-" : string.Join(" ", cards);
}
```

## Hibás próbák
```csharp
Console.Write("Az első matricái: ");
List<string> first = [.. Console.ReadLine().Split(' ')];
Console.Write("A második matricái: ");
List<string> second = [.. Console.ReadLine().Split(' ')];

List<string> common = [];
List<string> fromFirst = [];
foreach (string card in first)
{
    if (second.Contains(card))
    {
        common.Add(card);
    }
    else
    {
        fromFirst.Add(card);
    }
}

List<string> fromSecond = second.Except(first).ToList();

Console.WriteLine($"Közös: {ToText(common)}");
Console.WriteLine($"Az első adhat: {ToText(fromFirst)}");
Console.WriteLine($"A második adhat: {ToText(fromSecond)}");

static string ToText(List<string> cards)
{
    return cards.Count == 0 ? "-" : string.Join(" ", cards);
}
```

## Megjegyzés
A közös rész a metszet, a másik kettő egy-egy különbség. A számokat szövegként is hagyhattuk: nem számolunk velük, csak azt nézzük, egyformák-e.
