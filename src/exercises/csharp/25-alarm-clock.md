---
title: Ébresztőóra
chapter: 10.3
level: 3
---
Egy ébresztőóra csak létező időpontot fogad el: az óra 0 és 23, a perc 0 és 59 közötti. Az ellenőrzés az `Alarm` osztály dolga: rossz adatra a konstruktora dobjon `ArgumentException` kivételt. A főprogram üres sorig kér be időpontokat, és **egy rossz sor után is folytatja**.

Minta (`6:45`, `25:10`, `fél hét`, `21:05`, majd üres sor):

```text
Beállítva: 6:45
Nincs ilyen időpont.
Így írd: óra:perc
Beállítva: 21:05
Ébresztések: 2
```

A „Nincs ilyen időpont.” az osztály szabályát jelzi, az „Így írd: óra:perc” azt, hogy a sorból nem lett két szám. A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
int count = 0;
Console.Write("Időpont (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    string[] parts = line.Split(':');
    Alarm alarm = new(int.Parse(parts[0]), int.Parse(parts[1]));
    Console.WriteLine($"Beállítva: {alarm}");
    count++;

    Console.Write("Időpont (Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Ébresztések: {count}");

class Alarm
{
    public int Hour { get; }
    public int Minute { get; }

    public Alarm(int hour, int minute)
    {
        Hour = hour;
        Minute = minute;
    }

    public override string ToString()
    {
        return $"{Hour}:{Minute:D2}";     // D2: legalább két számjegy, 7:05
    }
}
```

## Tippek
- A szabály a konstruktor elejére kerül: ha az óra vagy a perc rossz, `throw new ArgumentException("…");`.
- A `try` csak egyetlen sor feldolgozását fogja közre, a ciklusmagon **belül**. A következő sor beolvasása maradjon a `try` és a `catch` után.
- Két további kivételre számíts: `FormatException`, ha a darab nem szám, és `IndexOutOfRangeException`, ha nincs kettőspont, ezért nincs második darab.

## Megoldás
```csharp
int count = 0;
Console.Write("Időpont (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    try
    {
        string[] parts = line.Split(':');
        Alarm alarm = new(int.Parse(parts[0]), int.Parse(parts[1]));
        Console.WriteLine($"Beállítva: {alarm}");
        count++;
    }
    catch (ArgumentException)
    {
        Console.WriteLine("Nincs ilyen időpont.");
    }
    catch (FormatException)
    {
        Console.WriteLine("Így írd: óra:perc");
    }
    catch (IndexOutOfRangeException)
    {
        Console.WriteLine("Így írd: óra:perc");
    }

    Console.Write("Időpont (Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Ébresztések: {count}");

class Alarm
{
    public int Hour { get; }
    public int Minute { get; }

    public Alarm(int hour, int minute)
    {
        if (hour < 0 || hour > 23 || minute < 0 || minute > 59)
        {
            throw new ArgumentException("Az óra 0 és 23, a perc 0 és 59 közötti lehet.");
        }
        Hour = hour;
        Minute = minute;
    }

    public override string ToString()
    {
        return $"{Hour}:{Minute:D2}";     // D2: legalább két számjegy, 7:05
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['6:45', '25:10', 'fél hét', '21:05', ''], output: `
  Beállítva: 6:45
  Nincs ilyen időpont.
  Így írd: óra:perc
  Beállítva: 21:05
  Ébresztések: 2
` });
test('Határértékek', { inputs: ['0:00', '23:59', '24:00', '12:60', ''], output: `
  Beállítva: 0:00
  Beállítva: 23:59
  Nincs ilyen időpont.
  Nincs ilyen időpont.
  Ébresztések: 2
` });
test('Hiányos sor', { inputs: ['7', '7:', '7:30', ''], output: `
  Így írd: óra:perc
  Így írd: óra:perc
  Beállítva: 7:30
  Ébresztések: 1
` });
```

## Kikötések
- kell: `throw` | A szabályt az `Alarm` konstruktora őrizze: rossz adatra dobjon kivételt.
- kell: `catch` | A főprogram kapja el a kivételt, és folytassa a következő sorral.

## Tipikus hibák
Az osztály a rossz időpontot is elfogadta. A konstruktor elején vizsgáld meg az adatokat, és rossz értékre dobj `ArgumentException` kivételt.
```csharp
int count = 0;
Console.Write("Időpont (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    try
    {
        string[] parts = line.Split(':');
        Alarm alarm = new(int.Parse(parts[0]), int.Parse(parts[1]));
        Console.WriteLine($"Beállítva: {alarm}");
        count++;
    }
    catch (ArgumentException)
    {
        Console.WriteLine("Nincs ilyen időpont.");
    }
    catch (FormatException)
    {
        Console.WriteLine("Így írd: óra:perc");
    }
    catch (IndexOutOfRangeException)
    {
        Console.WriteLine("Így írd: óra:perc");
    }

    Console.Write("Időpont (Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Ébresztések: {count}");

class Alarm
{
    public int Hour { get; }
    public int Minute { get; }

    public Alarm(int hour, int minute)
    {
        Hour = hour;
        Minute = minute;
    }

    public override string ToString()
    {
        return $"{Hour}:{Minute:D2}";     // D2: legalább két számjegy, 7:05
    }
}
```

A 24:00 vagy a 12:60 átcsúszott. A legnagyobb jó óra a 23, a legnagyobb jó perc az 59.
```csharp
int count = 0;
Console.Write("Időpont (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    try
    {
        string[] parts = line.Split(':');
        Alarm alarm = new(int.Parse(parts[0]), int.Parse(parts[1]));
        Console.WriteLine($"Beállítva: {alarm}");
        count++;
    }
    catch (ArgumentException)
    {
        Console.WriteLine("Nincs ilyen időpont.");
    }
    catch (FormatException)
    {
        Console.WriteLine("Így írd: óra:perc");
    }
    catch (IndexOutOfRangeException)
    {
        Console.WriteLine("Így írd: óra:perc");
    }

    Console.Write("Időpont (Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Ébresztések: {count}");

class Alarm
{
    public int Hour { get; }
    public int Minute { get; }

    public Alarm(int hour, int minute)
    {
        if (hour < 0 || hour > 24 || minute < 0 || minute > 60)
        {
            throw new ArgumentException("Az óra 0 és 23, a perc 0 és 59 közötti lehet.");
        }
        Hour = hour;
        Minute = minute;
    }

    public override string ToString()
    {
        return $"{Hour}:{Minute:D2}";     // D2: legalább két számjegy, 7:05
    }
}
```

Kettőspont nélkül leállt a program: nincs második darab, ezért `IndexOutOfRangeException` keletkezik. Ezt a kivételt is kapd el.
Minta: `^(?=[\s\S]*catch \(FormatException)(?![\s\S]*(IndexOutOfRange|parts\.Length|catch \(Exception|catch\s*\{))[\s\S]*$`
```csharp
int count = 0;
Console.Write("Időpont (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    try
    {
        string[] parts = line.Split(':');
        Alarm alarm = new(int.Parse(parts[0]), int.Parse(parts[1]));
        Console.WriteLine($"Beállítva: {alarm}");
        count++;
    }
    catch (ArgumentException)
    {
        Console.WriteLine("Nincs ilyen időpont.");
    }
    catch (FormatException)
    {
        Console.WriteLine("Így írd: óra:perc");
    }

    Console.Write("Időpont (Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Ébresztések: {count}");

class Alarm
{
    public int Hour { get; }
    public int Minute { get; }

    public Alarm(int hour, int minute)
    {
        if (hour < 0 || hour > 23 || minute < 0 || minute > 59)
        {
            throw new ArgumentException("Az óra 0 és 23, a perc 0 és 59 közötti lehet.");
        }
        Hour = hour;
        Minute = minute;
    }

    public override string ToString()
    {
        return $"{Hour}:{Minute:D2}";     // D2: legalább két számjegy, 7:05
    }
}
```

Minden hibára ugyanaz az üzenet jött. A `catch (Exception)` mindent elkap: a kétféle hibához kétféle `catch` ág kell.
```csharp
int count = 0;
Console.Write("Időpont (Enter: vége): ");
string line = Console.ReadLine();
while (line != "")
{
    try
    {
        string[] parts = line.Split(':');
        Alarm alarm = new(int.Parse(parts[0]), int.Parse(parts[1]));
        Console.WriteLine($"Beállítva: {alarm}");
        count++;
    }
    catch (Exception)
    {
        Console.WriteLine("Így írd: óra:perc");
    }

    Console.Write("Időpont (Enter: vége): ");
    line = Console.ReadLine();
}
Console.WriteLine($"Ébresztések: {count}");

class Alarm
{
    public int Hour { get; }
    public int Minute { get; }

    public Alarm(int hour, int minute)
    {
        if (hour < 0 || hour > 23 || minute < 0 || minute > 59)
        {
            throw new ArgumentException("Az óra 0 és 23, a perc 0 és 59 közötti lehet.");
        }
        Hour = hour;
        Minute = minute;
    }

    public override string ToString()
    {
        return $"{Hour}:{Minute:D2}";     // D2: legalább két számjegy, 7:05
    }
}
```

## Megjegyzés
A szabály az osztályban van, a hibaüzenet a főprogramban. Így az `Alarm` egy másik programban is használható, ahol talán más nyelven vagy máshová kell kiírni a hibát.
