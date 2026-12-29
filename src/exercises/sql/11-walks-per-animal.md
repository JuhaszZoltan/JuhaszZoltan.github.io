---
title: Ki mennyit sétált?
chapter: 4.2
level: 2
database: shelter
order: yes
---
A `walks` táblából: állatonként (`animal_id`) hány séta volt (`walk_count`), és összesen hány perc (`total_minutes`)? Annak kell elöl állnia, aki a legtöbb percet sétálta.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Állatonként egy sor: `GROUP BY animal_id`.
- Számolás: `COUNT(*)`, összeg: `SUM(minutes)`, és a sorrendben használhatod az álnevet.

## Megoldás
```sql
SELECT animal_id, COUNT(*) AS walk_count, SUM(minutes) AS total_minutes
FROM walks
GROUP BY animal_id
ORDER BY total_minutes DESC;
```

## Tipikus hibák
Rendezés nélkül az adatbázis olyan sorrendben adja a sorokat, ahogy neki kényelmes. Ha számít a sorrend, `ORDER BY` kell.
```sql
SELECT animal_id, COUNT(*) AS walk_count, SUM(minutes) AS total_minutes FROM walks GROUP BY animal_id;
```

A séták száma szerint rendeztél. A percek szerint kérjük.
```sql
SELECT animal_id, COUNT(*) AS walk_count, SUM(minutes) AS total_minutes FROM walks GROUP BY animal_id ORDER BY walk_count DESC, animal_id;
```

A sorrend fordított: a legtöbbet sétáló legyen elöl.
```sql
SELECT animal_id, COUNT(*) AS walk_count, SUM(minutes) AS total_minutes FROM walks GROUP BY animal_id ORDER BY total_minutes;
```
