---
title: Aki még nem sétált
chapter: 6.2
level: 2
database: shelter
---
Melyik állatok nem voltak **egyszer sem** sétálni? Elég a nevük.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A sima `JOIN` éppen azokat dobja el, akiket keresel.
- `LEFT JOIN walks w ON …`, aztán tartsd meg, ahol a jobb oldal üres: `WHERE w.id IS NULL`.

## Megoldás
```sql
SELECT a.name
FROM animals a
LEFT JOIN walks w ON w.animal_id = a.id
WHERE w.id IS NULL;
```

## Tipikus hibák
Egy sor sem jött: a sima `JOIN` csak a párosítottakat tartja meg, náluk pedig mindig van séta.
Minta: `^(?![\s\S]*\bleft\b)[\s\S]*\bjoin\b[\s\S]*is\s+null`
```sql
SELECT a.name FROM animals a JOIN walks w ON w.animal_id = a.id WHERE w.id IS NULL;
```

Ők azok, akik már sétáltak. Az ellenkezője kell.
```sql
SELECT DISTINCT a.name FROM animals a LEFT JOIN walks w ON w.animal_id = a.id WHERE w.id IS NOT NULL;
```
