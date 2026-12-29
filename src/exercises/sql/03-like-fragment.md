---
title: Egy elmosódott cédula
chapter: 2.3
level: 1
database: shelter
---
A ketrec cédulája elázott, a névből csak ennyi olvasható: **…or…**. Melyik állatok neve tartalmazza az `or` betűkapcsolatot, bárhol? Elég a nevük.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A `LIKE` mintájában a `%` tetszőleges, akár üres szövegrészt jelent.
- Ha a részlet bárhol lehet, előtte és utána is kell `%`.

## Megoldás
```sql
SELECT name
FROM animals
WHERE name LIKE '%or%';
```

## Tipikus hibák
`%` nélkül a `LIKE` is a teljes nevet hasonlítja. Előtte és utána is kell `%`.
Minta: `like\s+'or'`
```sql
SELECT name FROM animals WHERE name LIKE 'or';
```

Ez csak azt találja meg, akinek a neve ezzel végződik. Utána is kell a `%`.
Minta: `like\s+'%or'`
```sql
SELECT name FROM animals WHERE name LIKE '%or';
```

Ez csak azt találja meg, akinek a neve ezzel kezdődik. Bárhol lehet: elé is kell a `%`.
```sql
SELECT name FROM animals WHERE name LIKE 'or%';
```

Az `=` a teljes nevet hasonlítja. Részlethez `LIKE` kell.
Minta: `name\s*=`
```sql
SELECT name FROM animals WHERE name = 'or';
```
