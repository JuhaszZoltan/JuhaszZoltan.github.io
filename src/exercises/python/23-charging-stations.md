---
title: Elektromos töltők (vizsgaszint)
chapter: 12.2
level: 3
---
Adott a `charging.txt` pontosvesszővel tagolt, UTF-8 kódolású állomány, amely egy elektromos autó töltéseit tartalmazza. Egy sor például:

```text
Budaörs;08:15;22.4;50
```

A mezők: a település; a töltés kezdete; a feltöltött energia (kWh); a töltő teljesítménye (kW). Olvassa be az adatokat megfelelő szerkezetbe, majd válaszoljon a kérdésekre a minta szerint:

1. Hány töltés történt?
2. Mennyi energiát töltött összesen? (egy tizedesjegyre)
3. Melyik volt a legnagyobb töltés, és mikor kezdődött?
4. Hány töltés kezdődött délelőtt, azaz 12 óra előtt?
5. Kérjen be egy települést, és írja ki, összesen mennyi energiát töltött ott! Ha ott nem volt töltés: `Ezen a településen nem töltött.`
6. Írja ki a településeket, mindegyiket egyszer, első előfordulásuk sorrendjében, a töltések számával!

Minta (`Győr`):

```text
1. Töltések száma: 8
2. Összes energia: 192.8 kWh
3. A legnagyobb töltés: Budaörs, 12:30 (40.5 kWh)
4. Délelőtti töltések: 3
5. Győr: 39.9 kWh
6. Települések:
- Budaörs: 3
- Tatabánya: 2
- Győr: 2
- Siófok: 1
```

Időkeret: 25 perc, ez az ágazati alapvizsga harmadik részfeladatának tempója.

## Fájl: charging.txt
```text
Budaörs;08:15;22.4;50
Tatabánya;09:40;31.0;150
Győr;07:05;12.6;22
Budaörs;12:30;40.5;150
Siófok;14:10;18.2;22
Győr;16:45;27.3;50
Tatabánya;18:20;9.8;22
Budaörs;20:05;31.0;50
```

## Kiindulás
```python
FILE_NAME: str = "charging.txt"
```

## Tippek
- Kezdje az osztállyal és a beolvasással, és írja ki az elemszámot. Ha ez jó, a többi kérdés egymástól független: bármelyikkel folytathatja.
- A 4. kérdéshez az óra számként kell: a kezdést másodszor is darabolja, a kettőspontnál, és tárolja külön attribútumban.
- Az 5. kérdésnél az összeg mellett számolja a találatokat is. A 6. két lépés: előbb a különböző települések listája, utána településenként megszámlálás.

## Megoldás
```python
FILE_NAME: str = "charging.txt"


class Charge:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.town: str = parts[0]
        self.start: str = parts[1]
        self.hour: int = int(parts[1].split(":")[0])
        self.energy: float = float(parts[2])
        self.power: int = int(parts[3])


charges: list[Charge] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        charges.append(Charge(line))

print(f"1. Töltések száma: {len(charges)}")

total: float = 0
for charge in charges:
    total += charge.energy
print(f"2. Összes energia: {total:.1f} kWh")

largest: Charge = charges[0]
for charge in charges:
    if charge.energy > largest.energy:
        largest = charge
print(f"3. A legnagyobb töltés: {largest.town}, {largest.start} ({largest.energy} kWh)")

morning: int = 0
for charge in charges:
    if charge.hour < 12:
        morning += 1
print(f"4. Délelőtti töltések: {morning}")

town: str = input("Település: ").strip()
count: int = 0
town_energy: float = 0
for charge in charges:
    if charge.town == town:
        count += 1
        town_energy += charge.energy
if count == 0:
    print("5. Ezen a településen nem töltött.")
else:
    print(f"5. {town}: {town_energy:.1f} kWh")

towns: list[str] = []
for charge in charges:
    if charge.town not in towns:
        towns.append(charge.town)
print("6. Települések:")
for name in towns:
    town_count: int = 0
    for charge in charges:
        if charge.town == name:
            town_count += 1
    print(f"- {name}: {town_count}")
```

## Ellenőrzés
```python
test("Győr", inputs=["Győr"], output="""
    1. Töltések száma: 8
    2. Összes energia: 192.8 kWh
    3. A legnagyobb töltés: Budaörs, 12:30 (40.5 kWh)
    4. Délelőtti töltések: 3
    5. Győr: 39.9 kWh
    6. Települések:
    - Budaörs: 3
    - Tatabánya: 2
    - Győr: 2
    - Siófok: 1
""")
test("Nincs ilyen település", inputs=["Pécs"], output="""
    1. Töltések száma: 8
    2. Összes energia: 192.8 kWh
    3. A legnagyobb töltés: Budaörs, 12:30 (40.5 kWh)
    4. Délelőtti töltések: 3
    5. Ezen a településen nem töltött.
    6. Települések:
    - Budaörs: 3
    - Tatabánya: 2
    - Győr: 2
    - Siófok: 1
""")
test("Másik fájl", inputs=["Vác"], files={"charging.txt": "Vác;12:00;10.0;22\nVác;11:59;10.5;22\nEger;23:10;8.0;50\n"}, output="""
    1. Töltések száma: 3
    2. Összes energia: 28.5 kWh
    3. A legnagyobb töltés: Vác, 11:59 (10.5 kWh)
    4. Délelőtti töltések: 1
    5. Vác: 20.5 kWh
    6. Települések:
    - Vác: 2
    - Eger: 1
""")
```

## Tipikus hibák
A 12:00-kor kezdődő töltés is délelőttinek számított. A „12 óra előtt” a 12-t már nem jelenti: `<`.
```python
FILE_NAME: str = "charging.txt"


class Charge:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.town: str = parts[0]
        self.start: str = parts[1]
        self.hour: int = int(parts[1].split(":")[0])
        self.energy: float = float(parts[2])
        self.power: int = int(parts[3])


charges: list[Charge] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        charges.append(Charge(line))

print(f"1. Töltések száma: {len(charges)}")

total: float = 0
for charge in charges:
    total += charge.energy
print(f"2. Összes energia: {total:.1f} kWh")

largest: Charge = charges[0]
for charge in charges:
    if charge.energy > largest.energy:
        largest = charge
print(f"3. A legnagyobb töltés: {largest.town}, {largest.start} ({largest.energy} kWh)")

morning: int = 0
for charge in charges:
    if charge.hour <= 12:
        morning += 1
print(f"4. Délelőtti töltések: {morning}")

town: str = input("Település: ").strip()
count: int = 0
town_energy: float = 0
for charge in charges:
    if charge.town == town:
        count += 1
        town_energy += charge.energy
if count == 0:
    print("5. Ezen a településen nem töltött.")
else:
    print(f"5. {town}: {town_energy:.1f} kWh")

towns: list[str] = []
for charge in charges:
    if charge.town not in towns:
        towns.append(charge.town)
print("6. Települések:")
for name in towns:
    town_count: int = 0
    for charge in charges:
        if charge.town == name:
            town_count += 1
    print(f"- {name}: {town_count}")
```

A legnagyobb töltést szövegként kereste: ott az első karakter dönt, ezért a `"9.8"` nagyobb, mint a `"40.5"`. Az energiát `float()` alakítsa számmá, még a konstruktorban.
```python
FILE_NAME: str = "charging.txt"


class Charge:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.town: str = parts[0]
        self.start: str = parts[1]
        self.hour: int = int(parts[1].split(":")[0])
        self.energy: float = float(parts[2])
        self.power: int = int(parts[3])


charges: list[Charge] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        charges.append(Charge(line))

print(f"1. Töltések száma: {len(charges)}")

total: float = 0
for charge in charges:
    total += charge.energy
print(f"2. Összes energia: {total:.1f} kWh")

largest: Charge = charges[0]
for charge in charges:
    if str(charge.energy) > str(largest.energy):
        largest = charge
print(f"3. A legnagyobb töltés: {largest.town}, {largest.start} ({largest.energy} kWh)")

morning: int = 0
for charge in charges:
    if charge.hour < 12:
        morning += 1
print(f"4. Délelőtti töltések: {morning}")

town: str = input("Település: ").strip()
count: int = 0
town_energy: float = 0
for charge in charges:
    if charge.town == town:
        count += 1
        town_energy += charge.energy
if count == 0:
    print("5. Ezen a településen nem töltött.")
else:
    print(f"5. {town}: {town_energy:.1f} kWh")

towns: list[str] = []
for charge in charges:
    if charge.town not in towns:
        towns.append(charge.town)
print("6. Települések:")
for name in towns:
    town_count: int = 0
    for charge in charges:
        if charge.town == name:
            town_count += 1
    print(f"- {name}: {town_count}")
```

Egy település többször is szerepel. Mielőtt felveszi a listába, vizsgálja meg, hogy benne van-e már: `not in`.
```python
FILE_NAME: str = "charging.txt"


class Charge:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.town: str = parts[0]
        self.start: str = parts[1]
        self.hour: int = int(parts[1].split(":")[0])
        self.energy: float = float(parts[2])
        self.power: int = int(parts[3])


charges: list[Charge] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        charges.append(Charge(line))

print(f"1. Töltések száma: {len(charges)}")

total: float = 0
for charge in charges:
    total += charge.energy
print(f"2. Összes energia: {total:.1f} kWh")

largest: Charge = charges[0]
for charge in charges:
    if charge.energy > largest.energy:
        largest = charge
print(f"3. A legnagyobb töltés: {largest.town}, {largest.start} ({largest.energy} kWh)")

morning: int = 0
for charge in charges:
    if charge.hour < 12:
        morning += 1
print(f"4. Délelőtti töltések: {morning}")

town: str = input("Település: ").strip()
count: int = 0
town_energy: float = 0
for charge in charges:
    if charge.town == town:
        count += 1
        town_energy += charge.energy
if count == 0:
    print("5. Ezen a településen nem töltött.")
else:
    print(f"5. {town}: {town_energy:.1f} kWh")

towns: list[str] = []
for charge in charges:
    towns.append(charge.town)
print("6. Települések:")
for name in towns:
    town_count: int = 0
    for charge in charges:
        if charge.town == name:
            town_count += 1
    print(f"- {name}: {town_count}")
```

Az ismeretlen településre 0.0 kWh jelent meg az üzenet helyett. Számolja a találatokat is, és ha egy sincs, a másik szöveget írja ki.
```python
FILE_NAME: str = "charging.txt"


class Charge:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.town: str = parts[0]
        self.start: str = parts[1]
        self.hour: int = int(parts[1].split(":")[0])
        self.energy: float = float(parts[2])
        self.power: int = int(parts[3])


charges: list[Charge] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        charges.append(Charge(line))

print(f"1. Töltések száma: {len(charges)}")

total: float = 0
for charge in charges:
    total += charge.energy
print(f"2. Összes energia: {total:.1f} kWh")

largest: Charge = charges[0]
for charge in charges:
    if charge.energy > largest.energy:
        largest = charge
print(f"3. A legnagyobb töltés: {largest.town}, {largest.start} ({largest.energy} kWh)")

morning: int = 0
for charge in charges:
    if charge.hour < 12:
        morning += 1
print(f"4. Délelőtti töltések: {morning}")

town: str = input("Település: ").strip()
count: int = 0
town_energy: float = 0
for charge in charges:
    if charge.town == town:
        count += 1
        town_energy += charge.energy
print(f"5. {town}: {town_energy:.1f} kWh")

towns: list[str] = []
for charge in charges:
    if charge.town not in towns:
        towns.append(charge.town)
print("6. Települések:")
for name in towns:
    town_count: int = 0
    for charge in charges:
        if charge.town == name:
            town_count += 1
    print(f"- {name}: {town_count}")
```

## Megjegyzés
A harmadik próba a 12:00-kor kezdődő töltést is tartalmazza: az már nem délelőtti. Az ágazati alapvizsgán a „nincs ilyen” ág rendszerint külön pontot ér, és egy határeset is elviheti a pontot.
