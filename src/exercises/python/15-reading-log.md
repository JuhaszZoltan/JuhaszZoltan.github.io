---
title: Olvasónapló
chapter: 8.8
level: 2
---
Egy lista azt tárolja, naponta hány oldalt olvastál. Írj három függvényt:

- `total_pages(pages: list[int]) -> int`: az összes oldal;
- `average_on_reading_days(pages: list[int]) -> float`: az átlag **csak azokon a napokon**, amikor olvastál. Ha egyetlen napon sem olvastál, az eredmény 0;
- `days_over(pages: list[int], limit: int) -> list[int]`: azoknak a napoknak a sorszáma, amikor `limit`-nél **több** oldalt olvastál. A sorszám 1-től indul.

A `sum()` nélkül, ciklussal dolgozz.

## Kiindulás
```python
def total_pages(pages: list[int]) -> int:
    # ide írd a megoldást, és cseréld le a return sort
    return 0


def average_on_reading_days(pages: list[int]) -> float:
    # ide írd a megoldást, és cseréld le a return sort
    return 0


def days_over(pages: list[int], limit: int) -> list[int]:
    # ide írd a megoldást, és cseréld le a return sort
    return []


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

## Tippek
- Az összegzés mintája: gyűjtőváltozó 0-val, a ciklusban `+=`, a ciklus **után** `return`.
- Az átlaghoz két gyűjtőváltozó kell: az összeg és az olvasós napok száma. Osztás előtt nézd meg, hogy a darabszám nem 0.
- A sorszámokhoz indexes ciklus kell. Az eredménylistába `i + 1` kerül.

## Megoldás
```python
def total_pages(pages: list[int]) -> int:
    total: int = 0
    for page_count in pages:
        total += page_count
    return total


def average_on_reading_days(pages: list[int]) -> float:
    reading_days: int = 0
    for page_count in pages:
        if page_count > 0:
            reading_days += 1
    if reading_days == 0:
        return 0
    return total_pages(pages) / reading_days


def days_over(pages: list[int], limit: int) -> list[int]:
    result: list[int] = []
    for i in range(len(pages)):
        if pages[i] > limit:
            result.append(i + 1)
    return result


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

## Ellenőrzés
```python
test(call="total_pages([20, 0, 35, 12, 0, 0, 53])", expect=120)
test(call="total_pages([])", expect=0)
test(call="average_on_reading_days([20, 0, 35, 12, 0, 0, 53])", expect=30.0)
test(call="average_on_reading_days([0, 0, 0])", expect=0)
test(call="days_over([20, 0, 35, 12, 0, 0, 53], 20)", expect=[3, 7])
test(call="days_over([5, 6], 10)", expect=[])
```

## Kikötések
- tilos: `sum(` | Itt a saját ciklusod számoljon, a `sum()` nélkül.

## Tipikus hibák
Az összegzés az első napnál véget ért, mert a `return` a ciklus belsejében áll. Csak a ciklus után térj vissza, amikor már minden elem benne van.
```python
def total_pages(pages: list[int]) -> int:
    total: int = 0
    for page_count in pages:
        total += page_count
        return total


def average_on_reading_days(pages: list[int]) -> float:
    reading_days: int = 0
    for page_count in pages:
        if page_count > 0:
            reading_days += 1
    if reading_days == 0:
        return 0
    return total_pages(pages) / reading_days


def days_over(pages: list[int], limit: int) -> list[int]:
    result: list[int] = []
    for i in range(len(pages)):
        if pages[i] > limit:
            result.append(i + 1)
    return result


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

Az átlagnál az összes nappal osztottál. Csak azokat a napokat számold, amikor az oldalszám nagyobb 0-nál.
```python
def total_pages(pages: list[int]) -> int:
    total: int = 0
    for page_count in pages:
        total += page_count
    return total


def average_on_reading_days(pages: list[int]) -> float:
    reading_days: int = 0
    for page_count in pages:
        reading_days += 1
    if reading_days == 0:
        return 0
    return total_pages(pages) / reading_days


def days_over(pages: list[int], limit: int) -> list[int]:
    result: list[int] = []
    for i in range(len(pages)):
        if pages[i] > limit:
            result.append(i + 1)
    return result


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

A napok sorszáma eggyel kisebb a kelleténél. Az index 0-ról indul, az első nap sorszáma 1.
```python
def total_pages(pages: list[int]) -> int:
    total: int = 0
    for page_count in pages:
        total += page_count
    return total


def average_on_reading_days(pages: list[int]) -> float:
    reading_days: int = 0
    for page_count in pages:
        if page_count > 0:
            reading_days += 1
    if reading_days == 0:
        return 0
    return total_pages(pages) / reading_days


def days_over(pages: list[int], limit: int) -> list[int]:
    result: list[int] = []
    for i in range(len(pages)):
        if pages[i] > limit:
            result.append(i)
    return result


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

Az a nap is bekerült, amelyiken pontosan `limit` oldalt olvastál. A „több” a határt nem jelenti: `>`.
```python
def total_pages(pages: list[int]) -> int:
    total: int = 0
    for page_count in pages:
        total += page_count
    return total


def average_on_reading_days(pages: list[int]) -> float:
    reading_days: int = 0
    for page_count in pages:
        if page_count > 0:
            reading_days += 1
    if reading_days == 0:
        return 0
    return total_pages(pages) / reading_days


def days_over(pages: list[int], limit: int) -> list[int]:
    result: list[int] = []
    for i in range(len(pages)):
        if pages[i] >= limit:
            result.append(i + 1)
    return result


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

A `days_over()` az oldalszámokat gyűjtötte össze, a feladat a napok sorszámát kéri.
```python
def total_pages(pages: list[int]) -> int:
    total: int = 0
    for page_count in pages:
        total += page_count
    return total


def average_on_reading_days(pages: list[int]) -> float:
    reading_days: int = 0
    for page_count in pages:
        if page_count > 0:
            reading_days += 1
    if reading_days == 0:
        return 0
    return total_pages(pages) / reading_days


def days_over(pages: list[int], limit: int) -> list[int]:
    result: list[int] = []
    for i in range(len(pages)):
        if pages[i] > limit:
            result.append(pages[i])
    return result


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

Ha egyetlen napon sem olvastál, a program nullával oszt, és leáll. Osztás előtt vizsgáld meg a darabszámot.
Minta: `/`
```python
def total_pages(pages: list[int]) -> int:
    total: int = 0
    for page_count in pages:
        total += page_count
    return total


def average_on_reading_days(pages: list[int]) -> float:
    reading_days: int = 0
    for page_count in pages:
        if page_count > 0:
            reading_days += 1
    return total_pages(pages) / reading_days


def days_over(pages: list[int], limit: int) -> list[int]:
    result: list[int] = []
    for i in range(len(pages)):
        if pages[i] > limit:
            result.append(i + 1)
    return result


week: list[int] = [20, 0, 35, 12, 0, 0, 53]
print(total_pages(week))
print(average_on_reading_days(week))
print(days_over(week, 20))
```

## Megjegyzés
Az átlag függvénye az összeget a már kész `total_pages()` függvénnyel számolja: ami egyszer megvan, azt ne írd meg újra. A 0 oldalas napok az összeget nem változtatják meg, ezért ez így is helyes.
