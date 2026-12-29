---
title: Kerékpárkölcsönző
chapter: 3.5
level: 1
---
Kérd be, hány órára kölcsönöznek ki egy kerékpárt (egész szám), és írd ki a díjat:

| Időtartam | Díj |
|---|---|
| legfeljebb 1 óra | 900 Ft |
| legfeljebb 4 óra | 2400 Ft |
| legfeljebb 24 óra | 4200 Ft |

Nulla vagy negatív számra, és 24 óránál többre ezt írja ki: `Ennyi időre nem kölcsönözhető.`

Minta (3 óra): `Díj: 2400 Ft`

## Tippek
- Kezdd a hibás értékekkel: ha azok az első ágban kiesnek, a többi feltétel rövidebb lesz.
- Az `elif` ágakhoz csak akkor jut el a program, ha az előzők nem teljesültek. A második díjnál ezért elég ennyi: `hours <= 4`.
- A „legfeljebb” a határt is jelenti: `<=`, nem `<`.

## Megoldás
```python
hours: int = int(input("Hány órára? "))
if hours <= 0 or hours > 24:
    print("Ennyi időre nem kölcsönözhető.")
elif hours <= 1:
    print("Díj: 900 Ft")
elif hours <= 4:
    print("Díj: 2400 Ft")
else:
    print("Díj: 4200 Ft")
```

## Ellenőrzés
```python
test("3 óra", inputs=[3], output="Díj: 2400 Ft")
test("Határ: 1 óra", inputs=[1], output="Díj: 900 Ft")
test("Határ: 4 óra", inputs=[4], output="Díj: 2400 Ft")
test("5 óra", inputs=[5], output="Díj: 4200 Ft")
test("Határ: 24 óra", inputs=[24], output="Díj: 4200 Ft")
test("25 óra", inputs=[25], output="Ennyi időre nem kölcsönözhető.")
test("0 óra", inputs=[0], output="Ennyi időre nem kölcsönözhető.")
```

## Tipikus hibák
Pontosan 4 óránál a drágább díj jött ki. A „legfeljebb 4 óra” a 4-et is jelenti, ezért `<=` kell.
```python
hours: int = int(input("Hány órára? "))
if hours <= 0 or hours > 24:
    print("Ennyi időre nem kölcsönözhető.")
elif hours <= 1:
    print("Díj: 900 Ft")
elif hours < 4:
    print("Díj: 2400 Ft")
else:
    print("Díj: 4200 Ft")
```

Nulla órára is díjat írt ki. A tartomány alját is vizsgáld meg, még az első díj előtt.
```python
hours: int = int(input("Hány órára? "))
if hours > 24:
    print("Ennyi időre nem kölcsönözhető.")
elif hours <= 1:
    print("Díj: 900 Ft")
elif hours <= 4:
    print("Díj: 2400 Ft")
else:
    print("Díj: 4200 Ft")
```

24 óra fölött is díjat írt ki. A tartomány tetejét is vizsgáld meg.
```python
hours: int = int(input("Hány órára? "))
if hours <= 0:
    print("Ennyi időre nem kölcsönözhető.")
elif hours <= 1:
    print("Díj: 900 Ft")
elif hours <= 4:
    print("Díj: 2400 Ft")
else:
    print("Díj: 4200 Ft")
```

Egyszerre több sor is megjelent. Az egymás alatti `if`-ek egymástól függetlenül futnak le; az `elif` csak akkor jut szóhoz, ha az előző ágak nem teljesültek.
```python
hours: int = int(input("Hány órára? "))
if hours <= 0 or hours > 24:
    print("Ennyi időre nem kölcsönözhető.")
if hours <= 1:
    print("Díj: 900 Ft")
if hours <= 4:
    print("Díj: 2400 Ft")
else:
    print("Díj: 4200 Ft")
```

## Megjegyzés
Az ellenőrzés szándékosan a határokat próbálja: 1, 4 és 24 óra. A saját programjaidnál is ezekkel az értékekkel érdemes kezdeni.
