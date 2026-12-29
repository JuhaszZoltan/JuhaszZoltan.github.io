---
title: Lépcső
chapter: 5.6
level: 2
---
Kérd be a lépcsőfokok számát, és rajzolj jobbra emelkedő lépcsőt `#` jelekből. A sorok végén ne legyen semmi, az elején szóközök álljanak.

Minta (4):

```text
   #
  ##
 ###
####
```

## Tippek
- Írd fel egy táblázatba: az 1., 2., 3., 4. sorban hány szóköz és hány `#` van?
- Az i. sorban `i` darab `#` áll. Szóközből annyi kell, amennyi a teljes szélességig hiányzik.
- Szöveget szorozhatsz számmal: `" " * 3`. A két részt `+` jellel fűzd össze.

## Megoldás
```python
height: int = int(input("Lépcsőfokok száma: "))
for i in range(1, height + 1):
    print(" " * (height - i) + "#" * i)
```

## Ellenőrzés
```python
test("4 fok", inputs=[4], output="""
       #
      ##
     ###
    ####
""")
test("1 fok", inputs=[1], output="#")
test("6 fok", inputs=[6], output="""
         #
        ##
       ###
      ####
     #####
    ######
""")
```

## Tipikus hibák
A lépcső jó, csak a bal szélre tapadt. Minden sor elejére annyi szóköz kell, ahány `#` hiányzik a teljes szélességből.
```python
height: int = int(input("Lépcsőfokok száma: "))
for i in range(1, height + 1):
    print("#" * i)
```

Minden sor eggyel beljebb kezdődik. A vessző helyére a `print()` még egy szóközt tesz; a két részt `+` jellel fűzd össze.
```python
height: int = int(input("Lépcsőfokok száma: "))
for i in range(1, height + 1):
    print(" " * (height - i), "#" * i)
```

Az első sor üres, a legalsó fok pedig hiányzik. A `range(height)` 0-tól indul és eggyel előbb megáll, neked 1-től `height`-ig kell.
```python
height: int = int(input("Lépcsőfokok száma: "))
for i in range(height):
    print(" " * (height - i) + "#" * i)
```

## Megjegyzés
Ha a két részt vesszővel adnád át a `print()`-nek, közéjük még egy szóköz kerülne, és elcsúszna a rajz.
