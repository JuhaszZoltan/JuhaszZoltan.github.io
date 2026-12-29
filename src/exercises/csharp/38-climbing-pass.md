---
title: Melyik bérlet éri meg?
chapter: 23.2
level: 3
---
Egy falmászóterembe háromféleképpen lehet bejutni. A program bekéri, **hányszor** mész egy hónapban, kiírja mindhárom lehetőség költségét, és azt, melyik a legolcsóbb (egyenlőségnél a listában előbb álló).

- `SingleTicket`, a neve `napijegy`: alkalmanként 2500 Ft.
- `PunchCard`, a neve `tízalkalmas`: 19 000 Ft, és tízszer lehet bemenni vele. A tizenegyedik alkalomhoz már új kell.
- `MonthlyPass`, a neve `havibérlet`: 24 000 Ft, akárhányszor.

Az `Entry` absztrakt osztály és a főprogram kész, a három leszármazottat te írod.

Minta (8):

```text
napijegy: 20 000 Ft
tízalkalmas: 19 000 Ft
havibérlet: 24 000 Ft
A legolcsóbb: tízalkalmas
```

## Kiindulás
```csharp
Console.Write("Hányszor mész egy hónapban? ");
int visits = int.Parse(Console.ReadLine());

List<Entry> entries = [new SingleTicket(), new PunchCard(), new MonthlyPass()];
foreach (Entry entry in entries)
{
    Console.WriteLine($"{entry.Name}: {entry.Cost(visits):N0} Ft");
}
Entry cheapest = entries.MinBy(e => e.Cost(visits));
Console.WriteLine($"A legolcsóbb: {cheapest.Name}");

abstract class Entry
{
    public abstract string Name { get; }
    public abstract int Cost(int visits);
}

// Ide jön a három leszármazott.
```

## Tippek
- Egy leszármazott váza: `class SingleTicket : Entry`, benne `public override string Name => "napijegy";` és a `Cost` felülírása.
- A leszármazottnak **minden** absztrakt tagot meg kell írnia, különben nem fordul le a program.
- A tízalkalmasból a megkezdett tizedek számítanak: `(int)Math.Ceiling(visits / 10.0)` darab kell belőle.

## Megoldás
```csharp
Console.Write("Hányszor mész egy hónapban? ");
int visits = int.Parse(Console.ReadLine());

List<Entry> entries = [new SingleTicket(), new PunchCard(), new MonthlyPass()];
foreach (Entry entry in entries)
{
    Console.WriteLine($"{entry.Name}: {entry.Cost(visits):N0} Ft");
}
Entry cheapest = entries.MinBy(e => e.Cost(visits));
Console.WriteLine($"A legolcsóbb: {cheapest.Name}");

abstract class Entry
{
    public abstract string Name { get; }
    public abstract int Cost(int visits);
}

class SingleTicket : Entry
{
    public override string Name => "napijegy";

    public override int Cost(int visits)
    {
        return visits * 2500;
    }
}

class PunchCard : Entry
{
    public override string Name => "tízalkalmas";

    public override int Cost(int visits)
    {
        int cards = (int)Math.Ceiling(visits / 10.0);
        return cards * 19_000;
    }
}

class MonthlyPass : Entry
{
    public override string Name => "havibérlet";

    public override int Cost(int visits)
    {
        return 24_000;
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [8], output: `
  napijegy: 20 000 Ft
  tízalkalmas: 19 000 Ft
  havibérlet: 24 000 Ft
  A legolcsóbb: tízalkalmas
` });
test('Ritkán jár', { inputs: [2], output: `
  napijegy: 5 000 Ft
  tízalkalmas: 19 000 Ft
  havibérlet: 24 000 Ft
  A legolcsóbb: napijegy
` });
test('Pontosan tízszer', { inputs: [10], output: `
  napijegy: 25 000 Ft
  tízalkalmas: 19 000 Ft
  havibérlet: 24 000 Ft
  A legolcsóbb: tízalkalmas
` });
test('Tizenegyszer', { inputs: [11], output: `
  napijegy: 27 500 Ft
  tízalkalmas: 38 000 Ft
  havibérlet: 24 000 Ft
  A legolcsóbb: havibérlet
` });
```

## Tipikus hibák
A tízalkalmas ára 8 alkalomnál 0 Ft lett. Két egész szám osztása lefelé kerekít, itt viszont a megkezdett kártya is számít: `Math.Ceiling(visits / 10.0)`.
```csharp
Console.Write("Hányszor mész egy hónapban? ");
int visits = int.Parse(Console.ReadLine());

List<Entry> entries = [new SingleTicket(), new PunchCard(), new MonthlyPass()];
foreach (Entry entry in entries)
{
    Console.WriteLine($"{entry.Name}: {entry.Cost(visits):N0} Ft");
}
Entry cheapest = entries.MinBy(e => e.Cost(visits));
Console.WriteLine($"A legolcsóbb: {cheapest.Name}");

abstract class Entry
{
    public abstract string Name { get; }
    public abstract int Cost(int visits);
}

class SingleTicket : Entry
{
    public override string Name => "napijegy";

    public override int Cost(int visits)
    {
        return visits * 2500;
    }
}

class PunchCard : Entry
{
    public override string Name => "tízalkalmas";

    public override int Cost(int visits)
    {
        int cards = visits / 10;
        return cards * 19_000;
    }
}

class MonthlyPass : Entry
{
    public override string Name => "havibérlet";

    public override int Cost(int visits)
    {
        return 24_000;
    }
}
```

A tízalkalmasnál alkalmanként 1900 Ft-tal számoltál. A kártyát egyben kell megvenni, akkor is, ha nem használod fel mind a tíz alkalmat.
```csharp
Console.Write("Hányszor mész egy hónapban? ");
int visits = int.Parse(Console.ReadLine());

List<Entry> entries = [new SingleTicket(), new PunchCard(), new MonthlyPass()];
foreach (Entry entry in entries)
{
    Console.WriteLine($"{entry.Name}: {entry.Cost(visits):N0} Ft");
}
Entry cheapest = entries.MinBy(e => e.Cost(visits));
Console.WriteLine($"A legolcsóbb: {cheapest.Name}");

abstract class Entry
{
    public abstract string Name { get; }
    public abstract int Cost(int visits);
}

class SingleTicket : Entry
{
    public override string Name => "napijegy";

    public override int Cost(int visits)
    {
        return visits * 2500;
    }
}

class PunchCard : Entry
{
    public override string Name => "tízalkalmas";

    public override int Cost(int visits)
    {
        return visits * 1_900;
    }
}

class MonthlyPass : Entry
{
    public override string Name => "havibérlet";

    public override int Cost(int visits)
    {
        return 24_000;
    }
}
```

Pontosan tíz alkalomhoz még elég egy kártya. A `visits / 10 + 1` ilyenkor már kettőt számol, a `Math.Ceiling` helyesen egyet.
```csharp
Console.Write("Hányszor mész egy hónapban? ");
int visits = int.Parse(Console.ReadLine());

List<Entry> entries = [new SingleTicket(), new PunchCard(), new MonthlyPass()];
foreach (Entry entry in entries)
{
    Console.WriteLine($"{entry.Name}: {entry.Cost(visits):N0} Ft");
}
Entry cheapest = entries.MinBy(e => e.Cost(visits));
Console.WriteLine($"A legolcsóbb: {cheapest.Name}");

abstract class Entry
{
    public abstract string Name { get; }
    public abstract int Cost(int visits);
}

class SingleTicket : Entry
{
    public override string Name => "napijegy";

    public override int Cost(int visits)
    {
        return visits * 2500;
    }
}

class PunchCard : Entry
{
    public override string Name => "tízalkalmas";

    public override int Cost(int visits)
    {
        int cards = visits / 10 + 1;
        return cards * 19_000;
    }
}

class MonthlyPass : Entry
{
    public override string Name => "havibérlet";

    public override int Cost(int visits)
    {
        return 24_000;
    }
}
```

A tízalkalmas mindig egyetlen kártyába került. A tizenegyedik alkalomhoz már új kell, ezért az ár az alkalmak számától függ.
```csharp
Console.Write("Hányszor mész egy hónapban? ");
int visits = int.Parse(Console.ReadLine());

List<Entry> entries = [new SingleTicket(), new PunchCard(), new MonthlyPass()];
foreach (Entry entry in entries)
{
    Console.WriteLine($"{entry.Name}: {entry.Cost(visits):N0} Ft");
}
Entry cheapest = entries.MinBy(e => e.Cost(visits));
Console.WriteLine($"A legolcsóbb: {cheapest.Name}");

abstract class Entry
{
    public abstract string Name { get; }
    public abstract int Cost(int visits);
}

class SingleTicket : Entry
{
    public override string Name => "napijegy";

    public override int Cost(int visits)
    {
        return visits * 2500;
    }
}

class PunchCard : Entry
{
    public override string Name => "tízalkalmas";

    public override int Cost(int visits)
    {
        return 19_000;
    }
}

class MonthlyPass : Entry
{
    public override string Name => "havibérlet";

    public override int Cost(int visits)
    {
        return 24_000;
    }
}
```

## Megjegyzés
A főprogram nem tudja, melyik lehetőség hogyan számol, csak annyit, hogy mindegyiknek van `Cost` metódusa. Egy negyedik bérlethez elég egy új osztály és egy új elem a listában.
