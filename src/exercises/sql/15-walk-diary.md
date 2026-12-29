---
title: Júniusi sétanapló
chapter: 5.2
level: 2
database: shelter
order: yes
---
Írd ki a **2026. júniusi** sétákat olvashatóan: a nap (`walked_on`), az állat neve (`animal`), az önkéntes neve (`volunteer`) és a percek (`minutes`), időrendben.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A `walks` van középen: egyszer az `animals`, egyszer a `volunteers` táblához kell kapcsolni.
- A hónapot így szűrd: június 1-jétől július 1. előttig.

## Megoldás
```sql
SELECT w.walked_on, a.name AS animal, v.name AS volunteer, w.minutes
FROM walks w
JOIN animals a ON w.animal_id = a.id
JOIN volunteers v ON w.volunteer_id = v.id
WHERE w.walked_on >= '2026-06-01' AND w.walked_on < '2026-07-01'
ORDER BY w.walked_on;
```

## Tipikus hibák
Rendezés nélkül az adatbázis olyan sorrendben adja a sorokat, ahogy neki kényelmes. Ha számít a sorrend, `ORDER BY` kell.
```sql
SELECT w.walked_on, a.name AS animal, v.name AS volunteer, w.minutes FROM walks w JOIN animals a ON w.animal_id = a.id JOIN volunteers v ON w.volunteer_id = v.id WHERE w.walked_on >= '2026-06-01' AND w.walked_on < '2026-07-01';
```

A júliusi és a későbbi séták is benne vannak. A hónap végét is add meg.
```sql
SELECT w.walked_on, a.name AS animal, v.name AS volunteer, w.minutes FROM walks w JOIN animals a ON w.animal_id = a.id JOIN volunteers v ON w.volunteer_id = v.id WHERE w.walked_on >= '2026-06-01' ORDER BY w.walked_on;
```

Más állatok nevét kaptad. Nézd meg az első `ON`-t: az állatot az `animal_id` köti be.
```sql
SELECT w.walked_on, a.name AS animal, v.name AS volunteer, w.minutes FROM walks w JOIN animals a ON w.volunteer_id = a.id JOIN volunteers v ON w.volunteer_id = v.id WHERE w.walked_on >= '2026-06-01' AND w.walked_on < '2026-07-01' ORDER BY w.walked_on;
```
