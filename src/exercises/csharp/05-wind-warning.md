---
title: Szélriasztás
chapter: 2.1
level: 2
---
Kérd be a széllökés erősségét km/h-ban (egész szám), és írd ki a riasztás fokozatát:

- 70 alatt: `nincs`
- 70-től, 90 alatt: `sárga`
- 90-től, 120 alatt: `narancs`
- 120-tól: `piros`

Minta (95):

```text
Riasztás: narancs
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
Console.Write("Széllökés (km/h): ");
int speed = int.Parse(Console.ReadLine());
```

## Tippek
- Négy eset van: `if`–`else if` vagy `switch` kifejezés is jó.
- A `switch` kifejezés felülről az első illő sort választja, ezért kezdd a legkisebb határral: `< 70 => "nincs",`.
- A 70 már sárga, tehát az első eset határa `< 70`, nem `<= 70`.

## Megoldás
```csharp
Console.Write("Széllökés (km/h): ");
int speed = int.Parse(Console.ReadLine());

string level = speed switch
{
    < 70 => "nincs",
    < 90 => "sárga",
    < 120 => "narancs",
    _ => "piros"
};
Console.WriteLine($"Riasztás: {level}");
```

## Ellenőrzés
```js
test('A minta: 95', { inputs: [95], output: 'Riasztás: narancs' });
test('69: még nincs', { inputs: [69], output: 'Riasztás: nincs' });
test('70: már sárga', { inputs: [70], output: 'Riasztás: sárga' });
test('90: már narancs', { inputs: [90], output: 'Riasztás: narancs' });
test('119: még narancs', { inputs: [119], output: 'Riasztás: narancs' });
test('120: már piros', { inputs: [120], output: 'Riasztás: piros' });
```

## Tipikus hibák
A határértékeknél téved a program. A „70-től” azt jelenti, hogy a 70 már a következő fokozat: `<` kell, nem `<=`.
```csharp
Console.Write("Széllökés (km/h): ");
int speed = int.Parse(Console.ReadLine());

string level = speed switch
{
    <= 70 => "nincs",
    <= 90 => "sárga",
    <= 120 => "narancs",
    _ => "piros"
};
Console.WriteLine($"Riasztás: {level}");
```

Minden 70 fölötti szélre ugyanaz a fokozat jön ki. Az `else` nélküli `if`-ek mind lefutnak, és a későbbi felülírja a korábbit. `else if` kell.
```csharp
Console.Write("Széllökés (km/h): ");
int speed = int.Parse(Console.ReadLine());

string level = "piros";
if (speed < 70)
{
    level = "nincs";
}
if (speed < 90)
{
    level = "sárga";
}
if (speed < 120)
{
    level = "narancs";
}
Console.WriteLine($"Riasztás: {level}");
```

## Megjegyzés
Elágazásnál mindig a határértékeket próbáld ki: a 69, a 70 és a 71 közül legalább kettőt.
