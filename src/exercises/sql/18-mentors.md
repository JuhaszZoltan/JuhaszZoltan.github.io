---
title: Ki kit tanít be?
chapter: 6.5
level: 3
database: shelter
---
Az önkéntesek mentora is önkéntes: a `mentor_id` ugyanarra a táblára mutat. Írasd ki minden önkéntes nevét (`volunteer`) és a mentoráét (`mentor`). Akinek nincs mentora, annál `NULL` álljon.

## Kiindulás
```sql
SELECT 
```

## Tippek
- Ugyanaz a tábla kétszer kell, két álnévvel: `volunteers v` és `volunteers m`.
- Akinek nincs mentora, az se vesszen el: `LEFT JOIN`.

## Megoldás
```sql
SELECT v.name AS volunteer, m.name AS mentor
FROM volunteers v
LEFT JOIN volunteers m ON v.mentor_id = m.id;
```

## Tipikus hibák
Halász Nóra kimaradt, mert neki nincs mentora. Balról kapcsolj.
```sql
SELECT v.name AS volunteer, m.name AS mentor FROM volunteers v JOIN volunteers m ON v.mentor_id = m.id;
```

Megfordult az irány: ez azt mutatja, kinek ki a tanítványa. A `v` mentora az, akinek az `id`-je a `v.mentor_id`.
```sql
SELECT v.name AS volunteer, m.name AS mentor FROM volunteers v LEFT JOIN volunteers m ON m.mentor_id = v.id;
```
