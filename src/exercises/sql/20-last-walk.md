---
title: Mindenkinek a legutóbbi
chapter: 7.7
level: 3
database: shelter
---
Minden már megsétáltatott állat **legutóbbi** sétája kell: az állat neve (`animal`), a nap (`walked_on`) és a percek (`minutes`). Állatonként egy sor.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Számozd meg a sétákat állatonként, a legfrissebbel kezdve: `ROW_NUMBER() OVER (PARTITION BY … ORDER BY … DESC)`.
- Az ablakfüggvényre a `WHERE`-ben nem szűrhetsz. Tedd `WITH`-be, és a külső lekérdezésben kérd az 1-es sorszámút.

## Megoldás
```sql
WITH numbered AS (
    SELECT animal_id, walked_on, minutes,
           ROW_NUMBER() OVER (PARTITION BY animal_id ORDER BY walked_on DESC) AS position
    FROM walks
)
SELECT a.name AS animal, n.walked_on, n.minutes
FROM numbered n
JOIN animals a ON n.animal_id = a.id
WHERE n.position = 1;
```

## Tipikus hibák
A két `MAX` nem ugyanabból a sétából való: a nap jó, a percek viszont a leghosszabb sétáé.
```sql
SELECT a.name AS animal, MAX(w.walked_on) AS walked_on, MAX(w.minutes) AS minutes FROM walks w JOIN animals a ON w.animal_id = a.id GROUP BY a.id, a.name;
```

Ez mindenkinek az **első** sétája. Az ablakon belül csökkenő sorrend kell.
```sql
WITH n AS (SELECT animal_id, walked_on, minutes, ROW_NUMBER() OVER (PARTITION BY animal_id ORDER BY walked_on) AS p FROM walks) SELECT a.name AS animal, n.walked_on, n.minutes FROM n JOIN animals a ON n.animal_id = a.id WHERE n.p = 1;
```

## Megjegyzés
SQLite-ban a `SELECT a.name, MAX(w.walked_on), w.minutes … GROUP BY a.id` is jó eredményt ad, mert a `MAX` sorából veszi a perceket. Ez csak az SQLite szokása: a MariaDB `ONLY_FULL_GROUP_BY` módban hibát jelez, anélkül tetszőleges sor perceit adhatja. Ne építs rá.
