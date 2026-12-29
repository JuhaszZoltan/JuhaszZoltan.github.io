---
title: Sporteszközök
chapter: 10.8
level: 3
---
Egy kölcsönző eszközeit a `ROWS` lista tartalmazza: név; típus; napi díj; hányszor vitték el idén. A lista készen van, az osztályt és a válaszokat te írod meg.

1. Hány eszköz van?
2. Melyik hozta a legtöbb bevételt, és mennyit? (A bevétel a napi díj és a kölcsönzések szorzata.)
3. Kérj be egy típust, és sorold fel az oda tartozó eszközöket. Ha nincs ilyen: `Nincs ilyen típus.`

Minta (`téli`):

```text
Eszközök száma: 6
A legtöbb bevétel: SUP deszka (216000 Ft)
- Síléc
- Korcsolya
```

## Kiindulás
```python
ROWS: list[str] = [
    "Síléc;téli;5500;31",
    "SUP deszka;vízi;4500;48",
    "Kajak;vízi;6000;35",
    "Korcsolya;téli;1200;90",
    "Teniszütő;labdás;900;64",
    "Röplabda;labdás;400;22",
]


# ide írd az Equipment osztályt, alá a programot
```

## Tippek
- Előbb az osztály és az objektumlista legyen meg, és írd ki a darabszámot. A kérdések csak utána jöjjenek.
- A bevétel számított adat: írj rá `income() -> int` metódust. A maximumkiválasztás változója maga az objektum legyen, így a neve is megmarad.
- A felsorolás közben számold a találatokat. A „nincs ilyen” sor a ciklus után jön, ha a számláló 0.

## Megoldás
```python
ROWS: list[str] = [
    "Síléc;téli;5500;31",
    "SUP deszka;vízi;4500;48",
    "Kajak;vízi;6000;35",
    "Korcsolya;téli;1200;90",
    "Teniszütő;labdás;900;64",
    "Röplabda;labdás;400;22",
]


class Equipment:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.kind: str = parts[1]
        self.daily_fee: int = int(parts[2])
        self.rentals: int = int(parts[3])

    def income(self) -> int:
        return self.daily_fee * self.rentals


items: list[Equipment] = []
for row in ROWS:
    items.append(Equipment(row))
print(f"Eszközök száma: {len(items)}")

best: Equipment = items[0]
for item in items:
    if item.income() > best.income():
        best = item
print(f"A legtöbb bevétel: {best.name} ({best.income()} Ft)")

kind: str = input("Típus: ").strip()
count: int = 0
for item in items:
    if item.kind == kind:
        print(f"- {item.name}")
        count += 1
if count == 0:
    print("Nincs ilyen típus.")
```

## Ellenőrzés
```python
test("Téli", inputs=["téli"], output="""
    Eszközök száma: 6
    A legtöbb bevétel: SUP deszka (216000 Ft)
    - Síléc
    - Korcsolya
""")
test("Vízi", inputs=["vízi"], output="""
    Eszközök száma: 6
    A legtöbb bevétel: SUP deszka (216000 Ft)
    - SUP deszka
    - Kajak
""")
test("Nincs ilyen típus", inputs=["légi"], output="""
    Eszközök száma: 6
    A legtöbb bevétel: SUP deszka (216000 Ft)
    Nincs ilyen típus.
""")
```

## Kikötések
- kell: `class` | Az eszközöket saját osztállyal írd le.
- kell: `for`, `while` | A válaszokat a program a `ROWS` soraiból számolja ki, ciklussal.

## Tipikus hibák
A „Nincs ilyen típus.” minden nem egyező eszköznél megjelent. Erről csak a ciklus **után** dönthetsz, amikor már mindet láttad: számold meg a találatokat.
```python
ROWS: list[str] = [
    "Síléc;téli;5500;31",
    "SUP deszka;vízi;4500;48",
    "Kajak;vízi;6000;35",
    "Korcsolya;téli;1200;90",
    "Teniszütő;labdás;900;64",
    "Röplabda;labdás;400;22",
]


class Equipment:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.kind: str = parts[1]
        self.daily_fee: int = int(parts[2])
        self.rentals: int = int(parts[3])

    def income(self) -> int:
        return self.daily_fee * self.rentals


items: list[Equipment] = []
for row in ROWS:
    items.append(Equipment(row))
print(f"Eszközök száma: {len(items)}")

best: Equipment = items[0]
for item in items:
    if item.income() > best.income():
        best = item
print(f"A legtöbb bevétel: {best.name} ({best.income()} Ft)")

kind: str = input("Típus: ").strip()
count: int = 0
for item in items:
    if item.kind == kind:
        print(f"- {item.name}")
    else:
        print("Nincs ilyen típus.")
```

A legtöbbször kölcsönzött eszköz nyert. A kérdés a bevételre vonatkozik: a napi díj és a kölcsönzések szorzatát hasonlítsd össze.
```python
ROWS: list[str] = [
    "Síléc;téli;5500;31",
    "SUP deszka;vízi;4500;48",
    "Kajak;vízi;6000;35",
    "Korcsolya;téli;1200;90",
    "Teniszütő;labdás;900;64",
    "Röplabda;labdás;400;22",
]


class Equipment:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.kind: str = parts[1]
        self.daily_fee: int = int(parts[2])
        self.rentals: int = int(parts[3])

    def income(self) -> int:
        return self.daily_fee * self.rentals


items: list[Equipment] = []
for row in ROWS:
    items.append(Equipment(row))
print(f"Eszközök száma: {len(items)}")

best: Equipment = items[0]
for item in items:
    if item.rentals > best.rentals:
        best = item
print(f"A legtöbb bevétel: {best.name} ({best.income()} Ft)")

kind: str = input("Típus: ").strip()
count: int = 0
for item in items:
    if item.kind == kind:
        print(f"- {item.name}")
        count += 1
if count == 0:
    print("Nincs ilyen típus.")
```

A legdrágább eszköz nyert. A kérdés a bevételre vonatkozik: a napi díj és a kölcsönzések szorzatát hasonlítsd össze.
```python
ROWS: list[str] = [
    "Síléc;téli;5500;31",
    "SUP deszka;vízi;4500;48",
    "Kajak;vízi;6000;35",
    "Korcsolya;téli;1200;90",
    "Teniszütő;labdás;900;64",
    "Röplabda;labdás;400;22",
]


class Equipment:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.kind: str = parts[1]
        self.daily_fee: int = int(parts[2])
        self.rentals: int = int(parts[3])

    def income(self) -> int:
        return self.daily_fee * self.rentals


items: list[Equipment] = []
for row in ROWS:
    items.append(Equipment(row))
print(f"Eszközök száma: {len(items)}")

best: Equipment = items[0]
for item in items:
    if item.daily_fee > best.daily_fee:
        best = item
print(f"A legtöbb bevétel: {best.name} ({best.income()} Ft)")

kind: str = input("Típus: ").strip()
count: int = 0
for item in items:
    if item.kind == kind:
        print(f"- {item.name}")
        count += 1
if count == 0:
    print("Nincs ilyen típus.")
```

## Hibás próbák
```python
print("Eszközök száma: 6")
print("A legtöbb bevétel: SUP deszka (216000 Ft)")
kind: str = input("Típus: ")
if kind == "téli":
    print("- Síléc")
    print("- Korcsolya")
elif kind == "vízi":
    print("- SUP deszka")
    print("- Kajak")
else:
    print("Nincs ilyen típus.")
```

## Megjegyzés
A legtöbbször kölcsönzött eszköz a korcsolya, a legdrágább a kajak, a legtöbb bevételt mégis a SUP deszka hozta. Ezért kell külön kiszámolni, amit a kérdés kér.
