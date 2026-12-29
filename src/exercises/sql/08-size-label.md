---
title: Mekkora doboz?
chapter: 3.4
level: 2
database: shelter
---
Írj minden állat neve mellé egy `box` nevű oszlopot: 10 kg-tól `nagy`, 3 kg-tól 10 kg alatt `közepes`, 3 kg alatt `kicsi`. Akit még nem mértek meg, annál `mérendő` álljon.

## Kiindulás
```sql
SELECT 
```

## Tippek
- `CASE WHEN … THEN … WHEN … THEN … ELSE … END AS box`
- A feltételek felülről lefelé dőlnek el, az első igaz nyer. A hiányzó tömeggel minden összehasonlítás ismeretlen, ezért az külön ág, vagy az `ELSE`.

## Megoldás
```sql
SELECT name,
       CASE
           WHEN weight_kg IS NULL THEN 'mérendő'
           WHEN weight_kg >= 10 THEN 'nagy'
           WHEN weight_kg >= 3 THEN 'közepes'
           ELSE 'kicsi'
       END AS box
FROM animals;
```

## Tipikus hibák
Samunak nincs mérése, mégis `kicsi` lett: a `NULL` egyik feltételen sem megy át, ezért az `ELSE`-be esik.
```sql
SELECT name, CASE WHEN weight_kg >= 10 THEN 'nagy' WHEN weight_kg >= 3 THEN 'közepes' ELSE 'kicsi' END AS box FROM animals;
```

Senki nem lett `nagy`: a 24 kilós kutya már a „legalább 3” ágon megáll. A szigorúbb feltétel legyen elöl.
```sql
SELECT name, CASE WHEN weight_kg IS NULL THEN 'mérendő' WHEN weight_kg >= 3 THEN 'közepes' WHEN weight_kg >= 10 THEN 'nagy' ELSE 'kicsi' END AS box FROM animals;
```

A „10 kg-tól” a pontosan 10 kilósat is jelenti, a „3 kg-tól” a pontosan 3 kilósat is: `>=` kell. A mostani lakók között nincs ilyen, de bármikor érkezhet.
```sql
SELECT name, CASE WHEN weight_kg IS NULL THEN 'mérendő' WHEN weight_kg > 10 THEN 'nagy' WHEN weight_kg > 3 THEN 'közepes' ELSE 'kicsi' END AS box FROM animals;
```

## Más adatok
```sql
UPDATE animals SET weight_kg = 10 WHERE name = 'Vakarcs';
UPDATE animals SET weight_kg = 3 WHERE name = 'Kormi';
```
