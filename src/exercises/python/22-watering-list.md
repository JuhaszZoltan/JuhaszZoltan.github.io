---
title: Öntözési lista
chapter: 11.7
level: 3
---
A `plants.txt` soraiban ez áll: név; helyiség; hány naponta kell öntözni; magasság. A növényeket az első napon mind megöntözöd, utána mindegyiket a saját üteme szerint. Egy 2 naponta öntözendő növény tehát az 1., 3., 5. … napon kap vizet.

Kérd be, hányadik nap van, és mentsd a `today.txt` fájlba azokat a növényeket, amelyeket aznap öntözni kell, soronként így: `helyiség: név`. A sorrend maradjon az eredeti. A képernyőre csak a darabszám kerüljön.

Minta (5. nap): a képernyőn `Mai öntözés: 3 növény`, a `today.txt` tartalma:

```text
fürdő: Vízipálma
nappali: Vitorlavirág
fürdő: Páfrány
```

## Fájl: plants.txt
```text
Mimóza;nappali;3;25
Vízipálma;fürdő;2;60
Anyósnyelv;hálószoba;14;40
Vitorlavirág;nappali;4;35
Aloe;konyha;14;20
Páfrány;fürdő;2;30
Fikusz;nappali;7;110
```

## Kiindulás
```python
SOURCE_FILE: str = "plants.txt"
TARGET_FILE: str = "today.txt"
```

## Tippek
- Írd fel, melyik napokon kap vizet a 3 naponta öntözendő növény: 1, 4, 7, 10. Mi a közös bennük?
- Az első naptól eltelt napok száma `day - 1`. Öntözni akkor kell, ha ez osztható az ütemmel.
- Az íráshoz `"w"` mód kell, és a sor végére neked kell `\n` jelet tenned. A fájlt a cikluson kívül nyisd meg, különben minden sor felülírja az előzőt.

## Megoldás
```python
SOURCE_FILE: str = "plants.txt"
TARGET_FILE: str = "today.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])

    def needs_water(self, day: int) -> bool:
        return (day - 1) % self.interval == 0


plants: list[Plant] = []
with open(SOURCE_FILE, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

day: int = int(input("Hányadik nap van? "))
count: int = 0
with open(TARGET_FILE, "w", encoding="utf-8") as file:
    for plant in plants:
        if plant.needs_water(day):
            file.write(f"{plant.room}: {plant.name}\n")
            count += 1
print(f"Mai öntözés: {count} növény")
```

## Ellenőrzés
```python
test("5. nap", inputs=[5], written={"today.txt": "fürdő: Vízipálma\nnappali: Vitorlavirág\nfürdő: Páfrány\n"}, output="Mai öntözés: 3 növény")
test("1. nap: mindet", inputs=[1], written={"today.txt": "nappali: Mimóza\nfürdő: Vízipálma\nhálószoba: Anyósnyelv\nnappali: Vitorlavirág\nkonyha: Aloe\nfürdő: Páfrány\nnappali: Fikusz\n"}, output="Mai öntözés: 7 növény")
test("6. nap: egyet sem", inputs=[6], written={"today.txt": ""}, output="Mai öntözés: 0 növény")
test("8. nap", inputs=[8], written={"today.txt": "nappali: Fikusz\n"}, output="Mai öntözés: 1 növény")
```

## Tipikus hibák
Rossz napokra esik az öntözés. Az első napon mindenki kap vizet, ezért az azóta **eltelt** napokat nézd: `day - 1`.
```python
SOURCE_FILE: str = "plants.txt"
TARGET_FILE: str = "today.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])

    def needs_water(self, day: int) -> bool:
        return day % self.interval == 0


plants: list[Plant] = []
with open(SOURCE_FILE, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

day: int = int(input("Hányadik nap van? "))
count: int = 0
with open(TARGET_FILE, "w", encoding="utf-8") as file:
    for plant in plants:
        if plant.needs_water(day):
            file.write(f"{plant.room}: {plant.name}\n")
            count += 1
print(f"Mai öntözés: {count} növény")
```

A `today.txt` csak az utolsó növényt tartalmazza. A `"w"` mód minden megnyitáskor üres fájllal kezd, ezért a fájlt a ciklus **előtt**, egyszer nyisd meg.
```python
SOURCE_FILE: str = "plants.txt"
TARGET_FILE: str = "today.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])

    def needs_water(self, day: int) -> bool:
        return (day - 1) % self.interval == 0


plants: list[Plant] = []
with open(SOURCE_FILE, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

day: int = int(input("Hányadik nap van? "))
count: int = 0
for plant in plants:
    if plant.needs_water(day):
        with open(TARGET_FILE, "w", encoding="utf-8") as file:
            file.write(f"{plant.room}: {plant.name}\n")
        count += 1
print(f"Mai öntözés: {count} növény")
```

Minden növény egyetlen sorba került. A `write()` a `print()`-tel szemben nem tesz sorvégét, azt neked kell a szöveg végére írnod: `\n`.
```python
SOURCE_FILE: str = "plants.txt"
TARGET_FILE: str = "today.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])

    def needs_water(self, day: int) -> bool:
        return (day - 1) % self.interval == 0


plants: list[Plant] = []
with open(SOURCE_FILE, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

day: int = int(input("Hányadik nap van? "))
count: int = 0
with open(TARGET_FILE, "w", encoding="utf-8") as file:
    for plant in plants:
        if plant.needs_water(day):
            file.write(f"{plant.room}: {plant.name}")
            count += 1
print(f"Mai öntözés: {count} növény")
```

## Megjegyzés
A 6. napon senki nem kap vizet, a `today.txt` mégis létrejön, üresen. Ez így jó: aki megnyitja, tudja, hogy a lista elkészült, csak nincs rajta semmi.
