---
title: Öntözőóra
chapter: 2.4
level: 2
---
Az öntözőóra 1 és 60 perc közé állítható. Kérd be a **perceket**, és addig kérdezd újra, amíg jó számot nem kapsz. Minden hibás válasz után írd ki **pirossal**: `1 és 60 közötti egész számot írj!` Percenként 12 liter víz folyik el; a végén írd ki, mennyi fogy.

Minta (ha előbb `0`, aztán `sok`, végül `15` a válasz):

```text
1 és 60 közötti egész számot írj!
1 és 60 közötti egész számot írj!
15 perc: 180 liter
```

Az utolsó sor alapszínű legyen. A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
int minutes;
bool valid;
do
{
    Console.Write("Hány perc? ");
    // Olvasd be a választ, és itt adj értéket a valid változónak!

} while (!valid);
```

## Tippek
- Az `int.TryParse(Console.ReadLine(), out minutes)` nem áll le hibás szövegnél, hanem `false` értéket ad.
- A szám akkor jó, ha átalakítható, **és** legalább 1, **és** legfeljebb 60: a három feltételt `&&` köti össze.
- Színezés: `Console.ForegroundColor = ConsoleColor.Red;`, a kiírás után pedig `Console.ResetColor();`.

## Megoldás
```csharp
int minutes;
bool valid;
do
{
    Console.Write("Hány perc? ");
    valid = int.TryParse(Console.ReadLine(), out minutes) && minutes >= 1 && minutes <= 60;
    if (!valid)
    {
        Console.ForegroundColor = ConsoleColor.Red;
        Console.WriteLine("1 és 60 közötti egész számot írj!");
        Console.ResetColor();
    }
} while (!valid);

Console.WriteLine($"{minutes} perc: {minutes * 12} liter");
```

## Ellenőrzés
```js
test('Elsőre jó', { inputs: [15], output: '15 perc: 180 liter' });
test('A minta', { inputs: [0, 'sok', 15], output: `
  1 és 60 közötti egész számot írj!
  1 és 60 közötti egész számot írj!
  15 perc: 180 liter
` });
test('A határok: 61, majd 60', { inputs: [61, 60], output: `
  1 és 60 közötti egész számot írj!
  60 perc: 720 liter
` });
test('1 perc is lehet', { inputs: [1], output: '1 perc: 12 liter' });
test('A hibaüzenet piros', { inputs: [-3, 2], colors: { 'egész számot írj!': 'red' } });
test('Az utolsó sor nem piros', { inputs: [-3, 2], colors: { '2 perc: 24 liter': 'out' } });
```

## Tipikus hibák
A `sok` szövegnél leállt a program. Az `int.Parse` ilyenkor kivételt dob, az `int.TryParse` nem.
```csharp
int minutes;
bool valid;
do
{
    Console.Write("Hány perc? ");
    minutes = int.Parse(Console.ReadLine());
    valid = minutes >= 1 && minutes <= 60;
    if (!valid)
    {
        Console.ForegroundColor = ConsoleColor.Red;
        Console.WriteLine("1 és 60 közötti egész számot írj!");
        Console.ResetColor();
    }
} while (!valid);

Console.WriteLine($"{minutes} perc: {minutes * 12} liter");
```

A 60 perc még jó, de a programod visszautasítja. `<= 60` kell.
```csharp
int minutes;
bool valid;
do
{
    Console.Write("Hány perc? ");
    valid = int.TryParse(Console.ReadLine(), out minutes) && minutes >= 1 && minutes < 60;
    if (!valid)
    {
        Console.ForegroundColor = ConsoleColor.Red;
        Console.WriteLine("1 és 60 közötti egész számot írj!");
        Console.ResetColor();
    }
} while (!valid);

Console.WriteLine($"{minutes} perc: {minutes * 12} liter");
```

A szín addig marad, amíg vissza nem állítod: a hibaüzenet után hiányzik a `Console.ResetColor();`.
```csharp
int minutes;
bool valid;
do
{
    Console.Write("Hány perc? ");
    valid = int.TryParse(Console.ReadLine(), out minutes) && minutes >= 1 && minutes <= 60;
    if (!valid)
    {
        Console.ForegroundColor = ConsoleColor.Red;
        Console.WriteLine("1 és 60 közötti egész számot írj!");
    }
} while (!valid);

Console.WriteLine($"{minutes} perc: {minutes * 12} liter");
```

A hibaüzenet nem piros. A színt a kiírás **előtt** kell beállítani.
```csharp
int minutes;
bool valid;
do
{
    Console.Write("Hány perc? ");
    valid = int.TryParse(Console.ReadLine(), out minutes) && minutes >= 1 && minutes <= 60;
    if (!valid)
    {
        Console.WriteLine("1 és 60 közötti egész számot írj!");
        Console.ResetColor();
    }
} while (!valid);

Console.WriteLine($"{minutes} perc: {minutes * 12} liter");
```

## Megjegyzés
A `minutes` és a `valid` a ciklus előtt jön létre. Ami a ciklusmagban születik, azt a `while (…)` feltétele már nem látja.
