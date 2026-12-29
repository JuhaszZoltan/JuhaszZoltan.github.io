---
title: Telefonlista
chapter: 3.5
level: 2
database: shelter
---
Készíts listát az önkéntesekről: név és telefonszám. Akinek nincs megadva a száma, annál a `nincs megadva` szöveg álljon. Az oszlop neve `phone` legyen.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Olyan függvény kell, amely a hiányzó érték helyett mást ad vissza.
- A `COALESCE(a, b)` az első nem `NULL` értéket adja. Az álnév a végére kerül: `AS phone`.

## Megoldás
```sql
SELECT name, COALESCE(phone, 'nincs megadva') AS phone
FROM volunteers;
```

## Tipikus hibák
Három önkéntesnél `NULL` maradt. Ezek helyére kell a szöveg.
```sql
SELECT name, phone FROM volunteers;
```

Akinek nincs száma, az is kell a listára, csak más szöveggel.
```sql
SELECT name, phone FROM volunteers WHERE phone IS NOT NULL;
```
