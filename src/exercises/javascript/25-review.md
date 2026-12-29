---
title: Vélemény küldése
chapter: 11.3
level: 2
---
Egy moziműsor API-ja a `POST /api/reviews` kérésre vesz fel új véleményt. Írj `addReview(review)` **aszinkron** függvényt, amely elküldi a kapott objektumot!

1. A kérés törzse JSON legyen, és a fejléc ezt mondja is meg a szervernek.
2. Siker esetén (201) add vissza a szerver válaszát: ez az új vélemény, már azonosítóval.
3. Hiba esetén dobj kivételt. Az üzenete a szerver válaszának `message` mezője legyen.

```js
await addReview({ film: "Hókristály", stars: 5 });
// { id: 41, film: "Hókristály", stars: 5 }
```

## Válaszok
```js
{
  "POST /api/reviews": ({ headers, body }) => {
    if (headers["content-type"] !== "application/json") {
      return { status: 415, body: { message: "A Content-Type nem application/json." } };
    }
    if (!(body.stars >= 1 && body.stars <= 5)) {
      return { status: 400, body: { message: "A csillagok száma 1 és 5 között legyen." } };
    }
    return { status: 201, body: { id: 41, ...body } };
  }
}
```

## Kiindulás
```js
async function addReview(review) {

}
```

## Tippek
- A `fetch` második paramétere egy objektum: `method`, `headers`, `body`.
- A `body` szöveg, tehát az objektumot a `JSON.stringify` alakítja át. A fejléc: `{ "Content-Type": "application/json" }`.
- A hibás válasznak is van törzse. Olvasd ki, és ha a `response.ok` hamis, `throw new Error(…)`.

## Megoldás
```js
async function addReview(review) {
  const response = await fetch("/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
```

## Ellenőrzés
```js
test("Jó kérést küld", async () => {
  try {
    await addReview({ film: "Hókristály", stars: 5 });
  } catch {
    // a kivételt a harmadik teszt nézi
  }
  equal(requests.length, 1, "Nem stimmel: a kérések száma.");
  const [request] = requests;
  equal(request.method, "POST", "Nem stimmel: a metódus.");
  equal(request.url, "/api/reviews", "Nem stimmel: a cím.");
  equal(request.headers["content-type"], "application/json", "Nem stimmel: a Content-Type fejléc.");
  equal(request.body, { film: "Hókristály", stars: 5 }, "A kérés törzse nem a vélemény JSON-szövege.");
});
test("Visszaadja az új véleményt", async () => {
  equal(await addReview({ film: "Hókristály", stars: 5 }), { id: 41, film: "Hókristály", stars: 5 });
});
test("Hibás adatnál a szerver üzenetével dob kivételt", async () => {
  await throws(() => addReview({ film: "Hókristály", stars: 9 }), "A csillagok száma 1 és 5 között legyen.");
});
```

## Kikötések
- kell: `JSON.stringify` | A kérés törzse szöveg legyen: a vélemény objektumot a JSON.stringify alakítja azzá.

## Tipikus hibák
A szerver nem tudja, hogy JSON-t kap. A `headers` mondja meg neki: `{ "Content-Type": "application/json" }`.
Minta: `^(?![\s\S]*content-type)`
```js
async function addReview(review) {
  const response = await fetch("/api/reviews", {
    method: "POST",
    
    body: JSON.stringify(review),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
```

Az objektumból a kérésben `[object Object]` lesz. A `body` szöveget vár, ezt a `JSON.stringify` készíti el.
```js
async function addReview(review) {
  const response = await fetch("/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: review,
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
```

A 400-as válasz is úgy tér vissza, mintha minden rendben lenne. Ha a `response.ok` hamis, dobj kivételt.
Minta: `^(?![\s\S]*(\.ok|status))`
```js
async function addReview(review) {
  const response = await fetch("/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });

  const result = await response.json();
  if (false) {
    throw new Error(result.message);
  }
  return result;
}
```

## Hibás próbák
```js
async function addReview(review) {
  const response = await fetch("/api/reviews", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
```
