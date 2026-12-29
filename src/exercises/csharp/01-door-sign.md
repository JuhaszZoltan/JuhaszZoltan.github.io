---
title: Ajtótábla
chapter: 1.2
level: 1
---
Kérd be egy **szakkör** nevét, majd a **terem** nevét, és írd ki a két sort, amely az ajtóra kerül.

Minta (`Robotika` és `108-as terem`):

```text
Itt van: Robotika
Hol? 108-as terem, a szakkör neve 8 betű hosszú
```

A második sorban a hossz a szakkör nevének karaktereit jelenti. A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
Console.Write("Szakkör: ");
```

## Tippek
- A begépelt sort a `Console.ReadLine()` adja vissza. Tedd egy `string` változóba.
- Szövegbe változót így írsz: `$"Itt van: {club}"`. A `$` nélkül a kapcsos zárójel is szöveg marad.
- A szöveg hossza: `club.Length`.

## Megoldás
```csharp
Console.Write("Szakkör: ");
string club = Console.ReadLine();
Console.Write("Terem: ");
string room = Console.ReadLine();

Console.WriteLine($"Itt van: {club}");
Console.WriteLine($"Hol? {room}, a szakkör neve {club.Length} betű hosszú");
```

## Ellenőrzés
```js
test('A minta', { inputs: ['Robotika', '108-as terem'], output: `
  Itt van: Robotika
  Hol? 108-as terem, a szakkör neve 8 betű hosszú
` });
test('Másik szakkör', { inputs: ['Sakk', 'könyvtár'], output: `
  Itt van: Sakk
  Hol? könyvtár, a szakkör neve 4 betű hosszú
` });
```

## Tipikus hibák
A kapcsos zárójel is megjelent. A szöveg elől hiányzik a `$` jel.
```csharp
Console.Write("Szakkör: ");
string club = Console.ReadLine();
Console.Write("Terem: ");
string room = Console.ReadLine();

Console.WriteLine("Itt van: {club}");
Console.WriteLine("Hol? {room}, a szakkör neve {club.Length} betű hosszú");
```

A terem nevének hosszát írtad ki, nem a szakkörét.
```csharp
Console.Write("Szakkör: ");
string club = Console.ReadLine();
Console.Write("Terem: ");
string room = Console.ReadLine();

Console.WriteLine($"Itt van: {club}");
Console.WriteLine($"Hol? {room}, a szakkör neve {room.Length} betű hosszú");
```

A két kérdés felcserélődött: előbb a szakkör jön, utána a terem.
```csharp
Console.Write("Szakkör: ");
string room = Console.ReadLine();
Console.Write("Terem: ");
string club = Console.ReadLine();

Console.WriteLine($"Itt van: {club}");
Console.WriteLine($"Hol? {room}, a szakkör neve {club.Length} betű hosszú");
```

## Megjegyzés
A `Length` a szóközt és az írásjelet is számolja, nem csak a betűket.
