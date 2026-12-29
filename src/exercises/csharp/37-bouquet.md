---
title: Virágcsokor
chapter: 22.2
level: 2
---
Egy virágboltban a `Bouquet` osztály írja le a csokrot: megmondja az árát (`Price`) és a leírását (`Describe`). Kétféle különleges csokor is van, mindkettő a `Bouquet` leszármazottja:

- `WrappedBouquet`: díszcsomagolt, 400 Ft-tal drágább, a leírása végére `, díszcsomagolásban` kerül.
- `DeliveredBouquet`: házhoz viszik, 1500 Ft-tal drágább, a leírása végére `, kiszállítással` kerül.

A leszármazottak **az ős metódusaira építsenek**, ne ismételjék meg a képletet. A `Bouquet` osztályban is át kell írnod valamit, a főprogramban semmit.

Minta (`tulipán`, 7):

```text
7 szál tulipán: 3 150 Ft
7 szál tulipán, díszcsomagolásban: 3 550 Ft
7 szál tulipán, kiszállítással: 4 650 Ft
```

## Kiindulás
```csharp
Console.Write("Milyen virág? ");
string flower = Console.ReadLine();
Console.Write("Hány szál? ");
int stems = int.Parse(Console.ReadLine());

List<Bouquet> bouquets =
[
    new Bouquet(flower, stems),
    new WrappedBouquet(flower, stems),
    new DeliveredBouquet(flower, stems),
];
foreach (Bouquet bouquet in bouquets)
{
    Console.WriteLine($"{bouquet.Describe()}: {bouquet.Price():N0} Ft");
}

class Bouquet
{
    private const int PricePerStem = 450;

    public string Flower { get; }
    public int Stems { get; }

    public Bouquet(string flower, int stems)
    {
        Flower = flower;
        Stems = stems;
    }

    public int Price()
    {
        return Stems * PricePerStem;
    }

    public string Describe()
    {
        return $"{Stems} szál {Flower}";
    }
}

// Ide jön a két leszármazott.
```

## Tippek
- A leszármazott feje és konstruktora: `class WrappedBouquet : Bouquet`, benne `public WrappedBouquet(string flower, int stems) : base(flower, stems)`.
- A lista elemeinek a típusa `Bouquet`. A leszármazott metódusa csak akkor fut le, ha az ősben `virtual`, a leszármazottban `override` áll.
- Az ős metódusát a `base` szóval hívod: `return base.Price() + 400;`, illetve `return base.Describe() + ", díszcsomagolásban";`.

## Megoldás
```csharp
Console.Write("Milyen virág? ");
string flower = Console.ReadLine();
Console.Write("Hány szál? ");
int stems = int.Parse(Console.ReadLine());

List<Bouquet> bouquets =
[
    new Bouquet(flower, stems),
    new WrappedBouquet(flower, stems),
    new DeliveredBouquet(flower, stems),
];
foreach (Bouquet bouquet in bouquets)
{
    Console.WriteLine($"{bouquet.Describe()}: {bouquet.Price():N0} Ft");
}

class Bouquet
{
    private const int PricePerStem = 450;

    public string Flower { get; }
    public int Stems { get; }

    public Bouquet(string flower, int stems)
    {
        Flower = flower;
        Stems = stems;
    }

    public virtual int Price()
    {
        return Stems * PricePerStem;
    }

    public virtual string Describe()
    {
        return $"{Stems} szál {Flower}";
    }
}

class WrappedBouquet : Bouquet
{
    private const int WrappingFee = 400;

    public WrappedBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public override int Price()
    {
        return base.Price() + WrappingFee;
    }

    public override string Describe()
    {
        return base.Describe() + ", díszcsomagolásban";
    }
}

class DeliveredBouquet : Bouquet
{
    private const int DeliveryFee = 1500;

    public DeliveredBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public override int Price()
    {
        return base.Price() + DeliveryFee;
    }

    public override string Describe()
    {
        return base.Describe() + ", kiszállítással";
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: ['tulipán', 7], output: `
  7 szál tulipán: 3 150 Ft
  7 szál tulipán, díszcsomagolásban: 3 550 Ft
  7 szál tulipán, kiszállítással: 4 650 Ft
` });
test('Egyetlen szál', { inputs: ['rózsa', 1], output: `
  1 szál rózsa: 450 Ft
  1 szál rózsa, díszcsomagolásban: 850 Ft
  1 szál rózsa, kiszállítással: 1 950 Ft
` });
```

## Kikötések
- kell: `base.Price(` | A leszármazott az ős árára építsen: `base.Price()`.

## Tipikus hibák
Mindhárom sorban a sima csokor jelent meg. A lista `Bouquet` típusú elemeket tárol: a leszármazott metódusa csak akkor fut le, ha az ősben `virtual`, a leszármazottban `override` áll.
```csharp
Console.Write("Milyen virág? ");
string flower = Console.ReadLine();
Console.Write("Hány szál? ");
int stems = int.Parse(Console.ReadLine());

List<Bouquet> bouquets =
[
    new Bouquet(flower, stems),
    new WrappedBouquet(flower, stems),
    new DeliveredBouquet(flower, stems),
];
foreach (Bouquet bouquet in bouquets)
{
    Console.WriteLine($"{bouquet.Describe()}: {bouquet.Price():N0} Ft");
}

class Bouquet
{
    private const int PricePerStem = 450;

    public string Flower { get; }
    public int Stems { get; }

    public Bouquet(string flower, int stems)
    {
        Flower = flower;
        Stems = stems;
    }

    public int Price()
    {
        return Stems * PricePerStem;
    }

    public string Describe()
    {
        return $"{Stems} szál {Flower}";
    }
}

class WrappedBouquet : Bouquet
{
    private const int WrappingFee = 400;

    public WrappedBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public int Price()
    {
        return base.Price() + WrappingFee;
    }

    public string Describe()
    {
        return base.Describe() + ", díszcsomagolásban";
    }
}

class DeliveredBouquet : Bouquet
{
    private const int DeliveryFee = 1500;

    public DeliveredBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public int Price()
    {
        return base.Price() + DeliveryFee;
    }

    public string Describe()
    {
        return base.Describe() + ", kiszállítással";
    }
}
```

A különleges csokroknál csak a felár jelent meg. A felárat az ős árához kell hozzáadni: `base.Price() + …`.
```csharp
Console.Write("Milyen virág? ");
string flower = Console.ReadLine();
Console.Write("Hány szál? ");
int stems = int.Parse(Console.ReadLine());

List<Bouquet> bouquets =
[
    new Bouquet(flower, stems),
    new WrappedBouquet(flower, stems),
    new DeliveredBouquet(flower, stems),
];
foreach (Bouquet bouquet in bouquets)
{
    Console.WriteLine($"{bouquet.Describe()}: {bouquet.Price():N0} Ft");
}

class Bouquet
{
    private const int PricePerStem = 450;

    public string Flower { get; }
    public int Stems { get; }

    public Bouquet(string flower, int stems)
    {
        Flower = flower;
        Stems = stems;
    }

    public virtual int Price()
    {
        return Stems * PricePerStem;
    }

    public virtual string Describe()
    {
        return $"{Stems} szál {Flower}";
    }
}

class WrappedBouquet : Bouquet
{
    private const int WrappingFee = 400;

    public WrappedBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public override int Price()
    {
        return WrappingFee;
    }

    public override string Describe()
    {
        return base.Describe() + ", díszcsomagolásban";
    }
}

class DeliveredBouquet : Bouquet
{
    private const int DeliveryFee = 1500;

    public DeliveredBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public override int Price()
    {
        return DeliveryFee;
    }

    public override string Describe()
    {
        return base.Describe() + ", kiszállítással";
    }
}
```

Az ár jó, de a leírás elejéről hiányzik a virág. Az ős leírását egészítsd ki: `base.Describe() + …`.
```csharp
Console.Write("Milyen virág? ");
string flower = Console.ReadLine();
Console.Write("Hány szál? ");
int stems = int.Parse(Console.ReadLine());

List<Bouquet> bouquets =
[
    new Bouquet(flower, stems),
    new WrappedBouquet(flower, stems),
    new DeliveredBouquet(flower, stems),
];
foreach (Bouquet bouquet in bouquets)
{
    Console.WriteLine($"{bouquet.Describe()}: {bouquet.Price():N0} Ft");
}

class Bouquet
{
    private const int PricePerStem = 450;

    public string Flower { get; }
    public int Stems { get; }

    public Bouquet(string flower, int stems)
    {
        Flower = flower;
        Stems = stems;
    }

    public virtual int Price()
    {
        return Stems * PricePerStem;
    }

    public virtual string Describe()
    {
        return $"{Stems} szál {Flower}";
    }
}

class WrappedBouquet : Bouquet
{
    private const int WrappingFee = 400;

    public WrappedBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public override int Price()
    {
        return base.Price() + WrappingFee;
    }

    public override string Describe()
    {
        return ", díszcsomagolásban";
    }
}

class DeliveredBouquet : Bouquet
{
    private const int DeliveryFee = 1500;

    public DeliveredBouquet(string flower, int stems) : base(flower, stems)
    {
    }

    public override int Price()
    {
        return base.Price() + DeliveryFee;
    }

    public override string Describe()
    {
        return ", kiszállítással";
    }
}
```

## Megjegyzés
Ha holnap 500 Ft lesz egy szál, elég a `Bouquet` osztályban átírni: a két leszármazott a `base.Price()` miatt magától követi.
