---
title: Villanyóra
chapter: 2.3
level: 1
---
Kérd be a villanyóra **előző**, majd **mostani** állását (egész számok, kWh). Írd ki a fogyasztást, és a fizetendő összeget egész forintra kerekítve. Egy kWh ára 37,8 Ft: legyen konstans.

Minta (4210 és 4365):

```text
Fogyasztás: 155 kWh
Fizetendő: 5859 Ft
```

A kérdések szövege szabadon választható, az ellenőrzés csak a `print()` sorait nézi.

## Tippek
- A bekért érték szöveg. Számolás előtt alakítsd át: `int(input("…"))`.
- A fogyasztás a mostani és az előző állás különbsége.
- Kerekítés csak a kiíráskor: `{fee:.0f}`.

## Megoldás
```python
UNIT_PRICE: float = 37.8

previous: int = int(input("Előző állás (kWh): "))
current: int = int(input("Mostani állás (kWh): "))
usage: int = current - previous
fee: float = usage * UNIT_PRICE
print(f"Fogyasztás: {usage} kWh")
print(f"Fizetendő: {fee:.0f} Ft")
```

## Ellenőrzés
```python
test("A minta", inputs=[4210, 4365], output="""
    Fogyasztás: 155 kWh
    Fizetendő: 5859 Ft
""")
test("Nem volt fogyasztás", inputs=[800, 800], output="""
    Fogyasztás: 0 kWh
    Fizetendő: 0 Ft
""")
test("Tört forint", inputs=[100, 111], output="""
    Fogyasztás: 11 kWh
    Fizetendő: 416 Ft
""")
```

## Tipikus hibák
A törtrész levágódott: 415,8-ból 415 lett. Az `int()` nem kerekít, az f-stringben a `:.0f` viszont igen.
```python
UNIT_PRICE: float = 37.8

previous: int = int(input("Előző állás (kWh): "))
current: int = int(input("Mostani állás (kWh): "))
usage: int = current - previous
fee: float = usage * UNIT_PRICE
print(f"Fogyasztás: {usage} kWh")
print(f"Fizetendő: {int(fee)} Ft")
```

A fogyasztás negatív lett. A mostani állásból vond ki az előzőt, ne fordítva.
```python
UNIT_PRICE: float = 37.8

previous: int = int(input("Előző állás (kWh): "))
current: int = int(input("Mostani állás (kWh): "))
usage: int = previous - current
fee: float = usage * UNIT_PRICE
print(f"Fogyasztás: {usage} kWh")
print(f"Fizetendő: {fee:.0f} Ft")
```

Az összeg kerekítés nélkül jelent meg. A kapcsos zárójelben, a változó neve után kérj nulla tizedesjegyet: `:.0f`.
```python
UNIT_PRICE: float = 37.8

previous: int = int(input("Előző állás (kWh): "))
current: int = int(input("Mostani állás (kWh): "))
usage: int = current - previous
fee: float = usage * UNIT_PRICE
print(f"Fogyasztás: {usage} kWh")
print(f"Fizetendő: {fee} Ft")
```

## Megjegyzés
A `:.0f` kerekít, az `int()` levágná a törtrészt: 11 kWh ára 415,8 Ft, ebből `int()`-tel 415 lenne.
