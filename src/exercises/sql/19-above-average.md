---
title: Az átlagnál nehezebbek
chapter: 7.1
level: 2
database: shelter
---
Melyik állatok nehezebbek az **összes megmért állat átlagánál**? A nevük és a tömegük kell.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Az átlag maga is egy lekérdezés eredménye.
- Zárójelben, a feltételben: `WHERE weight_kg > (SELECT AVG(weight_kg) FROM animals)`.

## Megoldás
```sql
SELECT name, weight_kg
FROM animals
WHERE weight_kg > (SELECT AVG(weight_kg) FROM animals);
```

## Tipikus hibák
Ők a könnyebbek. Fordítsd meg a relációt.
```sql
SELECT name, weight_kg FROM animals WHERE weight_kg < (SELECT AVG(weight_kg) FROM animals);
```

A beírt szám csak a mai adatokra jó. Ha egy állat hízik, vagy új érkezik, az átlag elmozdul: számolja ki a lekérdezés.
```sql
SELECT name, weight_kg FROM animals WHERE weight_kg > 9.25;
```

## Más adatok
```sql
UPDATE animals SET weight_kg = 45 WHERE name = 'Bodri';
```
