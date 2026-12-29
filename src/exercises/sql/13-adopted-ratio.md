---
title: Fajonként ketté
chapter: 4.5
level: 3
database: shelter
---
Fajonként (`species_id`) egy sorban: hányan találtak már gazdit (`adopted`), és hányan várnak még (`waiting`)?

## Kiindulás
```sql
SELECT 
```

## Tippek
- A `COUNT(oszlop)` csak a kitöltött értékeket számolja. Melyik oszlop mutatja, hogy elvitték?
- A várakozók: `SUM(CASE WHEN adopted_on IS NULL THEN 1 ELSE 0 END)`.

## Megoldás
```sql
SELECT species_id,
       SUM(CASE WHEN adopted_on IS NOT NULL THEN 1 ELSE 0 END) AS adopted,
       SUM(CASE WHEN adopted_on IS NULL THEN 1 ELSE 0 END) AS waiting
FROM animals
GROUP BY species_id;
```

## Tipikus hibák
A második szám most az összes állat, nem csak a várakozók.
```sql
SELECT species_id, COUNT(adopted_on) AS adopted, COUNT(*) AS waiting FROM animals GROUP BY species_id;
```

A `COUNT` a nullát is megszámolja, mert az is kitöltött érték. `SUM` kell, vagy maradjon el az `ELSE 0`.
```sql
SELECT species_id, COUNT(CASE WHEN adopted_on IS NOT NULL THEN 1 ELSE 0 END) AS adopted, COUNT(CASE WHEN adopted_on IS NULL THEN 1 ELSE 0 END) AS waiting FROM animals GROUP BY species_id;
```
