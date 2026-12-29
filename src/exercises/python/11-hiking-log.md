---
title: Túranapló
chapter: 6.6
level: 1
---
Egy túrázó egyetlen sorban írta fel, hány kilométert ment naponta, pontosvesszővel elválasztva. A 0 pihenőnapot jelent. Kérd be a sort, írd ki naponként, mi történt, a végén pedig az összes kilométert.

Minta (`12;8;0;15`):

```text
1. nap: 12 km
2. nap: 8 km
3. nap: pihenő
4. nap: 15 km
Összesen: 35 km
```

## Tippek
- A `split(";")` listát ad, de a lista elemei szövegek.
- A nap sorszáma is kell, ezért indexszel járd be a listát. A sorszám az index plusz egy.
- A távolságot a cikluson belül alakítsd számmá: `int(parts[i])`.

## Megoldás
```python
parts: list[str] = input("Napi távolságok: ").split(";")
total: int = 0
for i in range(len(parts)):
    distance: int = int(parts[i])
    if distance == 0:
        print(f"{i + 1}. nap: pihenő")
    else:
        print(f"{i + 1}. nap: {distance} km")
    total += distance
print(f"Összesen: {total} km")
```

## Ellenőrzés
```python
test("A minta", inputs=["12;8;0;15"], output="""
    1. nap: 12 km
    2. nap: 8 km
    3. nap: pihenő
    4. nap: 15 km
    Összesen: 35 km
""")
test("Egynapos túra", inputs=[21], output="""
    1. nap: 21 km
    Összesen: 21 km
""")
test("Csak pihenő", inputs=["0;0"], output="""
    1. nap: pihenő
    2. nap: pihenő
    Összesen: 0 km
""")
```

## Tipikus hibák
A napok 0-tól számozódnak. Az index 0-ról indul, a naptár 1-ről: a kiíráskor adj hozzá egyet.
```python
parts: list[str] = input("Napi távolságok: ").split(";")
total: int = 0
for i in range(len(parts)):
    distance: int = int(parts[i])
    if distance == 0:
        print(f"{i}. nap: pihenő")
    else:
        print(f"{i}. nap: {distance} km")
    total += distance
print(f"Összesen: {total} km")
```

A pihenőnapnál `0 km` jelent meg. Ha van rá feltételed, nézd meg a típust: a `split()` szövegeket ad, és a `"0" == 0` hamis.
```python
parts: list[str] = input("Napi távolságok: ").split(";")
total: int = 0
for i in range(len(parts)):
    distance: int = int(parts[i])
    if parts[i] == 0:
        print(f"{i + 1}. nap: pihenő")
    else:
        print(f"{i + 1}. nap: {distance} km")
    total += distance
print(f"Összesen: {total} km")
```

## Hibás próbák
```python
parts: list[str] = input("Napi távolságok: ").split(";")
total: int = 0
for i in range(len(parts)):
    distance: int = int(parts[i])
    if distance == 0:
        print(f"{i + 1}. nap: pihenő")
    else:
        print(f"{i + 1}. nap: {distance} km")
    total = distance
print(f"Összesen: {total} km")
```

## Megjegyzés
Egyetlen szám is jó bemenet: ha nincs benne elválasztójel, a `split()` egyelemű listát ad.
