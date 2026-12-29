---
title: Égetőkemence
chapter: 6.3
level: 2
---
A fazekas égetőkemencéjében percenként mérik a hőmérsékletet. A program üres sorig kéri be a méréseket; ez a rész kész. Írd ki a **legmagasabb** értéket és azt, hányadik mérés volt (ha több ilyen van, az elsőt), majd azt, hányadik mérésnél érte el **először** a kemence az 1000 fokot.

Minta (20, 480, 910, 1000, 1040, 1015, majd üres sor):

```text
Legmagasabb: 1040 °C (5. mérés)
1000 fok először: 4. mérés
```

Ha a kemence nem érte el az 1000 fokot, a második sor ez legyen: `Nem érte el az 1000 fokot.` Legalább egy mérés mindig van.

## Kiindulás
```csharp
List<int> temperatures = [];
Console.Write("Mérés (Enter: vége): ");
string text = Console.ReadLine();
while (text != "")
{
    temperatures.Add(int.Parse(text));
    Console.Write("Mérés (Enter: vége): ");
    text = Console.ReadLine();
}
```

## Tippek
- A legmagasabbnál az **indexet** jegyezd meg, ne az értéket: abból mindkettő megvan. Az index 0-tól indul, a mérés sorszáma eggyel több.
- Az első 1000 fokos mérés keresésénél a ciklus álljon meg a találatnál: `while (i < temperatures.Count && temperatures[i] < 1000)`.
- A keresés után `i < temperatures.Count` mondja meg, volt-e találat.

## Megoldás
```csharp
List<int> temperatures = [];
Console.Write("Mérés (Enter: vége): ");
string text = Console.ReadLine();
while (text != "")
{
    temperatures.Add(int.Parse(text));
    Console.Write("Mérés (Enter: vége): ");
    text = Console.ReadLine();
}

int maxIndex = 0;
for (int i = 1; i < temperatures.Count; i++)
{
    if (temperatures[i] > temperatures[maxIndex])
    {
        maxIndex = i;
    }
}
Console.WriteLine($"Legmagasabb: {temperatures[maxIndex]} °C ({maxIndex + 1}. mérés)");

int first = 0;
while (first < temperatures.Count && temperatures[first] < 1000)
{
    first++;
}
if (first < temperatures.Count)
{
    Console.WriteLine($"1000 fok először: {first + 1}. mérés");
}
else
{
    Console.WriteLine("Nem érte el az 1000 fokot.");
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [20, 480, 910, 1000, 1040, 1015, ''], output: `
  Legmagasabb: 1040 °C (5. mérés)
  1000 fok először: 4. mérés
` });
test('Nem lett elég forró', { inputs: [15, 700, 999, ''], output: `
  Legmagasabb: 999 °C (3. mérés)
  Nem érte el az 1000 fokot.
` });
test('Kétszer ugyanaz a legmagasabb', { inputs: [900, 1080, 1080, 990, ''], output: `
  Legmagasabb: 1080 °C (2. mérés)
  1000 fok először: 2. mérés
` });
```

## Tipikus hibák
Az index 0-tól indul, a mérések sorszáma 1-től. A kiírásnál adj hozzá egyet.
```csharp
List<int> temperatures = [];
Console.Write("Mérés (Enter: vége): ");
string text = Console.ReadLine();
while (text != "")
{
    temperatures.Add(int.Parse(text));
    Console.Write("Mérés (Enter: vége): ");
    text = Console.ReadLine();
}

int maxIndex = 0;
for (int i = 1; i < temperatures.Count; i++)
{
    if (temperatures[i] > temperatures[maxIndex])
    {
        maxIndex = i;
    }
}
Console.WriteLine($"Legmagasabb: {temperatures[maxIndex]} °C ({maxIndex}. mérés)");

int first = 0;
while (first < temperatures.Count && temperatures[first] < 1000)
{
    first++;
}
if (first < temperatures.Count)
{
    Console.WriteLine($"1000 fok először: {first}. mérés");
}
else
{
    Console.WriteLine("Nem érte el az 1000 fokot.");
}
```

Pontosan 1000 foknál a keresés továbbment. Az 1000 fok már jó: addig lépj tovább, amíg a mérés **kisebb** 1000-nél.
```csharp
List<int> temperatures = [];
Console.Write("Mérés (Enter: vége): ");
string text = Console.ReadLine();
while (text != "")
{
    temperatures.Add(int.Parse(text));
    Console.Write("Mérés (Enter: vége): ");
    text = Console.ReadLine();
}

int maxIndex = 0;
for (int i = 1; i < temperatures.Count; i++)
{
    if (temperatures[i] > temperatures[maxIndex])
    {
        maxIndex = i;
    }
}
Console.WriteLine($"Legmagasabb: {temperatures[maxIndex]} °C ({maxIndex + 1}. mérés)");

int first = 0;
while (first < temperatures.Count && temperatures[first] <= 1000)
{
    first++;
}
if (first < temperatures.Count)
{
    Console.WriteLine($"1000 fok először: {first + 1}. mérés");
}
else
{
    Console.WriteLine("Nem érte el az 1000 fokot.");
}
```

Két egyforma legmagasabb mérésnél az utolsót írtad ki. A `>=` minden egyformát lecserél, a `>` megtartja az elsőt.
```csharp
List<int> temperatures = [];
Console.Write("Mérés (Enter: vége): ");
string text = Console.ReadLine();
while (text != "")
{
    temperatures.Add(int.Parse(text));
    Console.Write("Mérés (Enter: vége): ");
    text = Console.ReadLine();
}

int maxIndex = 0;
for (int i = 1; i < temperatures.Count; i++)
{
    if (temperatures[i] >= temperatures[maxIndex])
    {
        maxIndex = i;
    }
}
Console.WriteLine($"Legmagasabb: {temperatures[maxIndex]} °C ({maxIndex + 1}. mérés)");

int first = 0;
while (first < temperatures.Count && temperatures[first] < 1000)
{
    first++;
}
if (first < temperatures.Count)
{
    Console.WriteLine($"1000 fok először: {first + 1}. mérés");
}
else
{
    Console.WriteLine("Nem érte el az 1000 fokot.");
}
```

A keresés túlment a lista végén, ezért leállt a program. Ha egyetlen mérés sem jó, a ciklusnak a lista végén is meg kell állnia: `first < temperatures.Count && …`.
Minta: `while\s*\(\s*temperatures\[\w+\]\s*<\s*1000\s*\)`
```csharp
List<int> temperatures = [];
Console.Write("Mérés (Enter: vége): ");
string text = Console.ReadLine();
while (text != "")
{
    temperatures.Add(int.Parse(text));
    Console.Write("Mérés (Enter: vége): ");
    text = Console.ReadLine();
}

int maxIndex = 0;
for (int i = 1; i < temperatures.Count; i++)
{
    if (temperatures[i] > temperatures[maxIndex])
    {
        maxIndex = i;
    }
}
Console.WriteLine($"Legmagasabb: {temperatures[maxIndex]} °C ({maxIndex + 1}. mérés)");

int first = 0;
while (temperatures[first] < 1000)
{
    first++;
}
if (first < temperatures.Count)
{
    Console.WriteLine($"1000 fok először: {first + 1}. mérés");
}
else
{
    Console.WriteLine("Nem érte el az 1000 fokot.");
}
```

## Megjegyzés
A `&&` bal oldala fut le előbb, és ha az hamis, a jobb oldalra már nem kerül sor. Ezért kell a határ vizsgálatának elöl állnia.
