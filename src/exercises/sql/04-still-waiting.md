---
title: Aki még vár
chapter: 2.4
level: 1
database: shelter
---
Akit örökbe fogadtak, annál ki van töltve az `adopted_on`. Kik várnak **még mindig** gazdira? A nevük és az érkezésük napja kell.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A hiányzó érték `NULL`. Mivel kell vizsgálni?
- A `= NULL` soha nem igaz. A helyes alak: `IS NULL`.

## Megoldás
```sql
SELECT name, arrived_on
FROM animals
WHERE adopted_on IS NULL;
```

## Tipikus hibák
Egyetlen sor sem jött, mert a `NULL`-lal végzett összehasonlítás soha nem igaz. Használd az `IS NULL` alakot.
Minta: `=\s*null`
```sql
SELECT name, arrived_on FROM animals WHERE adopted_on = NULL;
```

Ők azok, akiket már elvittek. Az ellenkezője kell.
```sql
SELECT name, arrived_on FROM animals WHERE adopted_on IS NOT NULL;
```
