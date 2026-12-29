---
title: Hőségnapok
chapter: 3.1
level: 2
---
Egy hét legmagasabb hőmérsékletei tömbben vannak. Kérj be egy **határt** (egész szám), és sorold fel azokat a napokat, amelyeken a hőmérséklet elérte vagy meghaladta. A végén írd ki a számukat.

Minta (33):

```text
3. nap: 34 fok
4. nap: 36 fok
5. nap: 33 fok
Összesen: 3 nap
```

A napok számozása 1-gyel kezdődik. A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
int[] highs = [29, 31, 34, 36, 33, 27, 30];

Console.Write("Határ (fok): ");
int limit = int.Parse(Console.ReadLine());
```

## Tippek
- A sorszám is kell, ezért `for` ciklussal menj végig a tömbön, ne `foreach`-csel.
- Az első index 0, az utolsó `highs.Length - 1`, a feltétel tehát `i < highs.Length`.
- A nap sorszáma eggyel több az indexnél: `{i + 1}. nap`.

## Megoldás
```csharp
int[] highs = [29, 31, 34, 36, 33, 27, 30];

Console.Write("Határ (fok): ");
int limit = int.Parse(Console.ReadLine());

int count = 0;
for (int i = 0; i < highs.Length; i++)
{
    if (highs[i] >= limit)
    {
        Console.WriteLine($"{i + 1}. nap: {highs[i]} fok");
        count++;
    }
}
Console.WriteLine($"Összesen: {count} nap");
```

## Ellenőrzés
```js
test('A minta', { inputs: [33], output: `
  3. nap: 34 fok
  4. nap: 36 fok
  5. nap: 33 fok
  Összesen: 3 nap
` });
test('Nincs ilyen nap', { inputs: [40], output: 'Összesen: 0 nap' });
test('Az első és az utolsó nap is számít', { inputs: [29], output: `
  1. nap: 29 fok
  2. nap: 31 fok
  3. nap: 34 fok
  4. nap: 36 fok
  5. nap: 33 fok
  7. nap: 30 fok
  Összesen: 6 nap
` });
```

## Tipikus hibák
Eggyel túlmentél a tömb végén. Hét elemnél az utolsó index 6: a feltétel `i < highs.Length`, nem `<=`.
Minta: `<=\s*highs\.Length(?!\s*-)`
```csharp
int[] highs = [29, 31, 34, 36, 33, 27, 30];

Console.Write("Határ (fok): ");
int limit = int.Parse(Console.ReadLine());

int count = 0;
for (int i = 0; i <= highs.Length; i++)
{
    if (highs[i] >= limit)
    {
        Console.WriteLine($"{i + 1}. nap: {highs[i]} fok");
        count++;
    }
}
Console.WriteLine($"Összesen: {count} nap");
```

A napok sorszáma eggyel kevesebb a kelleténél. A tömb indexe 0-ról indul, a számozás 1-ről: `i + 1`.
```csharp
int[] highs = [29, 31, 34, 36, 33, 27, 30];

Console.Write("Határ (fok): ");
int limit = int.Parse(Console.ReadLine());

int count = 0;
for (int i = 0; i < highs.Length; i++)
{
    if (highs[i] >= limit)
    {
        Console.WriteLine($"{i}. nap: {highs[i]} fok");
        count++;
    }
}
Console.WriteLine($"Összesen: {count} nap");
```

Kimaradt az első nap: a ciklusnak a 0. indexről kell indulnia.
```csharp
int[] highs = [29, 31, 34, 36, 33, 27, 30];

Console.Write("Határ (fok): ");
int limit = int.Parse(Console.ReadLine());

int count = 0;
for (int i = 1; i < highs.Length; i++)
{
    if (highs[i] >= limit)
    {
        Console.WriteLine($"{i + 1}. nap: {highs[i]} fok");
        count++;
    }
}
Console.WriteLine($"Összesen: {count} nap");
```

A határral egyenlő nap kimaradt. Az „elérte vagy meghaladta” jele: `>=`.
```csharp
int[] highs = [29, 31, 34, 36, 33, 27, 30];

Console.Write("Határ (fok): ");
int limit = int.Parse(Console.ReadLine());

int count = 0;
for (int i = 0; i < highs.Length; i++)
{
    if (highs[i] > limit)
    {
        Console.WriteLine($"{i + 1}. nap: {highs[i]} fok");
        count++;
    }
}
Console.WriteLine($"Összesen: {count} nap");
```

## Megjegyzés
Ha csak az értékek kellenének, a `foreach` rövidebb volna. A sorszám miatt jó itt a `for`.
