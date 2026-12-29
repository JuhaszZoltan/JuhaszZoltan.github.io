---
title: Teherlift
chapter: 4.8
level: 2
---
Egy teherlift legfeljebb **300 kg**-ot bír. Kérd be a csomagok tömegét egyesével (egész szám), amíg a következő csomag már nem fér be, vagy a felhasználó 0-t ír be. Az a csomag, amelyik már nem fér be, nem számít.

Minta (120, 95, 60, 40): a negyedik csomaggal 315 kg lenne.

```text
Csomagok száma: 3
Össztömeg: 275 kg
```

## Tippek
- Az első csomagot a ciklus előtt kérd be, a következőt a ciklusmag végén.
- A ciklus két okból állhat le: a tömeg 0, vagy az összeg a csomaggal már több 300-nál. Amíg egyik sem igaz, mehet tovább: `and`.
- `while weight != 0 and total + weight <= MAX_LOAD:`

## Megoldás
```python
MAX_LOAD: int = 300

total: int = 0
count: int = 0
weight: int = int(input("A csomag tömege (kg, 0 = vége): "))
while weight != 0 and total + weight <= MAX_LOAD:
    total += weight
    count += 1
    weight = int(input("A csomag tömege (kg, 0 = vége): "))
print(f"Csomagok száma: {count}")
print(f"Össztömeg: {total} kg")
```

## Ellenőrzés
```python
test("A minta", inputs=[120, 95, 60, 40], output="""
    Csomagok száma: 3
    Össztömeg: 275 kg
""")
test("Pontosan 300 kg, utána 0", inputs=[100, 200, 0], output="""
    Csomagok száma: 2
    Össztömeg: 300 kg
""")
test("Azonnal 0", inputs=[0], output="""
    Csomagok száma: 0
    Össztömeg: 0 kg
""")
test("Az első sem fér be", inputs=[450], output="""
    Csomagok száma: 0
    Össztömeg: 0 kg
""")
```

## Tipikus hibák
Az a csomag is beszámított, amelyik már nem fért be. Mielőtt hozzáadod, nézd meg, mennyi **lenne** vele az összeg: `total + weight`.
```python
MAX_LOAD: int = 300

total: int = 0
count: int = 0
weight: int = 1
while weight != 0 and total <= MAX_LOAD:
    weight = int(input("Tömeg: "))
    if weight != 0:
        total += weight
        count += 1
print(f"Csomagok száma: {count}")
print(f"Össztömeg: {total} kg")
```

Pontosan 300 kg még befér, a programod viszont már megállt előtte. A határ is megengedett: `<=`.
Minta: `\+\s*\w+\s*<(?!=)`
```python
MAX_LOAD: int = 300

total: int = 0
count: int = 0
weight: int = int(input("A csomag tömege (kg, 0 = vége): "))
while weight != 0 and total + weight < MAX_LOAD:
    total += weight
    count += 1
    weight = int(input("A csomag tömege (kg, 0 = vége): "))
print(f"Csomagok száma: {count}")
print(f"Össztömeg: {total} kg")
```

## Megjegyzés
A feltétel azt nézi, mi **lenne**, ha a csomag bekerülne (`total + weight`). Aki csak a `total` értékét vizsgálja, az a csomagot előbb berakja, és utána veszi észre, hogy sok.
