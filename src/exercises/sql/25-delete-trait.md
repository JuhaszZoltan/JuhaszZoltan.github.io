---
title: Bodza megszelídült
chapter: 11.6
level: 3
database: shelter
---
Bodza (`id` = 10) már nem **szökős** (`trait_id` = 6). Vedd le róla ezt a tulajdonságot. A játékossága maradjon meg, és más állathoz se nyúlj!

## Kiindulás
```sql
DELETE FROM 
```

## Tippek
- A párosítást kell törölni, nem az állatot és nem a tulajdonságot. Melyik táblában van?
- A kapcsolótábla kulcsa két oszlop, ezért a feltétel is kettő, `AND`-del.

## Megoldás
```sql
DELETE FROM animal_traits
WHERE animal_id = 10 AND trait_id = 6;
```

## Tipikus hibák
Bodza játékossága is eltűnt. Csak az egyik párt kell törölni.
```sql
DELETE FROM animal_traits WHERE animal_id = 10;
```

Vakarcsról is lekerült a „szökős”. Az állatot is meg kell adni.
```sql
DELETE FROM animal_traits WHERE trait_id = 6;
```

Bodza teljesen eltűnt a nyilvántartásból, vele a sétái is. Csak a tulajdonsága ment volna.
```sql
DELETE FROM animals WHERE id = 10;
```

## Megjegyzés
A jegyzetben látott `DELETE pa FROM … JOIN …` alak MariaDB-ben működik, SQLite-ban nem. Ha név szerint törölnél, itt allekérdezés kell: `trait_id = (SELECT id FROM traits WHERE name = 'szökős')`.
