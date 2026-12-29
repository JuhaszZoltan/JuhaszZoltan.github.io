---
title: Meghívók
chapter: 9.6
level: 2
---
A `guests.txt` fájlban a kerti buli vendégei vannak, soronként egy név. Néhány sor üresen maradt, ezeket hagyd ki. Készíts belőle `invitations.txt` fájlt, amelyben minden vendégnek egy sor jut. A képernyőre csak a meghívók száma kerüljön.

Az `invitations.txt` tartalma a mellékelt fájlból:

```text
Kedves Bogi! Szombaton délután várunk a kertben.
Kedves Kende! Szombaton délután várunk a kertben.
Kedves Vilma! Szombaton délután várunk a kertben.
```

A képernyőn:

```text
Kész: 3 meghívó
```

Mindkét fájl a program mellett van, elég a nevük.

## Fájl: guests.txt
```text
Bogi

Kende
Vilma
```

## Kiindulás
```csharp
string[] names = File.ReadAllLines("guests.txt");
```

## Tippek
- Az írás: `using StreamWriter writer = new("invitations.txt");`, utána a `writer.WriteLine(…)` ugyanúgy működik, mint a konzolé.
- A fájlt a ciklus **előtt** nyisd meg, egyszer. A ciklusban csak írj bele.
- Az üres sort feltétellel hagyd ki: `if (name != "")`. Számlálót is csak ezen belül növelj.

## Megoldás
```csharp
string[] names = File.ReadAllLines("guests.txt");

int count = 0;
using StreamWriter writer = new("invitations.txt");
foreach (string name in names)
{
    if (name != "")
    {
        writer.WriteLine($"Kedves {name}! Szombaton délután várunk a kertben.");
        count++;
    }
}
Console.WriteLine($"Kész: {count} meghívó");
```

## Ellenőrzés
```js
test('A mellékelt fájl', { output: 'Kész: 3 meghívó', written: { 'invitations.txt': 'Kedves Bogi! Szombaton délután várunk a kertben.\nKedves Kende! Szombaton délután várunk a kertben.\nKedves Vilma! Szombaton délután várunk a kertben.\n' } });
test('Egyetlen vendég', { files: { 'guests.txt': '\nZille\n\n' }, output: 'Kész: 1 meghívó', written: { 'invitations.txt': 'Kedves Zille! Szombaton délután várunk a kertben.\n' } });
```

## Tipikus hibák
A fájl üres maradt. A `StreamWriter` csak a bezáráskor írja ki biztosan az összes sort: tedd elé a `using` szót.
```csharp
string[] names = File.ReadAllLines("guests.txt");

int count = 0;
StreamWriter writer = new("invitations.txt");
foreach (string name in names)
{
    if (name != "")
    {
        writer.WriteLine($"Kedves {name}! Szombaton délután várunk a kertben.");
        count++;
    }
}
Console.WriteLine($"Kész: {count} meghívó");
```

Csak az utolsó meghívó maradt meg. A fájlt minden körben újra megnyitottad, és ez mindig törli az addigi tartalmát. A megnyitás a ciklus elé való.
```csharp
string[] names = File.ReadAllLines("guests.txt");

int count = 0;
foreach (string name in names)
{
    if (name != "")
    {
        using StreamWriter writer = new("invitations.txt");
        writer.WriteLine($"Kedves {name}! Szombaton délután várunk a kertben.");
        count++;
    }
}
Console.WriteLine($"Kész: {count} meghívó");
```

Az üres sorok is beleszámítottak. Az írás és a számlálás is az `if (name != "")` ágba való, hogy csak a neves sorokra fusson le.
```csharp
string[] names = File.ReadAllLines("guests.txt");

int count = 0;
using StreamWriter writer = new("invitations.txt");
foreach (string name in names)
{
    if (name != null)
    {
        writer.WriteLine($"Kedves {name}! Szombaton délután várunk a kertben.");
        count++;
    }
}
Console.WriteLine($"Kész: {count} meghívó");
```

## Megjegyzés
A `using` akkor is bezárja a fájlt, ha közben hiba történik. Enélkül előfordul, hogy a program látszólag jól fut, a fájl vége mégis hiányzik.
