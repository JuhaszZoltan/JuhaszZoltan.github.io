---
title: Névsor
chapter: 2.1
level: 1
database: shelter
---
Ki lakik a menhelyen? Írasd ki az állatok (`animals`) **nevét** és **érkezésük napját** (`name`, `arrived_on`), ebben a sorrendben.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Az oszlopok a `SELECT` után jönnek, a tábla neve a `FROM` után.
- Két oszlop kell, köztük vessző: `SELECT name, …`

## Megoldás
```sql
SELECT name, arrived_on
FROM animals;
```

## Tipikus hibák
A `*` minden oszlopot visszaad. Itt csak kettő kell, név szerint felsorolva.
```sql
SELECT * FROM animals;
```

Jó a két oszlop, de fordított sorrendben áll: előbb a név, aztán az érkezés napja.
```sql
SELECT arrived_on, name FROM animals;
```
