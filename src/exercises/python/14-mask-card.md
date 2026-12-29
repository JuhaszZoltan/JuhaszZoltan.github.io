---
title: Takart kártyaszám
chapter: 7.7
level: 2
---
A nyugtán a bankkártya számából csak az utolsó négy számjegy látszik. Írj `mask_card(number: str) -> str` függvényt, amely a többi **számjegy** helyére csillagot tesz, a szóközöket viszont a helyükön hagyja:

`"5123 4567 8901 2345"` → `"**** **** **** 2345"`

A szám szóköz nélkül is jöhet (`"51234567"` → `"****4567"`). Legfeljebb négy karakteres szöveg változatlanul jöjjön vissza. Feltételezheted, hogy az utolsó négy karakter számjegy.

## Kiindulás
```python
def mask_card(number: str) -> str:
    # ide írd a megoldást, és cseréld le a return sort
    return ""


print(mask_card("5123 4567 8901 2345"))
```

## Tippek
- Építs új szöveget karakterenként: gyűjtőváltozó `""` kezdőértékkel, ahogy az 5. fejezetben.
- Tudnod kell, hol jársz, ezért indexszel menj végig. Az utolsó négy karakter ott kezdődik, ahol `i >= len(number) - 4`.
- A karakter változatlan marad, ha szóköz, **vagy** az utolsó négy közé esik. Minden más esetben csillag kerül a helyére.

## Megoldás
```python
def mask_card(number: str) -> str:
    result: str = ""
    for i in range(len(number)):
        if number[i] == " " or i >= len(number) - 4:
            result += number[i]
        else:
            result += "*"
    return result


print(mask_card("5123 4567 8901 2345"))
```

## Ellenőrzés
```python
test(call='mask_card("5123 4567 8901 2345")', expect="**** **** **** 2345")
test(call='mask_card("51234567")', expect="****4567")
test(call='mask_card("4567")', expect="4567")
test(call='mask_card("12")', expect="12")
test(call='mask_card("12 3456")', expect="** 3456")
```

## Tipikus hibák
A takarás mindig ugyanolyan hosszú. A csillagok számát a kapott szövegből kell kiszámolni, mert a szám szóköz nélkül, vagy rövidebben is jöhet.
```python
def mask_card(number: str) -> str:
    return "**** **** **** " + number[-4:]
```

A szóközök helyére is csillag került. A szóköz maradjon szóköz, bárhol áll.
```python
def mask_card(number: str) -> str:
    result: str = ""
    for i in range(len(number)):
        if i >= len(number) - 4:
            result += number[i]
        else:
            result += "*"
    return result


print(mask_card("5123 4567 8901 2345"))
```

Csak három számjegy maradt látható. Az utolsó négy karakter a `len(number) - 4` indexnél kezdődik, és az is közéjük tartozik: `>=`.
```python
def mask_card(number: str) -> str:
    result: str = ""
    for i in range(len(number)):
        if number[i] == " " or i > len(number) - 4:
            result += number[i]
        else:
            result += "*"
    return result


print(mask_card("5123 4567 8901 2345"))
```

## Megjegyzés
Rövid szövegnél a `len(number) - 4` negatív vagy nulla, így minden index nagyobb vagy egyenlő nála: a külön eset magától megoldódik.
