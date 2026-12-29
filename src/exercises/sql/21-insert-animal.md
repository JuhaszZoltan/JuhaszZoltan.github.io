---
title: Új lakó
chapter: 9.1
level: 2
database: shelter
---
2026. október 12-én behoztak egy macskát, **Mázli** a neve. A születési napját nem tudjuk, 3,3 kg, a díja 8000 forint. Vedd fel az `animals` táblába. (A macska `species_id`-je 2, az új azonosító magától kiosztódik.)

## Kiindulás
```sql
INSERT INTO animals ()
VALUES ();
```

## Tippek
- Sorold fel az oszlopokat, amelyeknek értéket adsz: `INSERT INTO animals (name, …) VALUES (…)`.
- A tizedesjel pont: `3.3`. Amit nem tudunk, azt hagyd ki a felsorolásból.

## Megoldás
```sql
INSERT INTO animals (name, species_id, arrived_on, weight_kg, adoption_fee)
VALUES ('Mázli', 2, '2026-10-12', 3.3, 8000);
```

## Tipikus hibák
Mázli születési napját nem tudjuk. Az érkezés napja nem az: maradjon üresen.
```sql
INSERT INTO animals (name, species_id, born_on, arrived_on, weight_kg, adoption_fee) VALUES ('Mázli', 2, '2026-10-12', '2026-10-12', 3.3, 8000);
```

Mázli kutyaként került be. A macska azonosítója 2.
```sql
INSERT INTO animals (name, species_id, arrived_on, weight_kg, adoption_fee) VALUES ('Mázli', 1, '2026-10-12', 3.3, 8000);
```

## Megjegyzés
SQLite-ban az INTEGER PRIMARY KEY magától kap értéket; MariaDB-ben ehhez az AUTO_INCREMENT kell (8. fejezet).
