---
title: Kutya vagy macska, de elérhető
chapter: 2.2
level: 2
database: shelter
---
Azok a **még nem örökbe fogadott** állatok kellenek, amelyek kutyák (`species_id` = 1) vagy macskák (`species_id` = 2). A nevük és a `species_id` kell.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Az `AND` erősebb, mint az `OR`, ahogy a szorzás is erősebb az összeadásnál.
- Tedd zárójelbe a „kutya vagy macska” részt, vagy használd az `IN (1, 2)` alakot.

## Megoldás
```sql
SELECT name, species_id
FROM animals
WHERE species_id IN (1, 2) AND adopted_on IS NULL;
```

## Tipikus hibák
Bodri és Vakarcs már gazdinál van, mégis itt vannak. Az `AND` előbb kötődik: zárójel nélkül minden kutya átcsúszik.
```sql
SELECT name, species_id FROM animals WHERE species_id = 1 OR species_id = 2 AND adopted_on IS NULL;
```

A már örökbe fogadottak is benne vannak.
```sql
SELECT name, species_id FROM animals WHERE species_id IN (1, 2);
```
