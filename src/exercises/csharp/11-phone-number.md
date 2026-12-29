---
title: Telefonszám
chapter: 4.2
level: 2
---
A mobilszámokat sokféleképpen írják: `06305550142`, `06-30/555-0142`, `+36 30 555 0142`. Kérj be egy magyar **mobilszámot**, és írd ki mindig ugyanabban a formában. A számjegyeken kívül szóköz, kötőjel, perjel és az elején `+` lehet benne. Hibás számot nem kell kezelned.

Minta (`06-30/555-0142`):

```text
+36 30 555 0142
```

A kérdés szövege szabadon választható, az ellenőrzés csak a kiírt sort nézi.

## Kiindulás
```csharp
Console.Write("Mobilszám: ");
string number = Console.ReadLine();
```

## Tippek
- Először tisztítsd meg a szöveget, hogy csak számjegyek maradjanak: a `Replace("-", "")` minden kötőjelet töröl.
- A `Replace` nem a változót írja át, hanem új szöveget ad vissza. Az eredményét tedd vissza a változóba: `number = number.Replace("-", "");`.
- A szám eleje `06` vagy `36`, a lényeg az utolsó kilenc számjegy: `number[^9..]`. Ezt vágd három részre: `[..2]`, `[2..5]`, `[5..]`.

## Megoldás
```csharp
Console.Write("Mobilszám: ");
string number = Console.ReadLine();

number = number.Replace(" ", "").Replace("-", "").Replace("/", "").Replace("+", "");
string digits = number[^9..];
Console.WriteLine($"+36 {digits[..2]} {digits[2..5]} {digits[5..]}");
```

## Ellenőrzés
```js
test('A minta', { inputs: ['06-30/555-0142'], output: '+36 30 555 0142' });
test('Egybeírva', { inputs: ['06205550199'], output: '+36 20 555 0199' });
test('Nemzetközi alak', { inputs: ['+36 70 555 0107'], output: '+36 70 555 0107' });
test('Szokatlan tagolás', { inputs: ['06 31 55 50 163'], output: '+36 31 555 0163' });
```

## Tipikus hibák
A tisztítás eredménye elveszett. A `Replace` új szöveget ad vissza, az eredeti nem változik: `number = number.Replace(…);`.
```csharp
Console.Write("Mobilszám: ");
string number = Console.ReadLine();

number.Replace(" ", "").Replace("-", "").Replace("/", "").Replace("+", "");
string digits = number[^9..];
Console.WriteLine($"+36 {digits[..2]} {digits[2..5]} {digits[5..]}");
```

Az elején álló `06` vagy `36` is benne maradt, ezért minden elcsúszott. Csak az utolsó kilenc számjegy kell: `number[^9..]`.
```csharp
Console.Write("Mobilszám: ");
string number = Console.ReadLine();

number = number.Replace(" ", "").Replace("-", "").Replace("/", "").Replace("+", "");
string digits = number;
Console.WriteLine($"+36 {digits[..2]} {digits[2..5]} {digits[5..]}");
```

A középső rész csak két számjegy lett. A tartomány vége már nincs benne: a 2., 3. és 4. indexű karakterhez `[2..5]` kell.
```csharp
Console.Write("Mobilszám: ");
string number = Console.ReadLine();

number = number.Replace(" ", "").Replace("-", "").Replace("/", "").Replace("+", "");
string digits = number[^9..];
Console.WriteLine($"+36 {digits[..2]} {digits[2..4]} {digits[4..]}");
```

A perjelet nem törölted, ezért az is a számjegyek közé került. A `Replace("/", "")` is kell.
```csharp
Console.Write("Mobilszám: ");
string number = Console.ReadLine();

number = number.Replace(" ", "").Replace("-", "").Replace("+", "");
string digits = number[^9..];
Console.WriteLine($"+36 {digits[..2]} {digits[2..5]} {digits[5..]}");
```

## Megjegyzés
Hátulról számolva nem kellett külön kezelned a `06` és a `+36` kezdetet. Ha egy szöveg eleje változó, a vége viszont mindig egyforma, a `^` jeles index a legegyszerűbb.
