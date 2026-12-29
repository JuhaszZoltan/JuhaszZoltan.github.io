---
title: Kártyacsata
chapter: 28.2
level: 3
---
Két játékos lapjai egy-egy **sorban** (`Queue`) vannak. Minden körben mindketten felfordítják a legfelső lapjukat, vagyis a sor elejét. Akié nagyobb, az mindkét lapot a saját lapjai végére teszi: **előbb a sajátját, utána a másikét**. Ha a két lap egyforma, mindkettő kiesik a játékból.

A program bekéri a lapokat és a körök számát; ez a rész kész. Játszd le a köröket, és írd ki, ki mennyi lappal végzett. Ha valakinek elfogy a lapja, a játék hamarabb véget ér.

Minta (`7 3 9`, `5 8 2`, 4 kör):

```text
1. kör: 7 és 5, az elsőé
2. kör: 3 és 8, a másodiké
3. kör: 9 és 2, az elsőé
4. kör: 7 és 8, a másodiké
Lapok: 3 és 3
```

Egyforma lapoknál a sor vége: `döntetlen`.

## Kiindulás
```csharp
Queue<int> first = ReadCards("Az első lapjai: ");
Queue<int> second = ReadCards("A második lapjai: ");
Console.Write("Hány kör? ");
int rounds = int.Parse(Console.ReadLine());

// Ide jön a játék.

static Queue<int> ReadCards(string prompt)
{
    Console.Write(prompt);
    Queue<int> cards = new();
    foreach (string part in Console.ReadLine().Split(' '))
    {
        cards.Enqueue(int.Parse(part));
    }
    return cards;
}
```

## Tippek
- A sor elejéről a `Dequeue()` veszi ki a lapot, és vissza is adja: `int firstCard = first.Dequeue();`. A sor végére az `Enqueue` tesz.
- Egy körben mindkét sorból pontosan egyszer vegyél ki. A győztes két `Enqueue` hívással teszi el a lapokat, döntetlennél nincs `Enqueue`.
- Üres sorból nem lehet kivenni, ezért a ciklusnak három feltétele van: `round <= rounds && first.Count > 0 && second.Count > 0`.

## Megoldás
```csharp
Queue<int> first = ReadCards("Az első lapjai: ");
Queue<int> second = ReadCards("A második lapjai: ");
Console.Write("Hány kör? ");
int rounds = int.Parse(Console.ReadLine());

int round = 1;
while (round <= rounds && first.Count > 0 && second.Count > 0)
{
    int firstCard = first.Dequeue();
    int secondCard = second.Dequeue();
    string result = "döntetlen";
    if (firstCard > secondCard)
    {
        first.Enqueue(firstCard);
        first.Enqueue(secondCard);
        result = "az elsőé";
    }
    else if (secondCard > firstCard)
    {
        second.Enqueue(secondCard);
        second.Enqueue(firstCard);
        result = "a másodiké";
    }
    Console.WriteLine($"{round}. kör: {firstCard} és {secondCard}, {result}");
    round++;
}
Console.WriteLine($"Lapok: {first.Count} és {second.Count}");

static Queue<int> ReadCards(string prompt)
{
    Console.Write(prompt);
    Queue<int> cards = new();
    foreach (string part in Console.ReadLine().Split(' '))
    {
        cards.Enqueue(int.Parse(part));
    }
    return cards;
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['7 3 9', '5 8 2', 4], output: `
  1. kör: 7 és 5, az elsőé
  2. kör: 3 és 8, a másodiké
  3. kör: 9 és 2, az elsőé
  4. kör: 7 és 8, a másodiké
  Lapok: 3 és 3
` });
test('Döntetlen, utána elfogy a lap', { inputs: ['4 6', '4 2', 10], output: `
  1. kör: 4 és 4, döntetlen
  2. kör: 6 és 2, az elsőé
  Lapok: 2 és 0
` });
test('Fordítás', { inputs: ['9 1', '5 3', 6], output: `
  1. kör: 9 és 5, az elsőé
  2. kör: 1 és 3, a másodiké
  3. kör: 9 és 3, az elsőé
  4. kör: 5 és 1, az elsőé
  Lapok: 4 és 0
` });
```

## Tipikus hibák
A lapok rossz sorrendben kerültek vissza. A győztes előbb a saját lapját teszi a sora végére, és csak utána a másikét.
```csharp
Queue<int> first = ReadCards("Az első lapjai: ");
Queue<int> second = ReadCards("A második lapjai: ");
Console.Write("Hány kör? ");
int rounds = int.Parse(Console.ReadLine());

int round = 1;
while (round <= rounds && first.Count > 0 && second.Count > 0)
{
    int firstCard = first.Dequeue();
    int secondCard = second.Dequeue();
    string result = "döntetlen";
    if (firstCard > secondCard)
    {
        first.Enqueue(secondCard);
        first.Enqueue(firstCard);
        result = "az elsőé";
    }
    else if (secondCard > firstCard)
    {
        second.Enqueue(firstCard);
        second.Enqueue(secondCard);
        result = "a másodiké";
    }
    Console.WriteLine($"{round}. kör: {firstCard} és {secondCard}, {result}");
    round++;
}
Console.WriteLine($"Lapok: {first.Count} és {second.Count}");

static Queue<int> ReadCards(string prompt)
{
    Console.Write(prompt);
    Queue<int> cards = new();
    foreach (string part in Console.ReadLine().Split(' '))
    {
        cards.Enqueue(int.Parse(part));
    }
    return cards;
}
```

A győztes csak az ellenfele lapját kapta meg, a sajátja elveszett. A `Dequeue` a saját lapját is kivette, azt is vissza kell tenni.
```csharp
Queue<int> first = ReadCards("Az első lapjai: ");
Queue<int> second = ReadCards("A második lapjai: ");
Console.Write("Hány kör? ");
int rounds = int.Parse(Console.ReadLine());

int round = 1;
while (round <= rounds && first.Count > 0 && second.Count > 0)
{
    int firstCard = first.Dequeue();
    int secondCard = second.Dequeue();
    string result = "döntetlen";
    if (firstCard > secondCard)
    {
        first.Enqueue(secondCard);
        result = "az elsőé";
    }
    else if (secondCard > firstCard)
    {
        second.Enqueue(firstCard);
        result = "a másodiké";
    }
    Console.WriteLine($"{round}. kör: {firstCard} és {secondCard}, {result}");
    round++;
}
Console.WriteLine($"Lapok: {first.Count} és {second.Count}");

static Queue<int> ReadCards(string prompt)
{
    Console.Write(prompt);
    Queue<int> cards = new();
    foreach (string part in Console.ReadLine().Split(' '))
    {
        cards.Enqueue(int.Parse(part));
    }
    return cards;
}
```

A program leállt (`InvalidOperationException`), mert üres sorból akart lapot kivenni. A ciklus csak addig mehet, amíg mindkét játékosnak van lapja.
Minta: `^(?=[\s\S]*Dequeue\(\))(?![\s\S]*Count\s*(>|<|!=|==))`
```csharp
Queue<int> first = ReadCards("Az első lapjai: ");
Queue<int> second = ReadCards("A második lapjai: ");
Console.Write("Hány kör? ");
int rounds = int.Parse(Console.ReadLine());

int round = 1;
while (round <= rounds)
{
    int firstCard = first.Dequeue();
    int secondCard = second.Dequeue();
    string result = "döntetlen";
    if (firstCard > secondCard)
    {
        first.Enqueue(firstCard);
        first.Enqueue(secondCard);
        result = "az elsőé";
    }
    else if (secondCard > firstCard)
    {
        second.Enqueue(secondCard);
        second.Enqueue(firstCard);
        result = "a másodiké";
    }
    Console.WriteLine($"{round}. kör: {firstCard} és {secondCard}, {result}");
    round++;
}
Console.WriteLine($"Lapok: {first.Count} és {second.Count}");

static Queue<int> ReadCards(string prompt)
{
    Console.Write(prompt);
    Queue<int> cards = new();
    foreach (string part in Console.ReadLine().Split(' '))
    {
        cards.Enqueue(int.Parse(part));
    }
    return cards;
}
```

Döntetlennél a második játékos kapta meg a lapokat. Három eset van: nagyobb, kisebb és egyforma, ezért a második vizsgálat is kell: `else if (secondCard > firstCard)`.
```csharp
Queue<int> first = ReadCards("Az első lapjai: ");
Queue<int> second = ReadCards("A második lapjai: ");
Console.Write("Hány kör? ");
int rounds = int.Parse(Console.ReadLine());

int round = 1;
while (round <= rounds && first.Count > 0 && second.Count > 0)
{
    int firstCard = first.Dequeue();
    int secondCard = second.Dequeue();
    string result = "döntetlen";
    if (firstCard > secondCard)
    {
        first.Enqueue(firstCard);
        first.Enqueue(secondCard);
        result = "az elsőé";
    }
    else
    {
        second.Enqueue(secondCard);
        second.Enqueue(firstCard);
        result = "a másodiké";
    }
    Console.WriteLine($"{round}. kör: {firstCard} és {secondCard}, {result}");
    round++;
}
Console.WriteLine($"Lapok: {first.Count} és {second.Count}");

static Queue<int> ReadCards(string prompt)
{
    Console.Write(prompt);
    Queue<int> cards = new();
    foreach (string part in Console.ReadLine().Split(' '))
    {
        cards.Enqueue(int.Parse(part));
    }
    return cards;
}
```

## Megjegyzés
A valódi játékban a lapok sokszor órákig járnak körbe, ezért kell a körök számának korlátja: nem biztos, hogy a játék magától véget ér.
