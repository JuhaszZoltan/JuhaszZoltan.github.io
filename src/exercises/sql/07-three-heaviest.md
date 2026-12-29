---
title: A három legnehezebb
chapter: 2.6
level: 1
database: shelter
order: yes
---
A futárnak tudnia kell, mekkora dobozokat hozzon. Írasd ki a **három legnehezebb** állat nevét és tömegét (`weight_kg`), a legnehezebbel kezdve.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Előbb sorrendbe kell tenni őket, aztán levágni az elejét.
- `ORDER BY … DESC`, a végén `LIMIT`.

## Megoldás
```sql
SELECT name, weight_kg
FROM animals
ORDER BY weight_kg DESC
LIMIT 3;
```

## Tipikus hibák
Növekvő sorrendben az eleje a legkönnyebb, sőt a legelső az, akinek nincs is mérése. `DESC` hiányzik.
```sql
SELECT name, weight_kg FROM animals ORDER BY weight_kg LIMIT 3;
```

`ORDER BY` nélkül a `LIMIT` csak az első három sort adja, nem a legnehezebbeket.
```sql
SELECT name, weight_kg FROM animals LIMIT 3;
```

A sorrend jó, de csak az első három kell.
```sql
SELECT name, weight_kg FROM animals ORDER BY weight_kg DESC;
```
