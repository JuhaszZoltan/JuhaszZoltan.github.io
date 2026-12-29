---
title: Szobanövények
chapter: 11.3
level: 2
---
A `plants.txt` egy lakás növényeit tartalmazza, soronként: név; helyiség; hány naponta kell öntözni; magasság centiméterben.

```text
Mimóza;nappali;3;25
Vízipálma;fürdő;2;60
```

Olvasd be objektumlistába, és válaszolj:

1. Hány növény van?
2. Melyik a legmagasabb?
3. Mennyi az átlagos magasság egy tizedesjegyre?
4. Hány növényt kell legalább háromnaponta öntözni, vagyis 1, 2 vagy 3 naponta?

A kimenet formája:

```text
1. Növények száma: 7
2. A legmagasabb: Fikusz (110 cm)
3. Átlagos magasság: 45.7 cm
4. Gyakran öntözendő: 3
```

Az ellenőrzés egy másik, ugyanilyen felépítésű fájllal is lefuttatja a programodat.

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
FILE_NAME: str = "plants.txt"
```

## Tippek
- A megnyitás mindig ugyanaz: `with open(FILE_NAME, encoding="utf-8") as file:`, benne `for line in file:`.
- Az osztály konstruktora kapja az egész sort, és ő darabolja. A két számot alakítsd `int` típusúvá.
- Ha a legmagasabbnál furcsa eredményt kapsz, nézd meg a típust: szövegként a „60” nagyobb, mint a „110”.

## Megoldás
```python
FILE_NAME: str = "plants.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])
        self.height: int = int(parts[3])


plants: list[Plant] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

print(f"1. Növények száma: {len(plants)}")

tallest: Plant = plants[0]
for plant in plants:
    if plant.height > tallest.height:
        tallest = plant
print(f"2. A legmagasabb: {tallest.name} ({tallest.height} cm)")

total: int = 0
for plant in plants:
    total += plant.height
print(f"3. Átlagos magasság: {total / len(plants):.1f} cm")

count: int = 0
for plant in plants:
    if plant.interval <= 3:
        count += 1
print(f"4. Gyakran öntözendő: {count}")
```

## Ellenőrzés
```python
test("A kapott fájl", output="""
    1. Növények száma: 7
    2. A legmagasabb: Fikusz (110 cm)
    3. Átlagos magasság: 45.7 cm
    4. Gyakran öntözendő: 3
""")
test("Másik fájl", files={"plants.txt": "Kaktusz;konyha;21;12\nBambusz;nappali;1;180\n"}, output="""
    1. Növények száma: 2
    2. A legmagasabb: Bambusz (180 cm)
    3. Átlagos magasság: 96.0 cm
    4. Gyakran öntözendő: 1
""")
```

## Tipikus hibák
A kapott fájlra jó, egy másikra viszont ugyanezt írja ki: a válaszok be vannak írva a kódba. A program a fájl adataiból számoljon.
```python
print("1. Növények száma: 7")
print("2. A legmagasabb: Fikusz (110 cm)")
print("3. Átlagos magasság: 45.7 cm")
print("4. Gyakran öntözendő: 3")
```

A magasságokat szövegként hasonlítottad össze. Szövegnél az első karakter dönt, ezért a `"60"` nagyobb, mint a `"110"`. Az `int()` csinál belőlük számot.
```python
FILE_NAME: str = "plants.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])
        self.height: str = parts[3]


plants: list[Plant] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

print(f"1. Növények száma: {len(plants)}")

tallest: Plant = plants[0]
for plant in plants:
    if plant.height > tallest.height:
        tallest = plant
print(f"2. A legmagasabb: {tallest.name} ({tallest.height} cm)")

total: int = 0
for plant in plants:
    total += int(plant.height)
print(f"3. Átlagos magasság: {total / len(plants):.1f} cm")

count: int = 0
for plant in plants:
    if plant.interval <= 3:
        count += 1
print(f"4. Gyakran öntözendő: {count}")
```

A pontosan háromnaponta öntözendő növény kimaradt. A 3 is beletartozik: `<=`.
```python
FILE_NAME: str = "plants.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])
        self.height: int = int(parts[3])


plants: list[Plant] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

print(f"1. Növények száma: {len(plants)}")

tallest: Plant = plants[0]
for plant in plants:
    if plant.height > tallest.height:
        tallest = plant
print(f"2. A legmagasabb: {tallest.name} ({tallest.height} cm)")

total: int = 0
for plant in plants:
    total += plant.height
print(f"3. Átlagos magasság: {total / len(plants):.1f} cm")

count: int = 0
for plant in plants:
    if plant.interval < 3:
        count += 1
print(f"4. Gyakran öntözendő: {count}")
```

Éppen a ritkábban öntözendőket számoltad meg. Aki gyakrabban kap vizet, annál **kisebb** a napok száma.
```python
FILE_NAME: str = "plants.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])
        self.height: int = int(parts[3])


plants: list[Plant] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

print(f"1. Növények száma: {len(plants)}")

tallest: Plant = plants[0]
for plant in plants:
    if plant.height > tallest.height:
        tallest = plant
print(f"2. A legmagasabb: {tallest.name} ({tallest.height} cm)")

total: int = 0
for plant in plants:
    total += plant.height
print(f"3. Átlagos magasság: {total / len(plants):.1f} cm")

count: int = 0
for plant in plants:
    if plant.interval >= 3:
        count += 1
print(f"4. Gyakran öntözendő: {count}")
```

Az átlag kerekítés nélkül jelent meg. Az f-stringben a `:.1f` egy tizedesjegyre kerekít.
```python
FILE_NAME: str = "plants.txt"


class Plant:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.name: str = parts[0]
        self.room: str = parts[1]
        self.interval: int = int(parts[2])
        self.height: int = int(parts[3])


plants: list[Plant] = []
with open(FILE_NAME, encoding="utf-8") as file:
    for line in file:
        plants.append(Plant(line))

print(f"1. Növények száma: {len(plants)}")

tallest: Plant = plants[0]
for plant in plants:
    if plant.height > tallest.height:
        tallest = plant
print(f"2. A legmagasabb: {tallest.name} ({tallest.height} cm)")

total: int = 0
for plant in plants:
    total += plant.height
print(f"3. Átlagos magasság: {total / len(plants)} cm")

count: int = 0
for plant in plants:
    if plant.interval <= 3:
        count += 1
print(f"4. Gyakran öntözendő: {count}")
```

## Megjegyzés
A második fájl azt szűri ki, ha valaki a darabszámot vagy az eredményt kézzel írja a kódba. Az ágazati alapvizsgán is számolj ezzel: a program az adatokból dolgozzon.
