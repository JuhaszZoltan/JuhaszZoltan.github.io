---
title: Rozi hazamegy
chapter: 9.2
level: 2
database: shelter
---
Rozit (`id` = 16) **2026. október 15-én** örökbe fogadták. Írd be az `adopted_on` oszlopba. A többi állat adata ne változzon!

## Kiindulás
```sql
UPDATE animals
SET 
```

## Tippek
- `UPDATE tábla SET oszlop = érték WHERE …`
- A `WHERE` nélküli `UPDATE` minden sort átír.

## Megoldás
```sql
UPDATE animals
SET adopted_on = '2026-10-15'
WHERE id = 16;
```

## Tipikus hibák
Az örökbefogadás napja jó, de a díja is megváltozott. Csak az `adopted_on` oszlopot írd át.
```sql
UPDATE animals SET adopted_on = '2026-10-15', adoption_fee = 0 WHERE id = 16;
```

Most mindenkit egyszerre fogadtak örökbe. Hiányzik a `WHERE`: a 9.2. rész erről szól.
```sql
UPDATE animals SET adopted_on = '2026-10-15';
```
