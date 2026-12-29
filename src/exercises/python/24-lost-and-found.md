---
title: Talált tárgyak
chapter: 13.4
level: 2
---
A portára leadott tárgyakat egy lista tárolja, többször is szerepelhet ugyanaz. Írj `count_items(items: list[str]) -> dict[str, int]` függvényt: a kulcs a tárgy neve kisbetűvel, az érték az, hányszor adták le. A nagybetűvel írt tárgy ugyanannak számít.

Példa: `count_items(["sapka", "kulcs", "Sapka"])` → `{"sapka": 2, "kulcs": 1}`

## Kiindulás
```python
def count_items(items: list[str]) -> dict[str, int]:
    # ide írd a megoldást, és cseréld le a return sort
    return {}


print(count_items(["sapka", "kulcs", "Sapka"]))
```

## Tippek
- Üres szótárral indulj: `counts: dict[str, int] = {}`.
- Két eset van: a kulcs már bent van (növeld), vagy most látod először (1 lesz).
- Előbb alakítsd kisbetűsre a nevet, és a szótárban végig ezt a változót használd.

## Megoldás
```python
def count_items(items: list[str]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for item in items:
        name: str = item.lower()
        if name in counts:
            counts[name] += 1
        else:
            counts[name] = 1
    return counts


print(count_items(["sapka", "kulcs", "Sapka"]))
```

## Ellenőrzés
```python
test(call='count_items(["sapka", "kulcs", "Sapka"])', expect={"sapka": 2, "kulcs": 1})
test(call="count_items([])", expect={})
test(call='count_items(["KESZTYŰ", "kesztyű", "Kesztyű"])', expect={"kesztyű": 3})
test(call='count_items(["esernyő"])', expect={"esernyő": 1})
```

## Tipikus hibák
A `Sapka` és a `sapka` külön kulcs lett. Alakítsd kisbetűsre a nevet, mielőtt a szótárhoz nyúlsz.
```python
def count_items(items: list[str]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for item in items:
        name: str = item
        if name in counts:
            counts[name] += 1
        else:
            counts[name] = 1
    return counts


print(count_items(["sapka", "kulcs", "Sapka"]))
```

Az ismétlődő tárgynál is 1 maradt az érték. Ha a kulcs már bent van, növelni kell. Ha van ilyen ágad, nézd meg, hogy a feltétel is a **kisbetűs** nevet keresi-e.
```python
def count_items(items: list[str]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for item in items:
        name: str = item.lower()
        if item in counts:
            counts[name] += 1
        else:
            counts[name] = 1
    return counts


print(count_items(["sapka", "kulcs", "Sapka"]))
```

## Hibás próbák
```python
def count_items(items: list[str]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for item in items:
        counts[item.lower()] = 1
    return counts
```

## Megjegyzés
Listával ehhez két lépés kellene: a különböző nevek kigyűjtése, utána nevenként egy újabb bejárás. A szótár egyetlen bejárással elkészül.
