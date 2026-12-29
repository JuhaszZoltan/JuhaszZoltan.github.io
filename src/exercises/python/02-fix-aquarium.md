---
title: Javítsd ki: akvárium
chapter: 1.5
level: 1
---
A programban **négy hiba** van. Három miatt el sem indul vagy leáll, a negyedik miatt rossz számot ír ki. Javítsd ki úgy, hogy ez legyen a kimenet:

```text
Akvárium
Guppi: 6 db
Neonhal: 10 db
Összesen: 16 hal
```

Az utolsó sorban maradjon összeadás.

## Kiindulás
```python
print("Akvárium)
Print("Guppi: 6 db")
print("Neonhal: 10 db"
print("Összesen:", 6 * 10, "hal")
```

## Tippek
- Haladj felülről lefelé, egyszerre egy hibát javíts, és futtasd újra. A hibaüzenet megmondja a sort.
- Minden megnyitott idézőjelnek és zárójelnek kell párja. A Python a kis- és nagybetűt megkülönbözteti.
- Ha a program már lefut, nézd meg az utolsó sort: a `*` szoroz, neked összeadás kell.

## Megoldás
```python
print("Akvárium")
print("Guppi: 6 db")
print("Neonhal: 10 db")
print("Összesen:", 6 + 10, "hal")
```

## Ellenőrzés
```python
test("A javított kimenet", output="""
    Akvárium
    Guppi: 6 db
    Neonhal: 10 db
    Összesen: 16 hal
""")
```

## Kikötések
- tilos: `16` | Az utolsó sorban maradjon összeadás, az eredményt a program számolja ki.

## Tipikus hibák
Az első három hiba megvan, a program lefut. Az utolsó sor viszont szoroz: a `*` helyére összeadás kell.
```python
print("Akvárium")
print("Guppi: 6 db")
print("Neonhal: 10 db")
print("Összesen:", 6 * 10, "hal")
```

## Hibás próbák
```python
print("Akvárium")
print("Guppi: 6 db")
print("Neonhal: 10 db")
print("Összesen:", 16, "hal")
```

## Megjegyzés
Az első három hibát a Python megtalálja helyetted. A negyediket nem: a program lefut, csak rosszat számol. Ezért kell a kimenetet mindig összevetni azzal, amit vársz.
