---
title: Kulacs
chapter: 18.2
level: 2
---
Írd meg a `Bottle` osztályt. A `Capacity` (űrtartalom, milliliterben) csak olvasható, a `Content` (mennyi víz van benne) kívülről olvasható, de **csak az osztály írhatja**. Az új kulacs tele van.

- A `Drink(int amount)` csak akkor vesz ki vizet, ha a mennyiség pozitív, és van benne ennyi. Azt adja vissza, sikerült-e. Rossz kérésnél a kulacs tartalma nem változik.
- A `Refill()` teletölti a kulacsot.

A főprogram kész, azon ne változtass: egy szám ivást, a `t` betű töltést jelent, az üres sor a vége.

Minta (500, majd `300`, `300`, `t`, `450`, üres sor):

```text
Maradt: 200 ml
Ez nem megy.
Tele: 500 ml
Maradt: 50 ml
```

## Kiindulás
```csharp
Console.Write("Űrtartalom (ml): ");
Bottle bottle = new(int.Parse(Console.ReadLine()));

Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
string command = Console.ReadLine();
while (command != "")
{
    if (command == "t")
    {
        bottle.Refill();
        Console.WriteLine($"Tele: {bottle.Content} ml");
    }
    else if (bottle.Drink(int.Parse(command)))
    {
        Console.WriteLine($"Maradt: {bottle.Content} ml");
    }
    else
    {
        Console.WriteLine("Ez nem megy.");
    }
    Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
    command = Console.ReadLine();
}

class Bottle
{
    // Ide jönnek a tulajdonságok, a konstruktor és a két metódus.
}
```

## Tippek
- A kívülről csak olvasható, belülről írható tulajdonság: `public int Content { get; private set; }`.
- A konstruktor csak az űrtartalmat kapja meg, de két dolgot állít be: az új kulacs tele van, vagyis `Content = capacity;`.
- A `Drink` először eldönti, jó-e a kérés: `bool valid = amount > 0 && amount <= Content;`. Csak akkor von le, ha jó, és a végén a `valid` értékét adja vissza.

## Megoldás
```csharp
Console.Write("Űrtartalom (ml): ");
Bottle bottle = new(int.Parse(Console.ReadLine()));

Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
string command = Console.ReadLine();
while (command != "")
{
    if (command == "t")
    {
        bottle.Refill();
        Console.WriteLine($"Tele: {bottle.Content} ml");
    }
    else if (bottle.Drink(int.Parse(command)))
    {
        Console.WriteLine($"Maradt: {bottle.Content} ml");
    }
    else
    {
        Console.WriteLine("Ez nem megy.");
    }
    Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
    command = Console.ReadLine();
}

class Bottle
{
    public int Capacity { get; }
    public int Content { get; private set; }

    public Bottle(int capacity)
    {
        Capacity = capacity;
        Content = capacity;
    }

    public bool Drink(int amount)
    {
        bool valid = amount > 0 && amount <= Content;
        if (valid)
        {
            Content -= amount;
        }
        return valid;
    }

    public void Refill()
    {
        Content = Capacity;
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [500, 300, 300, 't', 450, ''], output: `
  Maradt: 200 ml
  Ez nem megy.
  Tele: 500 ml
  Maradt: 50 ml
` });
test('Az utolsó cseppig', { inputs: [750, 750, 1, ''], output: `
  Maradt: 0 ml
  Ez nem megy.
` });
test('Negatív mennyiség', { inputs: [400, 100, -50, 200, ''], output: `
  Maradt: 300 ml
  Ez nem megy.
  Maradt: 100 ml
` });
test('Töltés tele kulacsnál', { inputs: [600, 't', 't', ''], output: `
  Tele: 600 ml
  Tele: 600 ml
` });
```

## Kikötések
- kell: `private` | A `Content` értékét csak az osztály írhassa, például így: `{ get; private set; }`.

## Tipikus hibák
Az új kulacs üres volt. A konstruktor a `Content` értékét is állítsa be: `Content = capacity;`.
```csharp
Console.Write("Űrtartalom (ml): ");
Bottle bottle = new(int.Parse(Console.ReadLine()));

Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
string command = Console.ReadLine();
while (command != "")
{
    if (command == "t")
    {
        bottle.Refill();
        Console.WriteLine($"Tele: {bottle.Content} ml");
    }
    else if (bottle.Drink(int.Parse(command)))
    {
        Console.WriteLine($"Maradt: {bottle.Content} ml");
    }
    else
    {
        Console.WriteLine("Ez nem megy.");
    }
    Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
    command = Console.ReadLine();
}

class Bottle
{
    public int Capacity { get; }
    public int Content { get; private set; }

    public Bottle(int capacity)
    {
        Capacity = capacity;
    }

    public bool Drink(int amount)
    {
        bool valid = amount > 0 && amount <= Content;
        if (valid)
        {
            Content -= amount;
        }
        return valid;
    }

    public void Refill()
    {
        Content = Capacity;
    }
}
```

Negatív mennyiségnél több víz lett a kulacsban. A jó kérés pozitív is: `amount > 0 && amount <= Content`.
```csharp
Console.Write("Űrtartalom (ml): ");
Bottle bottle = new(int.Parse(Console.ReadLine()));

Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
string command = Console.ReadLine();
while (command != "")
{
    if (command == "t")
    {
        bottle.Refill();
        Console.WriteLine($"Tele: {bottle.Content} ml");
    }
    else if (bottle.Drink(int.Parse(command)))
    {
        Console.WriteLine($"Maradt: {bottle.Content} ml");
    }
    else
    {
        Console.WriteLine("Ez nem megy.");
    }
    Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
    command = Console.ReadLine();
}

class Bottle
{
    public int Capacity { get; }
    public int Content { get; private set; }

    public Bottle(int capacity)
    {
        Capacity = capacity;
        Content = capacity;
    }

    public bool Drink(int amount)
    {
        bool valid = amount <= Content;
        if (valid)
        {
            Content -= amount;
        }
        return valid;
    }

    public void Refill()
    {
        Content = Capacity;
    }
}
```

Az utolsó cseppet nem lehetett meginni. Pontosan annyit is kivehetsz, amennyi benne van: `<=`.
```csharp
Console.Write("Űrtartalom (ml): ");
Bottle bottle = new(int.Parse(Console.ReadLine()));

Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
string command = Console.ReadLine();
while (command != "")
{
    if (command == "t")
    {
        bottle.Refill();
        Console.WriteLine($"Tele: {bottle.Content} ml");
    }
    else if (bottle.Drink(int.Parse(command)))
    {
        Console.WriteLine($"Maradt: {bottle.Content} ml");
    }
    else
    {
        Console.WriteLine("Ez nem megy.");
    }
    Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
    command = Console.ReadLine();
}

class Bottle
{
    public int Capacity { get; }
    public int Content { get; private set; }

    public Bottle(int capacity)
    {
        Capacity = capacity;
        Content = capacity;
    }

    public bool Drink(int amount)
    {
        bool valid = amount > 0 && amount < Content;
        if (valid)
        {
            Content -= amount;
        }
        return valid;
    }

    public void Refill()
    {
        Content = Capacity;
    }
}
```

A töltés hozzáadta az űrtartalmat a meglévő vízhez, így a kulacs túltelt. A `Refill` után a tartalom maga az űrtartalom: `Content = Capacity;`.
```csharp
Console.Write("Űrtartalom (ml): ");
Bottle bottle = new(int.Parse(Console.ReadLine()));

Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
string command = Console.ReadLine();
while (command != "")
{
    if (command == "t")
    {
        bottle.Refill();
        Console.WriteLine($"Tele: {bottle.Content} ml");
    }
    else if (bottle.Drink(int.Parse(command)))
    {
        Console.WriteLine($"Maradt: {bottle.Content} ml");
    }
    else
    {
        Console.WriteLine("Ez nem megy.");
    }
    Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
    command = Console.ReadLine();
}

class Bottle
{
    public int Capacity { get; }
    public int Content { get; private set; }

    public Bottle(int capacity)
    {
        Capacity = capacity;
        Content = capacity;
    }

    public bool Drink(int amount)
    {
        bool valid = amount > 0 && amount <= Content;
        if (valid)
        {
            Content -= amount;
        }
        return valid;
    }

    public void Refill()
    {
        Content += Capacity;
    }
}
```

A rossz kérés is csökkentette a tartalmat. A levonás az `if (valid)` ágba való.
```csharp
Console.Write("Űrtartalom (ml): ");
Bottle bottle = new(int.Parse(Console.ReadLine()));

Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
string command = Console.ReadLine();
while (command != "")
{
    if (command == "t")
    {
        bottle.Refill();
        Console.WriteLine($"Tele: {bottle.Content} ml");
    }
    else if (bottle.Drink(int.Parse(command)))
    {
        Console.WriteLine($"Maradt: {bottle.Content} ml");
    }
    else
    {
        Console.WriteLine("Ez nem megy.");
    }
    Console.Write("Mennyit iszol (t: töltés, Enter: vége)? ");
    command = Console.ReadLine();
}

class Bottle
{
    public int Capacity { get; }
    public int Content { get; private set; }

    public Bottle(int capacity)
    {
        Capacity = capacity;
        Content = capacity;
    }

    public bool Drink(int amount)
    {
        bool valid = amount > 0 && amount <= Content;
        Content -= amount;
        return valid;
    }

    public void Refill()
    {
        Content = Capacity;
    }
}
```

## Megjegyzés
A `private set` miatt a főprogramban a `bottle.Content = 9999;` sor le sem fordul. A szabályt így egyetlen helyen, a `Drink` metódusban kell betartani.
