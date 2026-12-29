---
title: Gyerekbarátot keresünk
chapter: 11.3
level: 2
database: shelter
---
Egy család **gyerekbarát** állatot szeretne, olyat, aki még vár gazdira. A tulajdonságok a `traits` táblában vannak, a párosítás az `animal_traits` kapcsolótáblában. A szóba jöhető állatok neve kell.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Két lépés az út: `animals` → `animal_traits` → `traits`.
- A feltétel: `t.name = 'gyerekbarát' AND a.adopted_on IS NULL`.

## Megoldás
```sql
SELECT a.name
FROM animals a
JOIN animal_traits at ON at.animal_id = a.id
JOIN traits t ON at.trait_id = t.id
WHERE t.name = 'gyerekbarát' AND a.adopted_on IS NULL;
```

## Tipikus hibák
Bodrit és Pamacsot már örökbe fogadták. A várakozókra is szűrni kell.
```sql
SELECT a.name FROM animals a JOIN animal_traits at ON at.animal_id = a.id JOIN traits t ON at.trait_id = t.id WHERE t.name = 'gyerekbarát';
```

A tulajdonságra nem szűrtél, ezért mindenki annyiszor szerepel, ahány tulajdonsága van.
```sql
SELECT a.name FROM animals a JOIN animal_traits at ON at.animal_id = a.id JOIN traits t ON at.trait_id = t.id WHERE a.adopted_on IS NULL;
```
