---
title: Kötésminta
chapter: 4.5
level: 3
---
A kötésminta egy sorát betűkkel írják le: `s` a sima, `f` a fordított, `r` a ráhajtás. A `sssffs` röviden: `3s 2f 1s`, vagyis három sima, két fordított, egy sima. Kérj be egy **sort**, és írd ki röviden. A csoportok között egy szóköz legyen. Üres sort nem kell kezelned.

Minta (`sssffs`):

```text
3s 2f 1s
```

A kérdés szövege szabadon választható, az ellenőrzés csak a kiírt sort nézi.

## Kiindulás
```csharp
using System.Text;

Console.Write("Sor: ");
string row = Console.ReadLine();

StringBuilder result = new();
```

## Tippek
- Számold, hány egyforma betű áll egymás után. Hasonlítsd össze a `row[i]` betűt az előzővel, a `row[i - 1]` betűvel.
- Ha a betű más, mint az előző, lezárult egy csoport: fűzd az eredményhez, és a számláló induljon újra 1-ről.
- Az utolsó csoport után nem jön másik betű, ezért azt külön le kell zárni: a ciklus után, vagy úgy, hogy a ciklus egy lépéssel tovább megy (`i <= row.Length`).

## Megoldás
```csharp
using System.Text;

Console.Write("Sor: ");
string row = Console.ReadLine();

StringBuilder result = new();
int count = 1;
for (int i = 1; i < row.Length; i++)
{
    if (row[i] == row[i - 1])
    {
        count++;
    }
    else
    {
        result.Append($"{count}{row[i - 1]} ");
        count = 1;
    }
}
result.Append($"{count}{row[^1]}");
Console.WriteLine(result.ToString());
```

## Ellenőrzés
```js
test('A minta', { inputs: ['sssffs'], output: '3s 2f 1s' });
test('Egyetlen szem', { inputs: ['f'], output: '1f' });
test('Végig ugyanaz', { inputs: ['ssssssssssss'], output: '12s' });
test('Váltakozva', { inputs: ['sfsfrr'], output: '1s 1f 1s 1f 2r' });
```

## Tipikus hibák
Az utolsó csoport kimaradt. A ciklus csak akkor zár le egy csoportot, ha új betű jön, a sor vége után viszont nem jön több.
```csharp
using System.Text;

Console.Write("Sor: ");
string row = Console.ReadLine();

StringBuilder result = new();
int count = 1;
for (int i = 1; i < row.Length; i++)
{
    if (row[i] == row[i - 1])
    {
        count++;
    }
    else
    {
        result.Append($"{count}{row[i - 1]} ");
        count = 1;
    }
}
Console.WriteLine(result.ToString());
```

A számláló nem indult újra: minden csoport hozzáadódott a következőhöz. A csoport lezárása után `count = 1;` kell.
```csharp
using System.Text;

Console.Write("Sor: ");
string row = Console.ReadLine();

StringBuilder result = new();
int count = 1;
for (int i = 1; i < row.Length; i++)
{
    if (row[i] == row[i - 1])
    {
        count++;
    }
    else
    {
        result.Append($"{count}{row[i - 1]} ");
    }
}
result.Append($"{count}{row[^1]}");
Console.WriteLine(result.ToString());
```

Az első csoport után minden darabszám eggyel kevesebb. Az új csoportban már van egy betű, ezért a számláló 1-ről indul, nem 0-ról.
```csharp
using System.Text;

Console.Write("Sor: ");
string row = Console.ReadLine();

StringBuilder result = new();
int count = 1;
for (int i = 1; i < row.Length; i++)
{
    if (row[i] == row[i - 1])
    {
        count++;
    }
    else
    {
        result.Append($"{count}{row[i - 1]} ");
        count = 0;
    }
}
result.Append($"{count}{row[^1]}");
Console.WriteLine(result.ToString());
```

A csoport végén már az új betűt írtad ki. A lezárt csoport betűje az előző: `row[i - 1]`.
```csharp
using System.Text;

Console.Write("Sor: ");
string row = Console.ReadLine();

StringBuilder result = new();
int count = 1;
for (int i = 1; i < row.Length; i++)
{
    if (row[i] == row[i - 1])
    {
        count++;
    }
    else
    {
        result.Append($"{count}{row[i]} ");
        count = 1;
    }
}
result.Append($"{count}{row[^1]}");
Console.WriteLine(result.ToString());
```

## Megjegyzés
Ezt az ötletet futamhossz-kódolásnak hívják, és tömörítésre is használják: egy rajz sok egyforma képpontja helyett elég leírni, hányszor ismétlődik.
