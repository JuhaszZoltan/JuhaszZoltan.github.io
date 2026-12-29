---
title: A következő vonat
chapter: 9.6
level: 2
---
Egy lista a vonatok indulását tárolja percben, éjfél óta számolva, **növekvő sorrendben**. Írj `next_departure(departures: list[int], now: int) -> int` függvényt, amely visszaadja az első olyan vonat **indexét**, amelyet még elérsz. Az éppen most induló vonat még elérhető. Ha ma már nem megy több vonat, az eredmény −1.

Példa: `next_departure([375, 435, 495], 400)` → `1`

## Kiindulás
```python
def next_departure(departures: list[int], now: int) -> int:
    # ide írd a megoldást, és cseréld le a return sort
    return 0


print(next_departure([375, 435, 495], 400))
```

## Tippek
- Ez lineáris keresés, csak a feltétel nem egyenlőség.
- Az első megfelelő vonat kell: amint megvan, a függvény térjen is vissza az indexével.
- A `return -1` a ciklus **után** áll, a ciklussal egy szinten. Ha a cikluson belül, `else` ágban van, a függvény már az első vonatnál feladja.

## Megoldás
```python
def next_departure(departures: list[int], now: int) -> int:
    for i in range(len(departures)):
        if departures[i] >= now:
            return i
    return -1


print(next_departure([375, 435, 495], 400))
```

## Ellenőrzés
```python
test(call="next_departure([375, 435, 495], 400)", expect=1)
test(call="next_departure([375, 435, 495], 0)", expect=0)
test(call="next_departure([375, 435, 495], 435)", expect=1)
test(call="next_departure([375, 435, 495], 496)", expect=-1)
test(call="next_departure([], 100)", expect=-1)
```

## Tipikus hibák
A függvény már az első vonatnál feladta. A `return -1` a ciklus **után** álljon, a ciklussal egy szinten: csak akkor igaz, ha egyik vonat sem volt jó.
```python
def next_departure(departures: list[int], now: int) -> int:
    for i in range(len(departures)):
        if departures[i] >= now:
            return i
        else:
            return -1


print(next_departure([375, 435, 495], 400))
```

Az éppen most induló vonat kimaradt, pedig az még elérhető. A feltételbe az egyenlőség is kell.
```python
def next_departure(departures: list[int], now: int) -> int:
    for i in range(len(departures)):
        if departures[i] > now:
            return i
    return -1


print(next_departure([375, 435, 495], 400))
```

Az indulás idejét adtad vissza, a feladat a vonat **indexét** kéri.
```python
def next_departure(departures: list[int], now: int) -> int:
    for i in range(len(departures)):
        if departures[i] >= now:
            return departures[i]
    return -1


print(next_departure([375, 435, 495], 400))
```

Nem az első elérhető vonatot adta vissza, hanem az utolsót. Amint találsz egyet, térj is vissza vele, ne menjen tovább a ciklus.
```python
def next_departure(departures: list[int], now: int) -> int:
    index: int = -1
    for i in range(len(departures)):
        if departures[i] >= now:
            index = i
    return index


print(next_departure([375, 435, 495], 400))
```

## Megjegyzés
Mivel a lista növekvő, az első találat egyben a leghamarabb induló vonat. Rendezetlen listán ugyanez a függvény rossz vonatot adna.
