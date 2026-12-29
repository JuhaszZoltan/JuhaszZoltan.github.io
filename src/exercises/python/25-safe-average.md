---
title: Hiányos mérések
chapter: 14.4
level: 2
---
Egy szenzor adatai szövegként érkeznek, és néha hibásak: `["21.5", "hiba", "22.0", ""]`. Írj `average_of_valid(values: list[str]) -> float` függvényt, amely a számmá alakítható értékek átlagát adja vissza. A hibásakat hagyja ki. Ha egyetlen jó érték sincs, az eredmény 0.

A negatív és a tört szám is jó érték, ezért az `isdigit()` itt nem segít.

## Kiindulás
```python
def average_of_valid(values: list[str]) -> float:
    # ide írd a megoldást, és cseréld le a return sort
    return 0


print(average_of_valid(["21.5", "hiba", "22.0", ""]))
```

## Tippek
- A `float("hiba")` `ValueError` kivételt dob. Ezt kell elkapnod.
- Írj rá segédfüggvényt: `is_number(text: str) -> bool`. A `try` ágban `return True`, az `except` ágban `return False`.
- A `try` értékenként fusson le. Ha az egész ciklust teszed egyetlen `try` ágba, az első hibánál a maradék is elvész.

## Megoldás
```python
def is_number(text: str) -> bool:
    try:
        float(text)
        return True
    except ValueError:
        return False


def average_of_valid(values: list[str]) -> float:
    total: float = 0
    count: int = 0
    for value in values:
        if is_number(value):
            total += float(value)
            count += 1
    if count == 0:
        return 0
    return total / count


print(average_of_valid(["21.5", "hiba", "22.0", ""]))
```

## Ellenőrzés
```python
test(call='average_of_valid(["21.5", "hiba", "22.0", ""])', expect=21.75)
test(call='average_of_valid(["-4", "-6"])', expect=-5.0)
test(call='average_of_valid(["hiba", ""])', expect=0)
test(call="average_of_valid([])", expect=0)
test(call='average_of_valid(["hiba", "10"])', expect=10.0)
```

## Tipikus hibák
Az első hibás értéknél az egész számolás abbamaradt, mert a ciklus a `try` belsejében van. Értékenként próbáld meg az átalakítást, így a hiba után jöhet a következő.
```python
def average_of_valid(values: list[str]) -> float:
    total: float = 0
    count: int = 0
    try:
        for value in values:
            total += float(value)
            count += 1
    except ValueError:
        print("Hibás érték.")
    if count == 0:
        return 0
    return total / count
```

A hibás értékek is beleszámítottak a darabszámba, ezért kicsi lett az átlag. A számláló csak a jó értéknél nőjön.
```python
def is_number(text: str) -> bool:
    try:
        float(text)
        return True
    except ValueError:
        return False


def average_of_valid(values: list[str]) -> float:
    total: float = 0
    count: int = 0
    for value in values:
        if is_number(value):
            total += float(value)
        count += 1
    if count == 0:
        return 0
    return total / count


print(average_of_valid(["21.5", "hiba", "22.0", ""]))
```

A tört és a negatív szám kimaradt. Az `isdigit()` csak akkor igaz, ha minden karakter számjegy; a `"21.5"` pontja és a `"-4"` mínuszjele nem az.
```python
def is_number(text: str) -> bool:
    try:
        float(text)
        return True
    except ValueError:
        return False


def average_of_valid(values: list[str]) -> float:
    total: float = 0
    count: int = 0
    for value in values:
        if value.isdigit():
            total += float(value)
            count += 1
    if count == 0:
        return 0
    return total / count


print(average_of_valid(["21.5", "hiba", "22.0", ""]))
```

## Megjegyzés
A kivételkezelés egy kis függvénybe került, így a fő függvény ugyanaz a szűrt átlag, mint a 8. fejezetben. Ha a `float()` kivételt dob, a `return True` sor már nem fut le.
