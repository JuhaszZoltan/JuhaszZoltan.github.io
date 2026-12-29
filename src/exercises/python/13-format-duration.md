---
title: Film hossza
chapter: 7.3
level: 1
---
Írj `format_duration(minutes: int) -> str` függvényt, amely percekből ilyen szöveget készít: `2 óra 5 perc`. Egy óránál rövidebb filmnél csak a perc szerepeljen (`45 perc`), egész óránál csak az óra (`2 óra`).

A függvény **adja vissza** a szöveget, ne írja ki. Nulla vagy negatív perccel nem kell foglalkoznod.

## Kiindulás
```python
def format_duration(minutes: int) -> str:
    # ide írd a megoldást, és cseréld le a return sort
    return ""


print(format_duration(125))
```

## Tippek
- Az órát az egész osztás (`//`), a maradék percet a `%` adja.
- Három eset van: nincs egész óra, nincs maradék perc, mindkettő van.
- Mindhárom esetben `return` kell. Ha a függvény `print()`-tel végződik, a visszatérési értéke `None`.

## Megoldás
```python
def format_duration(minutes: int) -> str:
    hours: int = minutes // 60
    rest: int = minutes % 60
    if hours == 0:
        return f"{rest} perc"
    if rest == 0:
        return f"{hours} óra"
    return f"{hours} óra {rest} perc"


print(format_duration(125))
```

## Ellenőrzés
```python
test(call="format_duration(125)", expect="2 óra 5 perc")
test(call="format_duration(45)", expect="45 perc")
test(call="format_duration(120)", expect="2 óra")
test(call="format_duration(60)", expect="1 óra")
test(call="format_duration(61)", expect="1 óra 1 perc")
test(call="format_duration(59)", expect="59 perc")
```

## Tipikus hibák
A `0 óra` és a `0 perc` is megjelent. Ha nincs egész óra, vagy nincs maradék perc, az a rész maradjon el: ezekhez külön ág kell.
```python
def format_duration(minutes: int) -> str:
    return f"{minutes // 60} óra {minutes % 60} perc"
```

Az egy óránál rövidebb film már jó, az egész óránál viszont ott a `0 perc`. A nulla maradékot is kezeld külön.
```python
def format_duration(minutes: int) -> str:
    hours: int = minutes // 60
    rest: int = minutes % 60
    if hours == 0:
        return f"{rest} perc"
    return f"{hours} óra {rest} perc"


print(format_duration(125))
```

Az egész óra már jó, a rövid filmnél viszont ott a `0 óra`. Azt is kezeld külön, amikor nincs egész óra.
```python
def format_duration(minutes: int) -> str:
    hours: int = minutes // 60
    rest: int = minutes % 60
    if rest == 0:
        return f"{hours} óra"
    return f"{hours} óra {rest} perc"


print(format_duration(125))
```

Az órák száma tört lett. A `/` törtet ad, az egész órákat a `//` számolja meg.
```python
def format_duration(minutes: int) -> str:
    hours: float = minutes / 60
    rest: int = minutes % 60
    if hours == 0:
        return f"{rest} perc"
    if rest == 0:
        return f"{hours} óra"
    return f"{hours} óra {rest} perc"


print(format_duration(125))
```

## Hibás próbák
```python
def format_duration(minutes: int) -> str:
    print(f"{minutes // 60} óra {minutes % 60} perc")
```

## Megjegyzés
A `return` be is fejezi a függvényt, ezért a második és a harmadik eset elé nem kell `else`.
