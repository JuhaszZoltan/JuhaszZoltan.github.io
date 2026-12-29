---
title: A nulla is szám
chapter: 6.3
level: 3
database: shelter
---
Fajonként hány állatunk van? A faj neve (`species`) és a darabszám (`animal_count`) kell, és az a faj is szerepeljen **nullával**, amelyikből egy sincs.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A fajokból indulj ki, és balról kapcsolj: `FROM species s LEFT JOIN animals a …`
- A `COUNT(*)` a pár nélküli sort is egynek számolja. Számold az állat azonosítóját.

## Megoldás
```sql
SELECT s.name AS species, COUNT(a.id) AS animal_count
FROM species s
LEFT JOIN animals a ON a.species_id = s.id
GROUP BY s.id, s.name;
```

## Tipikus hibák
A papagájnál 1 áll, pedig egy sincs. A `COUNT(*)` a pár nélküli sort is megszámolja: `COUNT(a.id)` kell.
```sql
SELECT s.name AS species, COUNT(*) AS animal_count FROM species s LEFT JOIN animals a ON a.species_id = s.id GROUP BY s.id, s.name;
```

A papagáj kimaradt, mert a sima `JOIN` csak a párosítottakat tartja meg.
```sql
SELECT s.name AS species, COUNT(a.id) AS animal_count FROM species s JOIN animals a ON a.species_id = s.id GROUP BY s.id, s.name;
```
