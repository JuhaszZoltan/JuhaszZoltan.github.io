---
title: Éjszakai busz
chapter: 5.4
level: 2
---
Az éjszakai busz sokszor csak másnap ér célba. Írd meg a `Duration` metódust, amely az indulásból és az érkezésből kiszámolja a menetidőt, és **két értéket ad vissza**: az órákat és a perceket. Mindkét időpontot éjféltől számított percben kapja. Ha az érkezés kisebb szám, mint az indulás, a busz másnap érkezik. A főprogram kész, azon ne változtass.

Minta (`23:40`, `5:15`):

```text
Menetidő: 5 óra 35 perc
```

## Kiindulás
```csharp
Console.Write("Indulás (óó:pp): ");
int departure = ToMinutes(Console.ReadLine());
Console.Write("Érkezés (óó:pp): ");
int arrival = ToMinutes(Console.ReadLine());

(int hours, int minutes) = Duration(departure, arrival);
Console.WriteLine($"Menetidő: {hours} óra {minutes} perc");

static int ToMinutes(string time)
{
    string[] parts = time.Split(':');
    return int.Parse(parts[0]) * 60 + int.Parse(parts[1]);
}

static (int Hours, int Minutes) Duration(int departure, int arrival)
{
    // Ide jön a számolás.
    return (0, 0);
}
```

## Tippek
- Először a teljes menetidőt számold ki percben: érkezés mínusz indulás.
- Ha ez negatív, éjfél is belefért az útba: adj hozzá egy teljes napot, vagyis 24 · 60 percet.
- A percekből az óra `total / 60`, a maradék perc `total % 60`. A kettőt együtt adod vissza: `return (total / 60, total % 60);`.

## Megoldás
```csharp
Console.Write("Indulás (óó:pp): ");
int departure = ToMinutes(Console.ReadLine());
Console.Write("Érkezés (óó:pp): ");
int arrival = ToMinutes(Console.ReadLine());

(int hours, int minutes) = Duration(departure, arrival);
Console.WriteLine($"Menetidő: {hours} óra {minutes} perc");

static int ToMinutes(string time)
{
    string[] parts = time.Split(':');
    return int.Parse(parts[0]) * 60 + int.Parse(parts[1]);
}

static (int Hours, int Minutes) Duration(int departure, int arrival)
{
    const int MinutesPerDay = 24 * 60;

    int total = arrival - departure;
    if (total < 0)
    {
        total += MinutesPerDay;
    }
    return (total / 60, total % 60);
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['23:40', '5:15'], output: 'Menetidő: 5 óra 35 perc' });
test('Még éjfél előtt megérkezik', { inputs: ['20:05', '22:50'], output: 'Menetidő: 2 óra 45 perc' });
test('Pont éjfélkor ér oda', { inputs: ['21:30', '0:00'], output: 'Menetidő: 2 óra 30 perc' });
test('Egy óránál rövidebb út', { inputs: ['23:50', '0:20'], output: 'Menetidő: 0 óra 30 perc' });
```

## Tipikus hibák
Éjfél utáni érkezésnél negatív menetidő jött ki. Ha a különbség negatív, adj hozzá egy teljes napot (1440 percet).
```csharp
Console.Write("Indulás (óó:pp): ");
int departure = ToMinutes(Console.ReadLine());
Console.Write("Érkezés (óó:pp): ");
int arrival = ToMinutes(Console.ReadLine());

(int hours, int minutes) = Duration(departure, arrival);
Console.WriteLine($"Menetidő: {hours} óra {minutes} perc");

static int ToMinutes(string time)
{
    string[] parts = time.Split(':');
    return int.Parse(parts[0]) * 60 + int.Parse(parts[1]);
}

static (int Hours, int Minutes) Duration(int departure, int arrival)
{
    const int MinutesPerDay = 24 * 60;

    int total = arrival - departure;
    return (total / 60, total % 60);
}
```

A két érték felcserélődött. A tuple első helyén az óra áll, a másodikon a perc.
```csharp
Console.Write("Indulás (óó:pp): ");
int departure = ToMinutes(Console.ReadLine());
Console.Write("Érkezés (óó:pp): ");
int arrival = ToMinutes(Console.ReadLine());

(int hours, int minutes) = Duration(departure, arrival);
Console.WriteLine($"Menetidő: {hours} óra {minutes} perc");

static int ToMinutes(string time)
{
    string[] parts = time.Split(':');
    return int.Parse(parts[0]) * 60 + int.Parse(parts[1]);
}

static (int Hours, int Minutes) Duration(int departure, int arrival)
{
    const int MinutesPerDay = 24 * 60;

    int total = arrival - departure;
    if (total < 0)
    {
        total += MinutesPerDay;
    }
    return (total % 60, total / 60);
}
```

Az aznap érkező busz menetideje is egy nappal hosszabb lett. A teljes napot csak akkor add hozzá, ha a különbség negatív.
```csharp
Console.Write("Indulás (óó:pp): ");
int departure = ToMinutes(Console.ReadLine());
Console.Write("Érkezés (óó:pp): ");
int arrival = ToMinutes(Console.ReadLine());

(int hours, int minutes) = Duration(departure, arrival);
Console.WriteLine($"Menetidő: {hours} óra {minutes} perc");

static int ToMinutes(string time)
{
    string[] parts = time.Split(':');
    return int.Parse(parts[0]) * 60 + int.Parse(parts[1]);
}

static (int Hours, int Minutes) Duration(int departure, int arrival)
{
    const int MinutesPerDay = 24 * 60;

    int total = arrival - departure;
    total += MinutesPerDay;
    return (total / 60, total % 60);
}
```

Az óra jó, a perc viszont a teljes menetidő. A maradék percet a `%` adja: `total % 60`.
```csharp
Console.Write("Indulás (óó:pp): ");
int departure = ToMinutes(Console.ReadLine());
Console.Write("Érkezés (óó:pp): ");
int arrival = ToMinutes(Console.ReadLine());

(int hours, int minutes) = Duration(departure, arrival);
Console.WriteLine($"Menetidő: {hours} óra {minutes} perc");

static int ToMinutes(string time)
{
    string[] parts = time.Split(':');
    return int.Parse(parts[0]) * 60 + int.Parse(parts[1]);
}

static (int Hours, int Minutes) Duration(int departure, int arrival)
{
    const int MinutesPerDay = 24 * 60;

    int total = arrival - departure;
    if (total < 0)
    {
        total += MinutesPerDay;
    }
    return (total / 60, total);
}
```

## Megjegyzés
A feltétel el is hagyható: a `(arrival - departure + MinutesPerDay) % MinutesPerDay` mindkét esetben jó. A maradékos osztás itt is „körbefordul”, mint a titkosírásnál (4.9).
