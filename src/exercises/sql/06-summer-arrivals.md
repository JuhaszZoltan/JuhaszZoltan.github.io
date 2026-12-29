---
title: Nyári vendégek
chapter: 2.5
level: 2
database: shelter
order: yes
---
Kik érkeztek **2026 nyarán**, vagyis június 1. és augusztus 31. között, a két szélső napot is beleértve? A nevük és az érkezésük napja kell, érkezési sorrendben.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A dátumot aposztrófok közé írd, `'ÉÉÉÉ-HH-NN'` alakban.
- Két feltétel kell, `AND`-del: legalább június 1., és szeptember 1. előtt.

## Megoldás
```sql
SELECT name, arrived_on
FROM animals
WHERE arrived_on >= '2026-06-01' AND arrived_on < '2026-09-01'
ORDER BY arrived_on;
```

## Tipikus hibák
Rendezés nélkül az adatbázis olyan sorrendben adja a sorokat, ahogy neki kényelmes. Ha számít a sorrend, `ORDER BY` kell.
```sql
SELECT name, arrived_on FROM animals WHERE arrived_on >= '2026-06-01' AND arrived_on < '2026-09-01';
```

Samu éppen június 1-jén érkezett, és kimaradt. Az első nap is beleszámít.
```sql
SELECT name, arrived_on FROM animals WHERE arrived_on > '2026-06-01' AND arrived_on < '2026-09-01' ORDER BY arrived_on;
```

A szeptemberi érkező is benne van. A nyár végét is meg kell adni.
```sql
SELECT name, arrived_on FROM animals WHERE arrived_on >= '2026-06-01' ORDER BY arrived_on;
```

`OR`-ral mindenki megfelel, hiszen az egyik fele mindig igaz. Egyszerre kell teljesülnie a kettőnek.
```sql
SELECT name, arrived_on FROM animals WHERE arrived_on >= '2026-06-01' OR arrived_on < '2026-09-01' ORDER BY arrived_on;
```
