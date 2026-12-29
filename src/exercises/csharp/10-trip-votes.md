---
title: Szavazás
chapter: 3.7
level: 3
---
Az osztály arról szavaz, hová menjen kirándulni. Kérj be **úti célokat** üres sorig, és számold meg egy szótárban, melyik hány szavazatot kapott. Járd be a szótárat, és írd ki őket, végül a szavazatok számát.

Minta (`Tihany`, `Eger`, `Tihany`, majd üres sor):

```text
Tihany: 2
Eger: 1
Összesen: 3 szavazat
```

A kérdések szövege szabadon választható, az ellenőrzés csak a kiírt sorokat nézi.

## Kiindulás
```csharp
Dictionary<string, int> votes = [];
```

## Tippek
- Olvass be egy sort a ciklus előtt, és a ciklusmag végén a következőt: `while (place != "")`.
- Ha a cél még nincs a szótárban (`votes.ContainsKey(place)`), 1-gyel kerül bele, különben eggyel nő: `votes[place]++`.
- A szótár bejárása: `foreach (KeyValuePair<string, int> item in votes)`, benne `item.Key` és `item.Value`.

## Megoldás
```csharp
Dictionary<string, int> votes = [];
int total = 0;

Console.Write("Hová menjünk (Enter: vége)? ");
string place = Console.ReadLine();
while (place != "")
{
    if (votes.ContainsKey(place))
    {
        votes[place]++;
    }
    else
    {
        votes[place] = 1;
    }
    total++;
    Console.Write("Hová menjünk (Enter: vége)? ");
    place = Console.ReadLine();
}

foreach (KeyValuePair<string, int> item in votes)
{
    Console.WriteLine($"{item.Key}: {item.Value}");
}
Console.WriteLine($"Összesen: {total} szavazat");
```

## Ellenőrzés
```js
test('A minta', { inputs: ['Tihany', 'Eger', 'Tihany', ''], output: `
  Tihany: 2
  Eger: 1
  Összesen: 3 szavazat
` });
test('Senki nem szavazott', { inputs: [''], output: 'Összesen: 0 szavazat' });
test('Hat szavazat', { inputs: ['Pécs', 'Pécs', 'Sopron', 'Pécs', 'Aggtelek', 'Sopron', ''], output: `
  Pécs: 3
  Sopron: 2
  Aggtelek: 1
  Összesen: 6 szavazat
` });
```

## Kikötések
- kell: `Dictionary` | Szótárral oldd meg: `Dictionary<string, int>`.

## Tipikus hibák
Olyan kulcsot olvasol a szótárból, amely még nincs benne, ezért leáll a program. Az első szavazatnál `votes[place] = 1` kell.
Minta: `^(?![\s\S]*(ContainsKey|TryGetValue|TryAdd|GetValueOrDefault))[\s\S]*\]\s*(\+\+|\+= 1)`
```csharp
Dictionary<string, int> votes = [];
int total = 0;

Console.Write("Hová menjünk (Enter: vége)? ");
string place = Console.ReadLine();
while (place != "")
{
    votes[place]++;
    total++;
    Console.Write("Hová menjünk (Enter: vége)? ");
    place = Console.ReadLine();
}

foreach (KeyValuePair<string, int> item in votes)
{
    Console.WriteLine($"{item.Key}: {item.Value}");
}
Console.WriteLine($"Összesen: {total} szavazat");
```

Az ugyanarra a célra adott második szavazatnál megállt a program: az `Add` csak új kulcsot tud felvenni. Ha a cél már benne van, az értékét növeld.
Minta: `^(?![\s\S]*ContainsKey)[\s\S]*\.Add\(`
```csharp
Dictionary<string, int> votes = [];
int total = 0;

Console.Write("Hová menjünk (Enter: vége)? ");
string place = Console.ReadLine();
while (place != "")
{
    votes.Add(place, 1);
    total++;
    Console.Write("Hová menjünk (Enter: vége)? ");
    place = Console.ReadLine();
}

foreach (KeyValuePair<string, int> item in votes)
{
    Console.WriteLine($"{item.Key}: {item.Value}");
}
Console.WriteLine($"Összesen: {total} szavazat");
```

Az utolsó sorban a különböző célok számát írtad ki, nem a szavazatokét. A `votes.Count` a kulcsokat számolja.
```csharp
Dictionary<string, int> votes = [];
int total = 0;

Console.Write("Hová menjünk (Enter: vége)? ");
string place = Console.ReadLine();
while (place != "")
{
    if (votes.ContainsKey(place))
    {
        votes[place]++;
    }
    else
    {
        votes[place] = 1;
    }
    total++;
    Console.Write("Hová menjünk (Enter: vége)? ");
    place = Console.ReadLine();
}

foreach (KeyValuePair<string, int> item in votes)
{
    Console.WriteLine($"{item.Key}: {item.Value}");
}
Console.WriteLine($"Összesen: {votes.Count} szavazat");
```

Minden első szavazat elveszett. Új célnál a kezdőérték 1, nem 0.
```csharp
Dictionary<string, int> votes = [];
int total = 0;

Console.Write("Hová menjünk (Enter: vége)? ");
string place = Console.ReadLine();
while (place != "")
{
    if (votes.ContainsKey(place))
    {
        votes[place]++;
    }
    else
    {
        votes[place] = 0;
    }
    total++;
    Console.Write("Hová menjünk (Enter: vége)? ");
    place = Console.ReadLine();
}

foreach (KeyValuePair<string, int> item in votes)
{
    Console.WriteLine($"{item.Key}: {item.Value}");
}
Console.WriteLine($"Összesen: {total} szavazat");
```

## Megjegyzés
A `var` helyett itt kiírtuk a bejárt elem típusát: `KeyValuePair<string, int>`. A 16. fejezet a LINQ `GroupBy` metódusával egyetlen kifejezésben oldja meg ugyanezt. A célok itt a felvételük sorrendjében jönnek, de erre ne építs: a szótár nem ígér sorrendet.
