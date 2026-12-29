---
title: A törzsgárda
chapter: 4.3
level: 2
database: shelter
---
Melyik önkéntesek (`volunteer_id`) sétáltattak **legalább négyszer**? Az azonosító és a séták száma (`walk_count`) kell.

## Kiindulás
```sql
SELECT 
```

## Tippek
- A csoportokra vonatkozó feltétel nem a `WHERE`-be való, mert az még a számolás előtt fut.
- `HAVING COUNT(*) >= 4`, a `GROUP BY` után.

## Megoldás
```sql
SELECT volunteer_id, COUNT(*) AS walk_count
FROM walks
GROUP BY volunteer_id
HAVING COUNT(*) >= 4;
```

## Tipikus hibák
A számok jók, de a ritkábban járók is itt vannak. Szűrd meg a csoportokat.
```sql
SELECT volunteer_id, COUNT(*) AS walk_count FROM walks GROUP BY volunteer_id;
```

Aki pontosan négyszer sétáltatott, kimaradt. A „legalább” az egyenlőt is jelenti.
```sql
SELECT volunteer_id, COUNT(*) AS walk_count FROM walks GROUP BY volunteer_id HAVING COUNT(*) > 4;
```
