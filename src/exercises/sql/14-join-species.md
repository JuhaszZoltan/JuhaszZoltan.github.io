---
title: Szám helyett szó
chapter: 5.1
level: 2
database: shelter
---
A látogatónak a `species_id` semmit nem mond. Írasd ki minden állat nevét és mellé a faja nevét (`species`).

## Kiindulás
```sql
SELECT 
```

## Tippek
- A faj neve a `species` táblában van. Mi köti össze a kettőt?
- `JOIN species s ON a.species_id = s.id`

## Megoldás
```sql
SELECT a.name, s.name AS species
FROM animals a
JOIN species s ON a.species_id = s.id;
```

## Tipikus hibák
Minden állat minden faj mellé odakerült: 16 × 5 sor. Hiányzik az `ON` feltétel.
```sql
SELECT a.name, s.name AS species FROM animals a CROSS JOIN species s;
```

Az állat saját azonosítóját kötötted a fajéhoz. Az idegen kulcs a `species_id`.
```sql
SELECT a.name, s.name AS species FROM animals a JOIN species s ON a.id = s.id;
```
