---
title: Könyv a szerverről
chapter: 10.2
level: 2
---
A szerveren minden könyvnek külön JSON-fájlja van: `books/1.json`, `books/2.json` és így tovább. Egy fájl tartalma például `{ "title": "Tüskevár", "year": 1957 }`.

Írj `bookLabel(id)` **aszinkron** függvényt! A visszaadott szöveg:

- ha megvan a könyv: `Tüskevár (1957)`,
- ha a szerver 404-et vagy más hibakódot küld: `Nincs ilyen könyv.`,
- ha a szerver el sem érhető: `Nincs kapcsolat.`

## Válaszok
```js
{
  "GET books/1.json": { body: { title: "Tüskevár", year: 1957 } },
  "GET books/2.json": { body: { title: "Abigél", year: 1970 } },
  "GET books/500.json": { status: 500, body: { message: "Elromlott valami." } },
  "GET books/13.json": { networkError: true }
}
```

## Kiindulás
```js
async function bookLabel(id) {

}
```

## Tippek
- A `fetch` és a `response.json()` is Promise-t ad, mindkettő elé kell az `await`.
- A 404-es válasz **nem** kivétel. Ezt a `response.ok` árulja el, még a `json()` előtt nézd meg.
- Ha a szerver nem érhető el, a `fetch` kivételt dob: azt a `try`–`catch` kapja el.

## Megoldás
```js
async function bookLabel(id) {
  try {
    const response = await fetch(`books/${id}.json`);
    if (!response.ok) {
      return "Nincs ilyen könyv.";
    }
    const book = await response.json();
    return `${book.title} (${book.year})`;
  } catch {
    return "Nincs kapcsolat.";
  }
}
```

## Ellenőrzés
```js
test("Megtalált könyv", async () => {
  equal(await bookLabel(1), "Tüskevár (1957)", "Nem stimmel: bookLabel(1).");
  equal(await bookLabel(2), "Abigél (1970)", "Nem stimmel: bookLabel(2).");
});
test("404-es válasz", async () => {
  equal(await bookLabel(99), "Nincs ilyen könyv.", "Nem stimmel: bookLabel(99).");
});
test("500-as válasz", async () => {
  equal(await bookLabel(500), "Nincs ilyen könyv.", "Nem stimmel: bookLabel(500).");
});
test("Nem érhető el a szerver", async () => {
  equal(await bookLabel(13), "Nincs kapcsolat.", "Nem stimmel: bookLabel(13).");
});
```

## Tipikus hibák
A `fetch` a 404-re nem dob kivételt, a válasz ilyenkor is megérkezik. A `response.ok` mondja meg, sikerült-e.
```js
async function bookLabel(id) {
  try {
    const response = await fetch(`books/${id}.json`);
    if (false) {
      return "Nincs ilyen könyv.";
    }
    const book = await response.json();
    return `${book.title} (${book.year})`;
  } catch {
    return "Nincs kapcsolat.";
  }
}
```

A `response.json()` is Promise-t ad, ezért a `title` és a `year` még nincs meg. Tedd elé az `await`-et.
```js
async function bookLabel(id) {
  try {
    const response = await fetch(`books/${id}.json`);
    if (!response.ok) {
      return "Nincs ilyen könyv.";
    }
    const book = response.json();
    return `${book.title} (${book.year})`;
  } catch {
    return "Nincs kapcsolat.";
  }
}
```

## Hibás próbák
```js
async function bookLabel(id) {
  try {
    const response = await fetch(`books/${id}.json`);
    if (!response.ok) {
      return "Nincs ilyen könyv.";
    }
    const book = await response.json();
    return `${book.title} (${book.year})`;
  } catch {
    throw new Error("nincs net");
  }
}
```
