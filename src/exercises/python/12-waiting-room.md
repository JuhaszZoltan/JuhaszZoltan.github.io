---
title: Rendelői váró
chapter: 6.10
level: 2
---
Egy orvosi rendelő sorát kezeled. A program soronként egy szót kér, a `vége` szóig:

- ha a szó `kérem`, a sor elején álló beteg bemegy: `Kérem: Anna`. Ha nincs senki, ez jelenjen meg: `Üres a váró.`
- minden más szó egy érkező beteg neve, aki a sor végére áll.

A végén írd ki, hányan maradtak, és kik, érkezési sorrendben.

Minta (`Anna`, `Béla`, `kérem`, `Csilla`, `vége`):

```text
Kérem: Anna
Vár még: 2
Várnak: Béla, Csilla
```

Ha senki nem maradt, a `Várnak:` kezdetű sor ne jelenjen meg.

## Tippek
- A várót egy kezdetben üres lista tárolja. Érkezéskor `append()`.
- A sor elején álló beteg a 0. indexű elem. Kiírás után vedd ki a listából.
- Kivételhez jó a `waiting.remove(waiting[0])`: a `remove()` az első egyező elemet törli, és az éppen a sor eleje. A neveket a `", ".join(waiting)` fűzi össze.

## Megoldás
```python
waiting: list[str] = []
word: str = input("Név, kérem vagy vége: ")
while word != "vége":
    if word == "kérem":
        if len(waiting) == 0:
            print("Üres a váró.")
        else:
            print(f"Kérem: {waiting[0]}")
            waiting.remove(waiting[0])
    else:
        waiting.append(word)
    word = input("Név, kérem vagy vége: ")

print(f"Vár még: {len(waiting)}")
if len(waiting) > 0:
    print("Várnak:", ", ".join(waiting))
```

## Ellenőrzés
```python
test("A minta", inputs=["Anna", "Béla", "kérem", "Csilla", "vége"], output="""
    Kérem: Anna
    Vár még: 2
    Várnak: Béla, Csilla
""")
test("Üres váró", inputs=["kérem", "vége"], output="""
    Üres a váró.
    Vár még: 0
""")
test("Mindenki bement", inputs=["Dóra", "Elek", "kérem", "kérem", "kérem", "vége"], output="""
    Kérem: Dóra
    Kérem: Elek
    Üres a váró.
    Vár még: 0
""")
test("Két azonos név", inputs=["Éva", "Ferenc", "Éva", "kérem", "vége"], output="""
    Kérem: Éva
    Vár még: 2
    Várnak: Ferenc, Éva
""")
```

## Tipikus hibák
Üres váróból hívtál be beteget, és a program leállt: egy üres listának nincs 0. eleme. Előbb nézd meg, van-e benne valaki.
Minta: `\[0\]`
```python
waiting: list[str] = []
word: str = input("Név, kérem vagy vége: ")
while word != "vége":
    if word == "kérem":
        print(f"Kérem: {waiting[0]}")
        waiting.remove(waiting[0])
    else:
        waiting.append(word)
    word = input("Név, kérem vagy vége: ")

print(f"Vár még: {len(waiting)}")
if len(waiting) > 0:
    print("Várnak:", ", ".join(waiting))
```

Az utoljára érkezett beteg ment be. A sor elejét a 0. index jelenti, a `-1` a végét.
```python
waiting: list[str] = []
word: str = input("Név, kérem vagy vége: ")
while word != "vége":
    if word == "kérem":
        if len(waiting) == 0:
            print("Üres a váró.")
        else:
            print(f"Kérem: {waiting[-1]}")
            waiting.remove(waiting[-1])
    else:
        waiting.append(word)
    word = input("Név, kérem vagy vége: ")

print(f"Vár még: {len(waiting)}")
if len(waiting) > 0:
    print("Várnak:", ", ".join(waiting))
```

A nevek listaként jelentek meg, szögletes zárójelben, aposztrófokkal. Olvasható sort a `", ".join(waiting)` készít belőlük.
```python
waiting: list[str] = []
word: str = input("Név, kérem vagy vége: ")
while word != "vége":
    if word == "kérem":
        if len(waiting) == 0:
            print("Üres a váró.")
        else:
            print(f"Kérem: {waiting[0]}")
            waiting.remove(waiting[0])
    else:
        waiting.append(word)
    word = input("Név, kérem vagy vége: ")

print(f"Vár még: {len(waiting)}")
if len(waiting) > 0:
    print("Várnak:", waiting)
```

Üres várónál is megjelent a `Várnak:` sor, név nélkül. Csak akkor írd ki, ha van valaki a listában.
```python
waiting: list[str] = []
word: str = input("Név, kérem vagy vége: ")
while word != "vége":
    if word == "kérem":
        if len(waiting) == 0:
            print("Üres a váró.")
        else:
            print(f"Kérem: {waiting[0]}")
            waiting.remove(waiting[0])
    else:
        waiting.append(word)
    word = input("Név, kérem vagy vége: ")

print(f"Vár még: {len(waiting)}")
if True:
    print("Várnak:", ", ".join(waiting))
```

A behívott beteg a váróban maradt. Kiírás után vedd ki a listából.
```python
waiting: list[str] = []
word: str = input("Név, kérem vagy vége: ")
while word != "vége":
    if word == "kérem":
        if len(waiting) == 0:
            print("Üres a váró.")
        else:
            print(f"Kérem: {waiting[0]}")
    else:
        waiting.append(word)
    word = input("Név, kérem vagy vége: ")

print(f"Vár még: {len(waiting)}")
if len(waiting) > 0:
    print("Várnak:", ", ".join(waiting))
```

## Megjegyzés
Az ilyen tárolónak, ahol az első érkező távozik elsőként, neve is van: **sor** (queue).
