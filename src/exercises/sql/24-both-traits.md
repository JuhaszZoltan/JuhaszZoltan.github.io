---
title: Játékos is, gyerekbarát is
chapter: 11.3
level: 3
database: shelter
---
Azok az állatok kellenek, amelyek **egyszerre** játékosak **és** gyerekbarátok, akár elvitték már őket, akár nem. Elég a nevük.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Egy sorban csak egy tulajdonság áll, ezért a `t.name = 'játékos' AND t.name = 'gyerekbarát'` soha nem igaz.
- Kérd le azokat a sorokat, amelyekben bármelyik szerepel, csoportosíts állatonként, és tartsd meg, akinél mindkettő megvan: `HAVING COUNT(*) = 2`.

## Megoldás
```sql
SELECT a.name
FROM animals a
JOIN animal_traits at ON at.animal_id = a.id
JOIN traits t ON at.trait_id = t.id
WHERE t.name IN ('játékos', 'gyerekbarát')
GROUP BY a.id, a.name
HAVING COUNT(*) = 2;
```

## Tipikus hibák
Egy sor sem jött: egy sorban csak egy tulajdonság van, az nem lehet egyszerre kétféle.
Minta: `(játékos|gyerekbarát)'\s*and[\s\S]*(játékos|gyerekbarát)'`
```sql
SELECT a.name FROM animals a JOIN animal_traits at ON at.animal_id = a.id JOIN traits t ON at.trait_id = t.id WHERE t.name = 'játékos' AND t.name = 'gyerekbarát';
```

Ők azok, akikre **legalább az egyik** igaz. Mindkettő kell.
```sql
SELECT DISTINCT a.name FROM animals a JOIN animal_traits at ON at.animal_id = a.id JOIN traits t ON at.trait_id = t.id WHERE t.name IN ('játékos', 'gyerekbarát');
```
