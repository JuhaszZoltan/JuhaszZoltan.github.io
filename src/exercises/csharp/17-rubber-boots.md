---
title: Gumicsizmák
chapter: 6.6
level: 2
---
Egy vizes barlangban a túravezető gumicsizmát ad a látogatóknak, és tudni szeretné, melyik méretből kell több. Kérd be a kiadott csizmák **méretét** (35 és 46 közötti egész számok), a 0 jelzi a végét. Számold meg egy tömbben, melyik hányszor fordult elő, és írd ki méret szerint növekvő sorrendben azokat, amelyekből adott ki csizmát.

Minta (41, 38, 41, 44, 38, 41, majd 0):

```text
38: 2 pár
41: 3 pár
44: 1 pár
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
int[] counts = new int[47];
```

## Tippek
- A tömb indexe maga a méret: a `counts[41]` a 41-es csizmák száma. Ezért 47 elemű a tömb.
- Egy méret beolvasása után csak ennyi a dolgod: `counts[size]++;`. Feltétel nem kell hozzá.
- A kiírásnál a ciklus 35-től 46-ig megy, és kihagyja azokat a méreteket, amelyeknél a darabszám 0.

## Megoldás
```csharp
int[] counts = new int[47];

Console.Write("Méret (0: vége): ");
int size = int.Parse(Console.ReadLine());
while (size != 0)
{
    counts[size]++;
    Console.Write("Méret (0: vége): ");
    size = int.Parse(Console.ReadLine());
}

for (int i = 35; i <= 46; i++)
{
    if (counts[i] > 0)
    {
        Console.WriteLine($"{i}: {counts[i]} pár");
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [41, 38, 41, 44, 38, 41, 0], output: `
  38: 2 pár
  41: 3 pár
  44: 1 pár
` });
test('A legkisebb és a legnagyobb méret', { inputs: [46, 35, 46, 0], output: `
  35: 1 pár
  46: 2 pár
` });
test('Egyetlen látogató', { inputs: [40, 0], output: '40: 1 pár' });
```

## Tipikus hibák
Azok a méretek is megjelentek, amelyekből nem adtak ki csizmát. A kiírás elé feltétel kell: `if (counts[i] > 0)`.
```csharp
int[] counts = new int[47];

Console.Write("Méret (0: vége): ");
int size = int.Parse(Console.ReadLine());
while (size != 0)
{
    counts[size]++;
    Console.Write("Méret (0: vége): ");
    size = int.Parse(Console.ReadLine());
}

for (int i = 35; i <= 46; i++)
{
    Console.WriteLine($"{i}: {counts[i]} pár");
}
```

A 46-os méret kimaradt. A ciklus feltétele `i <= 46`, vagy `i < counts.Length`.
```csharp
int[] counts = new int[47];

Console.Write("Méret (0: vége): ");
int size = int.Parse(Console.ReadLine());
while (size != 0)
{
    counts[size]++;
    Console.Write("Méret (0: vége): ");
    size = int.Parse(Console.ReadLine());
}

for (int i = 35; i < 46; i++)
{
    if (counts[i] > 0)
    {
        Console.WriteLine($"{i}: {counts[i]} pár");
    }
}
```

Minden méretnél legfeljebb 1 pár lett. Az értékadás (`= 1`) felülírja az eddigi darabszámot, neked növelni kell: `counts[size]++`.
```csharp
int[] counts = new int[47];

Console.Write("Méret (0: vége): ");
int size = int.Parse(Console.ReadLine());
while (size != 0)
{
    counts[size] = 1;
    Console.Write("Méret (0: vége): ");
    size = int.Parse(Console.ReadLine());
}

for (int i = 35; i <= 46; i++)
{
    if (counts[i] > 0)
    {
        Console.WriteLine($"{i}: {counts[i]} pár");
    }
}
```

A 0 is bekerült a számolásba, ezért megjelent egy `0: 1 pár` sor. A 0 csak a végét jelzi: az első méretet a ciklus előtt, a következőt a ciklusmag végén olvasd be.
```csharp
int[] counts = new int[47];

int size = -1;
while (size != 0)
{
    Console.Write("Méret (0: vége): ");
    size = int.Parse(Console.ReadLine());
    counts[size]++;
}

for (int i = 0; i <= 46; i++)
{
    if (counts[i] > 0)
    {
        Console.WriteLine($"{i}: {counts[i]} pár");
    }
}
```

## Megjegyzés
A tömb első 35 eleme kihasználatlan marad. Ez itt nem baj: néhány bájtért cserébe a méretből számolás nélkül megvan a hely. Ha a kulcs szöveg vagy nagy szám, a szótár a jobb választás (6.7).
