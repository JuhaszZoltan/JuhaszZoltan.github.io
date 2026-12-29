---
title: Melyik évszak?
chapter: 3.10
level: 2
---
Kérd be egy hónap sorszámát, és írd ki, melyik évszakba esik: `tél`, `tavasz`, `nyár` vagy `ősz`. A tél a 12., az 1. és a 2. hónap. Ha a szám nem 1 és 12 közé esik, ezt írd ki: `Nincs ilyen hónap.`

Minta (4): `tavasz`

## Tippek
- Tizenkét ág helyett öt is elég. Szűrd ki először a hibás számot.
- A tél a kakukktojás: a 12 nem az 1 és a 2 mellett van. Itt `or` kell.
- Ha a tél és a hibás szám már kiesett, a tavaszhoz elég ennyi: `month <= 5`.

## Megoldás
```python
month: int = int(input("Hónap (1-12): "))
if month < 1 or month > 12:
    print("Nincs ilyen hónap.")
elif month == 12 or month <= 2:
    print("tél")
elif month <= 5:
    print("tavasz")
elif month <= 8:
    print("nyár")
else:
    print("ősz")
```

## Ellenőrzés
```python
test("Április", inputs=[4], output="tavasz")
test("Január", inputs=[1], output="tél")
test("Február", inputs=[2], output="tél")
test("Március", inputs=[3], output="tavasz")
test("Május", inputs=[5], output="tavasz")
test("Június", inputs=[6], output="nyár")
test("Július", inputs=[7], output="nyár")
test("Augusztus", inputs=[8], output="nyár")
test("Szeptember", inputs=[9], output="ősz")
test("Október", inputs=[10], output="ősz")
test("November", inputs=[11], output="ősz")
test("December", inputs=[12], output="tél")
test("13", inputs=[13], output="Nincs ilyen hónap.")
test("0", inputs=[0], output="Nincs ilyen hónap.")
```

## Tipikus hibák
A december ősz lett. A tél két darabból áll: a 12. hónap, meg az 1. és a 2. A kettőt `or` köti össze.
```python
month: int = int(input("Hónap (1-12): "))
if month < 1 or month > 12:
    print("Nincs ilyen hónap.")
elif month <= 2:
    print("tél")
elif month <= 5:
    print("tavasz")
elif month <= 8:
    print("nyár")
else:
    print("ősz")
```

A 0-ra és a 13-ra is évszakot írt ki. Ezeket az első ágban szűrd ki. Ha van ilyen ágad, nézd meg, hogy `or` áll-e benne: egy szám nem lehet egyszerre 1-nél kisebb **és** 12-nél nagyobb.
```python
month: int = int(input("Hónap (1-12): "))
if month < 1 and month > 12:
    print("Nincs ilyen hónap.")
elif month == 12 or month <= 2:
    print("tél")
elif month <= 5:
    print("tavasz")
elif month <= 8:
    print("nyár")
else:
    print("ősz")
```

A május nyár lett. A tavasz a 3., a 4. és az 5. hónap, tehát az 5 is beletartozik: `<=`.
```python
month: int = int(input("Hónap (1-12): "))
if month < 1 or month > 12:
    print("Nincs ilyen hónap.")
elif month == 12 or month <= 2:
    print("tél")
elif month < 5:
    print("tavasz")
elif month <= 8:
    print("nyár")
else:
    print("ősz")
```

A június tavasz lett. A tavasz a 3., a 4. és az 5. hónap, a nyár a 6. hónappal kezdődik.
```python
month: int = int(input("Hónap (1-12): "))
if month < 1 or month > 12:
    print("Nincs ilyen hónap.")
elif month == 12 or month <= 2:
    print("tél")
elif month <= 6:
    print("tavasz")
elif month <= 8:
    print("nyár")
else:
    print("ősz")
```

## Hibás próbák
```python
month: int = int(input("Hónap (1-12): "))
if month < 1 or month > 12:
    print("Nincs ilyen hónap.")
elif month == 12 or month <= 2:
    print("tél")
elif month <= 5:
    print("tavasz")
elif month <= 9:
    print("nyár")
else:
    print("ősz")
```

```python
month: int = int(input("Hónap (1-12): "))
if month < 1 or month > 12:
    print("Nincs ilyen hónap.")
elif month == 12 or month <= 2:
    print("tél")
elif month <= 5:
    print("tavasz")
elif month <= 8:
    print("nyár")
elif month == 10:
    print("tél")
else:
    print("ősz")
```

## Megjegyzés
Az ágak sorrendje rövidíti a feltételeket: mindegyik ág felhasználja, hogy az előzők nem teljesültek.
