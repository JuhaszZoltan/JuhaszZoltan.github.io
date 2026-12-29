---
title: Tízezer forint alatt
chapter: 2.2
level: 1
database: shelter
---
Egy család legfeljebb **10 000 forintot** szán az örökbefogadási díjra (`adoption_fee`). Melyik állatok jöhetnek szóba? A nevük és a díjuk kell. A pontosan 10 000 forintos is jó.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A szűrés a `WHERE` dolga, és a `FROM` után áll.
- A „legfeljebb” a kisebb vagy egyenlő jel.

## Megoldás
```sql
SELECT name, adoption_fee
FROM animals
WHERE adoption_fee <= 10000;
```

## Tipikus hibák
Borka díja pontosan 10 000 forint, és ő kimaradt. A „legfeljebb” az egyenlőt is jelenti.
```sql
SELECT name, adoption_fee FROM animals WHERE adoption_fee < 10000;
```

Megfordult a reláció: most a drágábbakat kaptad meg.
```sql
SELECT name, adoption_fee FROM animals WHERE adoption_fee >= 10000;
```
