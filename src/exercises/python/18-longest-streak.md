---
title: Leghosszabb sorozat
chapter: 9.2
level: 3
---
Az edzésnaplóban minden naphoz egy lépésszám tartozik. Írj `longest_streak(steps: list[int], goal: int) -> int` függvényt: hány **egymást követő** napon sikerült legfeljebb elérni a célt? A cél akkor teljesül, ha a lépésszám legalább `goal`.

Példa: `longest_streak([9000, 12000, 11000, 4000, 10000], 10000)` → `2`

## Kiindulás
```python
def longest_streak(steps: list[int], goal: int) -> int:
    # ide írd a megoldást, és cseréld le a return sort
    return 0


print(longest_streak([9000, 12000, 11000, 4000, 10000], 10000))
```

## Tippek
- Két változó kell: a **mostani** sorozat hossza és az eddigi **leghosszabb**.
- Sikeres napon a mostani sorozat nő eggyel. Sikertelen napon mi történik vele?
- Minden növelés után nézd meg, hogy a mostani hosszabb-e az eddigi legjobbnál. Ha ezt csak a sorozat végén nézed, a lista végén futó sorozat kimarad.

## Megoldás
```python
def longest_streak(steps: list[int], goal: int) -> int:
    current: int = 0
    longest: int = 0
    for step_count in steps:
        if step_count >= goal:
            current += 1
            if current > longest:
                longest = current
        else:
            current = 0
    return longest


print(longest_streak([9000, 12000, 11000, 4000, 10000], 10000))
```

## Ellenőrzés
```python
test(call="longest_streak([9000, 12000, 11000, 4000, 10000], 10000)", expect=2)
test(call="longest_streak([4000, 10000, 10500, 13000], 10000)", expect=3)
test(call="longest_streak([1000, 2000], 10000)", expect=0)
test(call="longest_streak([12000, 12000, 0, 12000], 10000)", expect=2)
test(call="longest_streak([], 10000)", expect=0)
```

## Tipikus hibák
A lista végén futó sorozat kimaradt, mert csak a megszakadásnál hasonlítasz. Minden növelés után nézd meg, hogy a mostani sorozat hosszabb-e az eddigi legjobbnál.
```python
def longest_streak(steps: list[int], goal: int) -> int:
    current: int = 0
    longest: int = 0
    for step_count in steps:
        if step_count >= goal:
            current += 1
        else:
            if current > longest:
                longest = current
            current = 0
    return longest


print(longest_streak([9000, 12000, 11000, 4000, 10000], 10000))
```

Az összes sikeres nap számát kaptad, nem a leghosszabb sorozatét. Sikertelen napon a mostani sorozat hossza legyen megint 0.
```python
def longest_streak(steps: list[int], goal: int) -> int:
    current: int = 0
    longest: int = 0
    for step_count in steps:
        if step_count >= goal:
            current += 1
            if current > longest:
                longest = current
    return longest


print(longest_streak([9000, 12000, 11000, 4000, 10000], 10000))
```

Az utolsó sorozat hosszát adtad vissza. Az eddigi leghosszabbat külön változóban jegyezd meg.
```python
def longest_streak(steps: list[int], goal: int) -> int:
    current: int = 0
    longest: int = 0
    for step_count in steps:
        if step_count >= goal:
            current += 1
            if current > longest:
                longest = current
        else:
            current = 0
    return current


print(longest_streak([9000, 12000, 11000, 4000, 10000], 10000))
```

## Megjegyzés
Ez a megszámlálás és a maximumkiválasztás összeépítve, egyetlen bejárással. A második próba a lista végén futó sorozatot vizsgálja: itt szokás hibázni.
