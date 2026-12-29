---
title: Hol van a legmelegebb?
chapter: 10.1
level: 3
---
A `weather/Szeged.json` cím ilyen választ ad: `{ "city": "Szeged", "temp": 7 }`. Írj `warmest(cities)` **aszinkron** függvényt, amely a kapott városok közül a legmelegebb **nevét** adja vissza!

1. A kéréseket **egyszerre** indítsd el, ne egymás után: három lassú válasz így annyi ideig tart, mint egy.
2. Ha két városban ugyanannyi fok van, az nyer, amelyik előbb szerepel a tömbben.
3. Üres tömbre az eredmény `null`.

Azt most feltételezheted, hogy minden kérés sikerül.

## Válaszok
```js
{
  "GET weather/Szeged.json": { body: { city: "Szeged", temp: 7 }, delay: 150 },
  "GET weather/Eger.json": { body: { city: "Eger", temp: 3 }, delay: 150 },
  "GET weather/Pécs.json": { body: { city: "Pécs", temp: 7 }, delay: 150 },
  "GET weather/Sopron.json": { body: { city: "Sopron", temp: -2 }, delay: 150 },
  "GET weather/Ózd.json": { body: { city: "Ózd", temp: -5 }, delay: 150 }
}
```

## Kiindulás
```js
async function warmest(cities) {

}
```

## Tippek
- A `map` minden városból csinálhat egy Promise-t: a neki átadott függvény lehet `async`. Az eredmény Promise-ok tömbje.
- A `Promise.all` megvárja mindet, és a válaszokat az eredeti sorrendben adja vissza.
- Ha a `for` ciklusban van az `await`, a második kérés csak az első válasza után indul.
- A rendezés az egyformákat a helyükön hagyja, tehát a csökkenő sorrend első eleme jó lesz.

## Megoldás
```js
async function warmest(cities) {
  const reports = await Promise.all(
    cities.map(async (city) => {
      const response = await fetch(`weather/${city}.json`);
      return response.json();
    }),
  );

  const [best] = reports.toSorted((a, b) => b.temp - a.temp);
  return best?.city ?? null;
}
```

## Ellenőrzés
```js
test("A legmelegebb város", async () => {
  equal(await warmest(["Eger", "Szeged", "Sopron"]), "Szeged", "Nem stimmel: az eredmény.");
});
test("Holtversenynél az első", async () => {
  equal(await warmest(["Eger", "Pécs", "Szeged"]), "Pécs", "Nem stimmel: az eredmény.");
});
test("Fagypont alatt is", async () => {
  equal(await warmest(["Ózd", "Sopron"]), "Sopron", "Nem stimmel: az eredmény.");
});
test("Üres tömb", async () => {
  equal(await warmest([]), null, "Nem stimmel: az eredmény.");
});
test("A kérések egyszerre indulnak", async () => {
  await warmest(["Eger", "Szeged", "Sopron"]);
  equal(requests.maxParallel, 3, "Nem stimmel: ennyi kérés volt egyszerre úton.");
});
```

## Tipikus hibák
Az eredmény jó, de a kérések egymásra várnak. Indítsd el mindet egyszerre, és a `Promise.all`-lal várd meg őket.
```js
async function warmest(cities) {
  const reports = [];
  for (const city of cities) {
    const response = await fetch(`weather/${city}.json`);
    reports.push(await response.json());
  }

  const [best] = reports.toSorted((a, b) => b.temp - a.temp);
  return best?.city ?? null;
}
```

Ez a leghidegebb város. A csökkenő sorrend: `(a, b) => b.temp - a.temp`.
```js
async function warmest(cities) {
  const reports = await Promise.all(
    cities.map(async (city) => {
      const response = await fetch(`weather/${city}.json`);
      return response.json();
    }),
  );

  const [best] = reports.toSorted((a, b) => a.temp - b.temp);
  return best?.city ?? null;
}
```

## Hibás próbák
```js
async function warmest(cities) {
  const reports = await Promise.all(
    cities.map(async (city) => {
      const response = await fetch(`weather/${city}.json`);
      return response.json();
    }),
  );

  const [best] = reports.toSorted((a, b) => b.temp - a.temp);
  return best?.city;
}
```

## Megjegyzés
A `Promise.all` akkor jó, ha minden kérésre szükség van: ha egy elutasításra kerül, az egész kivételt dob.
