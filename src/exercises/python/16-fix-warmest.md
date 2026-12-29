---
title: Javítsd ki: téli csúcs
chapter: 9.1
level: 2
---
Ez a függvény a legmelegebb nap hőmérsékletét keresi. Nyáron jól működik, egy januári héten viszont 0 fokot ad vissza, pedig végig fagyott.

Javítsd ki úgy, hogy bármilyen (nem üres) listára jó legyen. A `max()` függvényt ne használd: a hibát keresd meg, ne kerüld meg.

## Kiindulás
```python
def warmest(temperatures: list[int]) -> int:
    best: int = 0
    for temperature in temperatures:
        if temperature > best:
            best = temperature
    return best


print(warmest([24, 31, 28]))
print(warmest([-7, -3, -12]))
```

## Tippek
- Kövesd végig papíron a `[-7, -3, -12]` listát: mikor lesz igaz a feltétel?
- A kezdőérték a baj: a 0 nem szerepel a listában, mégis ő nyer.
- Olyan kezdőérték kell, amely biztosan a lista eleme.

## Megoldás
```python
def warmest(temperatures: list[int]) -> int:
    best: int = temperatures[0]
    for temperature in temperatures:
        if temperature > best:
            best = temperature
    return best


print(warmest([24, 31, 28]))
print(warmest([-7, -3, -12]))
```

## Ellenőrzés
```python
test(call="warmest([24, 31, 28])", expect=31)
test(call="warmest([-7, -3, -12])", expect=-3)
test(call="warmest([-5])", expect=-5)
test(call="warmest([-150, -120, -130])", expect=-120)
test(call="warmest([0, -1])", expect=0)
```

## Kikötések
- tilos: `max(`, `sorted(` | Itt a ciklust kell kijavítani, nem kiváltani.

## Tipikus hibák
A januári hét már jó, a −120 fokos listánál viszont olyan szám jött ki, amely nincs is a listában. Bármilyen számot írsz be kezdőértéknek, lehet nála kisebb adat. A lista egyik elemével indulj.
```python
def warmest(temperatures: list[int]) -> int:
    best: int = -100
    for temperature in temperatures:
        if temperature > best:
            best = temperature
    return best


print(warmest([24, 31, 28]))
print(warmest([-7, -3, -12]))
```

## Hibás próbák
```python
def warmest(temperatures: list[int]) -> int:
    return max(temperatures)
```

## Megjegyzés
Szélsőérték keresésekor a kezdőérték mindig a lista első eleme. Egy „elég kicsi” szám (például −100) csak addig jó, amíg nem jön nála is kisebb adat: a negyedik próba éppen ezt vizsgálja.
