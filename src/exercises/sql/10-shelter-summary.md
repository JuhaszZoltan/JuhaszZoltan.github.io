---
title: Számok egy sorban
chapter: 4.1
level: 2
database: shelter
---
Egyetlen sorban kérjük: hány állatot tartunk nyilván (`animals`), hánynak ismerjük a tömegét (`weighed`), és mennyi az ismert tömegek átlaga két tizedesre kerekítve (`average_kg`).

## Kiindulás
```sql
SELECT 
```

## Tippek
- A `COUNT(*)` a sorokat számolja, a `COUNT(oszlop)` csak a kitöltött értékeket.
- `ROUND(AVG(weight_kg), 2)`

## Megoldás
```sql
SELECT COUNT(*) AS animals,
       COUNT(weight_kg) AS weighed,
       ROUND(AVG(weight_kg), 2) AS average_kg
FROM animals;
```

## Tipikus hibák
Samut még nem mérték meg, a `COUNT(*)` mégis beleszámolja. Számold magát az oszlopot.
```sql
SELECT COUNT(*) AS animals, COUNT(*) AS weighed, ROUND(AVG(weight_kg), 2) AS average_kg FROM animals;
```

A számok jók, a kerekítés maradt el.
```sql
SELECT COUNT(*) AS animals, COUNT(weight_kg) AS weighed, AVG(weight_kg) AS average_kg FROM animals;
```
