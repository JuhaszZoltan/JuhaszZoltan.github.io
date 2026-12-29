---
title: Csomaglista
chapter: 15.1
level: 2
---
A `needed.txt` fájlban az áll, mit kell vinni a kirándulásra, a `packed.txt` fájlban az, mi van már a táskában (soronként egy tárgy). Írd ki LINQ halmazművelettel, mi **hiányzik** még, mi **fölösleges**, és hány dolog van már kész a szükségesekből. A tárgyak a fájl sorrendjében, vesszővel elválasztva jöjjenek; ha nincs egy sem, a `semmi` szó álljon ott.

A mellékelt fájlokból ez jön ki:

```text
Hiányzik: térkép, elemlámpa
Fölösleges: társasjáték
Kész: 3 / 5
```

## Fájl: needed.txt
```text
kulacs
térkép
esőkabát
elemlámpa
szendvics
```

## Fájl: packed.txt
```text
szendvics
társasjáték
kulacs
esőkabát
```

## Kiindulás
```csharp
List<string> needed = File.ReadAllLines("needed.txt").ToList();
List<string> packed = File.ReadAllLines("packed.txt").ToList();

static string ToText(List<string> items)
{
    return items.Count == 0 ? "semmi" : string.Join(", ", items);
}
```

## Tippek
- Az `Except` a különbséget adja: azt, ami az első listában megvan, a másodikban nincs.
- A hiányzóknál a szükséges tárgyak listájából indulj ki, a fölöslegeseknél a táskából.
- Ami mindkét listában benne van, azt az `Intersect` adja. A darabszám: `needed.Intersect(packed).Count()`.

## Megoldás
```csharp
List<string> needed = File.ReadAllLines("needed.txt").ToList();
List<string> packed = File.ReadAllLines("packed.txt").ToList();

List<string> missing = needed.Except(packed).ToList();
List<string> extra = packed.Except(needed).ToList();
int ready = needed.Intersect(packed).Count();

Console.WriteLine($"Hiányzik: {ToText(missing)}");
Console.WriteLine($"Fölösleges: {ToText(extra)}");
Console.WriteLine($"Kész: {ready} / {needed.Count}");

static string ToText(List<string> items)
{
    return items.Count == 0 ? "semmi" : string.Join(", ", items);
}
```

## Ellenőrzés
```js
test('A mellékelt fájlok', { output: `
  Hiányzik: térkép, elemlámpa
  Fölösleges: társasjáték
  Kész: 3 / 5
` });
test('Minden megvan', { files: { 'needed.txt': 'kulacs\nsapka\n', 'packed.txt': 'sapka\nkulacs\n' }, output: `
  Hiányzik: semmi
  Fölösleges: semmi
  Kész: 2 / 2
` });
test('Rossz táska', { files: { 'needed.txt': 'kulacs\nsapka\n', 'packed.txt': 'párna\nlepkeháló\n' }, output: `
  Hiányzik: kulacs, sapka
  Fölösleges: párna, lepkeháló
  Kész: 0 / 2
` });
```

## Kikötések
- kell: `.Except(` | A hiányzó és a fölösleges tárgyakhoz az `Except` metódust használd.

## Tipikus hibák
A hiányzó és a fölösleges felcserélődött. Az `Except` abból a listából indul, amelyiken hívod: a `needed.Except(packed)` adja a hiányzókat.
```csharp
List<string> needed = File.ReadAllLines("needed.txt").ToList();
List<string> packed = File.ReadAllLines("packed.txt").ToList();

List<string> missing = packed.Except(needed).ToList();
List<string> extra = needed.Except(packed).ToList();
int ready = needed.Intersect(packed).Count();

Console.WriteLine($"Hiányzik: {ToText(missing)}");
Console.WriteLine($"Fölösleges: {ToText(extra)}");
Console.WriteLine($"Kész: {ready} / {needed.Count}");

static string ToText(List<string> items)
{
    return items.Count == 0 ? "semmi" : string.Join(", ", items);
}
```

A kész tárgyak közé a fölöslegesek is bekerültek. Nem a táska tartalmát kell megszámolni, hanem a két lista közös részét: `Intersect`.
```csharp
List<string> needed = File.ReadAllLines("needed.txt").ToList();
List<string> packed = File.ReadAllLines("packed.txt").ToList();

List<string> missing = needed.Except(packed).ToList();
List<string> extra = packed.Except(needed).ToList();
int ready = packed.Count;

Console.WriteLine($"Hiányzik: {ToText(missing)}");
Console.WriteLine($"Fölösleges: {ToText(extra)}");
Console.WriteLine($"Kész: {ready} / {needed.Count}");

static string ToText(List<string> items)
{
    return items.Count == 0 ? "semmi" : string.Join(", ", items);
}
```

A közös rész helyett az összes különböző tárgyat számoltad meg. Az `Union` az egyesítés, a metszet az `Intersect`.
```csharp
List<string> needed = File.ReadAllLines("needed.txt").ToList();
List<string> packed = File.ReadAllLines("packed.txt").ToList();

List<string> missing = needed.Except(packed).ToList();
List<string> extra = packed.Except(needed).ToList();
int ready = needed.Union(packed).Count();

Console.WriteLine($"Hiányzik: {ToText(missing)}");
Console.WriteLine($"Fölösleges: {ToText(extra)}");
Console.WriteLine($"Kész: {ready} / {needed.Count}");

static string ToText(List<string> items)
{
    return items.Count == 0 ? "semmi" : string.Join(", ", items);
}
```

## Megjegyzés
Ugyanez saját ciklusokkal a 7.2 témája volt. A halmazműveletek az ismétlődéseket is kiszűrik: ha a táskában két egyforma tárgy lenne, az eredményben csak egyszer szerepelne.
