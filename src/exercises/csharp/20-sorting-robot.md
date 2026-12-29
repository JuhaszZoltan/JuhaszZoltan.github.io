---
title: Rendező robot
chapter: 7.5
level: 3
---
Egy raktári robot tömeg szerint növekvő sorba rakja a dobozokat. Mindig megkeresi a még rendezetlen rész **legkönnyebb** dobozát, és kicseréli az első rendezetlennel. A csere lassú, ezért csak akkor cserél, ha a doboz nincs a helyén. Kérd be a tömegeket szóközzel elválasztva (mind különböző), írd ki minden csere után a két helyet és az új sorrendet, végül a cserék számát.

Minta (`9 7 5 2`):

```text
1. és 4. hely: 2 7 5 9
2. és 3. hely: 2 5 7 9
Cserék: 2
```

A kérdés szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
Console.Write("A dobozok tömege: ");
string[] parts = Console.ReadLine().Split(' ');
int[] boxes = new int[parts.Length];
for (int i = 0; i < parts.Length; i++)
{
    boxes[i] = int.Parse(parts[i]);
}
```

## Tippek
- Ez a minimumkiválasztásos rendezés: a külső ciklus a `start` helyet járja be, a belső megkeresi a legkisebb elem indexét `start`-tól a végéig.
- A csere a belső ciklus **után** jön, és csak akkor, ha `minIndex != start`.
- Két elem cseréje: `(boxes[start], boxes[minIndex]) = (boxes[minIndex], boxes[start]);`. A helyek sorszáma az indexnél eggyel nagyobb.

## Megoldás
```csharp
Console.Write("A dobozok tömege: ");
string[] parts = Console.ReadLine().Split(' ');
int[] boxes = new int[parts.Length];
for (int i = 0; i < parts.Length; i++)
{
    boxes[i] = int.Parse(parts[i]);
}

int swaps = 0;
for (int start = 0; start < boxes.Length - 1; start++)
{
    int minIndex = start;
    for (int i = start + 1; i < boxes.Length; i++)
    {
        if (boxes[i] < boxes[minIndex])
        {
            minIndex = i;
        }
    }
    if (minIndex != start)
    {
        (boxes[start], boxes[minIndex]) = (boxes[minIndex], boxes[start]);
        swaps++;
        Console.WriteLine($"{start + 1}. és {minIndex + 1}. hely: {string.Join(" ", boxes)}");
    }
}
Console.WriteLine($"Cserék: {swaps}");
```

## Ellenőrzés
```js
test('A minta', { inputs: ['9 7 5 2'], output: `
  1. és 4. hely: 2 7 5 9
  2. és 3. hely: 2 5 7 9
  Cserék: 2
` });
test('Már rendben van', { inputs: ['3 8 12'], output: 'Cserék: 0' });
test('Öt doboz', { inputs: ['4 1 5 2 3'], output: `
  1. és 2. hely: 1 4 5 2 3
  2. és 4. hely: 1 2 5 4 3
  3. és 5. hely: 1 2 3 4 5
  Cserék: 3
` });
test('Egyetlen doboz', { inputs: ['6'], output: 'Cserék: 0' });
```

## Kikötések
- tilos: `.Sort(`, `.OrderBy(`, `.Order(`, `.Min(` | Itt a robot rendez, a te két ciklusoddal.

## Tipikus hibák
A robot akkor is cserélt, amikor a doboz a helyén volt. A csere elé feltétel kell: `if (minIndex != start)`.
```csharp
Console.Write("A dobozok tömege: ");
string[] parts = Console.ReadLine().Split(' ');
int[] boxes = new int[parts.Length];
for (int i = 0; i < parts.Length; i++)
{
    boxes[i] = int.Parse(parts[i]);
}

int swaps = 0;
for (int start = 0; start < boxes.Length - 1; start++)
{
    int minIndex = start;
    for (int i = start + 1; i < boxes.Length; i++)
    {
        if (boxes[i] < boxes[minIndex])
        {
            minIndex = i;
        }
    }
    if (minIndex >= start)
    {
        (boxes[start], boxes[minIndex]) = (boxes[minIndex], boxes[start]);
        swaps++;
        Console.WriteLine($"{start + 1}. és {minIndex + 1}. hely: {string.Join(" ", boxes)}");
    }
}
Console.WriteLine($"Cserék: {swaps}");
```

A legkönnyebb keresése közben minden kisebb doboznál cseréltél. Előbb végig kell keresni a legkönnyebbet, és csak a belső ciklus után jön az egyetlen csere.
```csharp
Console.Write("A dobozok tömege: ");
string[] parts = Console.ReadLine().Split(' ');
int[] boxes = new int[parts.Length];
for (int i = 0; i < parts.Length; i++)
{
    boxes[i] = int.Parse(parts[i]);
}

int swaps = 0;
for (int start = 0; start < boxes.Length - 1; start++)
{
    for (int i = start + 1; i < boxes.Length; i++)
    {
        if (boxes[i] < boxes[start])
        {
            (boxes[start], boxes[i]) = (boxes[i], boxes[start]);
            swaps++;
            Console.WriteLine($"{start + 1}. és {i + 1}. hely: {string.Join(" ", boxes)}");
        }
    }
}
Console.WriteLine($"Cserék: {swaps}");
```

A helyek sorszáma 1-től indul, az index 0-tól. A kiírásnál adj hozzá egyet mindkettőhöz.
```csharp
Console.Write("A dobozok tömege: ");
string[] parts = Console.ReadLine().Split(' ');
int[] boxes = new int[parts.Length];
for (int i = 0; i < parts.Length; i++)
{
    boxes[i] = int.Parse(parts[i]);
}

int swaps = 0;
for (int start = 0; start < boxes.Length - 1; start++)
{
    int minIndex = start;
    for (int i = start + 1; i < boxes.Length; i++)
    {
        if (boxes[i] < boxes[minIndex])
        {
            minIndex = i;
        }
    }
    if (minIndex != start)
    {
        (boxes[start], boxes[minIndex]) = (boxes[minIndex], boxes[start]);
        swaps++;
        Console.WriteLine($"{start}. és {minIndex}. hely: {string.Join(" ", boxes)}");
    }
}
Console.WriteLine($"Cserék: {swaps}");
```

Csökkenő sorrend lett, mert a legnehezebb dobozt kerested. A legkönnyebbhez `<` kell.
```csharp
Console.Write("A dobozok tömege: ");
string[] parts = Console.ReadLine().Split(' ');
int[] boxes = new int[parts.Length];
for (int i = 0; i < parts.Length; i++)
{
    boxes[i] = int.Parse(parts[i]);
}

int swaps = 0;
for (int start = 0; start < boxes.Length - 1; start++)
{
    int minIndex = start;
    for (int i = start + 1; i < boxes.Length; i++)
    {
        if (boxes[i] > boxes[minIndex])
        {
            minIndex = i;
        }
    }
    if (minIndex != start)
    {
        (boxes[start], boxes[minIndex]) = (boxes[minIndex], boxes[start]);
        swaps++;
        Console.WriteLine($"{start + 1}. és {minIndex + 1}. hely: {string.Join(" ", boxes)}");
    }
}
Console.WriteLine($"Cserék: {swaps}");
```

## Hibás próbák
```csharp
Console.Write("A dobozok tömege: ");
string[] parts = Console.ReadLine().Split(' ');
int[] boxes = new int[parts.Length];
for (int i = 0; i < parts.Length; i++)
{
    boxes[i] = int.Parse(parts[i]);
}

int swaps = 0;
int[] copy = [.. boxes];
Array.Sort(copy);
for (int start = 0; start < boxes.Length - 1; start++)
{
    int minIndex = start;
    for (int i = start + 1; i < boxes.Length; i++)
    {
        if (boxes[i] < boxes[minIndex])
        {
            minIndex = i;
        }
    }
    if (minIndex != start)
    {
        (boxes[start], boxes[minIndex]) = (boxes[minIndex], boxes[start]);
        swaps++;
        Console.WriteLine($"{start + 1}. és {minIndex + 1}. hely: {string.Join(" ", boxes)}");
    }
}
Console.WriteLine($"Cserék: {swaps}");
```

## Megjegyzés
Ez a módszer legfeljebb eggyel kevesebb cserét végez, mint ahány doboz van. Az összehasonlítások száma viszont nagy: tíz doboznál 45, száznál már 4950.
