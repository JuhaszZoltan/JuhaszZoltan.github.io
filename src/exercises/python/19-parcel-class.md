---
title: Csomagfutár
chapter: 10.6
level: 2
---
Írj `Parcel` osztályt. A konstruktor egy ilyen sort kap: `"P-104;Győr;2.4;igen"`, vagyis azonosító, város, tömeg kilogrammban, törékeny-e.

Az attribútumok: `parcel_id` (`str`), `city` (`str`), `weight` (`float`), `is_fragile` (`bool`).

A `fee() -> int` metódus a szállítási díjat adja vissza: 2 kg-ig 1200 Ft, fölötte 1900 Ft; törékeny csomagnál még 500 Ft.

## Kiindulás
```python
# ide írd a Parcel osztályt


parcel: Parcel = Parcel("P-104;Győr;2.4;igen")
print(f"{parcel.city}: {parcel.fee()} Ft")
```

## Tippek
- A konstruktor `strip()` és `split(";")` után darabonként tölti fel az attribútumokat.
- A logikai értéket összehasonlítás adja: `parts[3] == "igen"`. A `bool(parts[3])` a „nem” szóra is igaz lenne, mert nem üres.
- A metódusban a saját adatokat a `self` előtaggal éred el: `self.weight`.

## Megoldás
```python
class Parcel:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.parcel_id: str = parts[0]
        self.city: str = parts[1]
        self.weight: float = float(parts[2])
        self.is_fragile: bool = parts[3] == "igen"

    def fee(self) -> int:
        result: int = 1200
        if self.weight > 2:
            result = 1900
        if self.is_fragile:
            result += 500
        return result


parcel: Parcel = Parcel("P-104;Győr;2.4;igen")
print(f"{parcel.city}: {parcel.fee()} Ft")
```

## Ellenőrzés
```python
test(call='Parcel("P-104;Győr;2.4;igen").parcel_id', expect="P-104")
test(call='Parcel("P-105;Pécs;0.8;nem").city', expect="Pécs")
test(call='Parcel("P-104;Győr;2.4;igen").weight', expect=2.4)
test(call='Parcel("P-104;Győr;2.4;igen").is_fragile', expect=True)
test(call='Parcel("P-105;Pécs;0.8;nem").is_fragile', expect=False)
test(call='Parcel("P-104;Győr;2.4;igen").fee()', expect=2400)
test(call='Parcel("P-105;Pécs;0.8;nem").fee()', expect=1200)
test(call='Parcel("P-106;Eger;2.0;nem").fee()', expect=1200)
test(call='Parcel("P-107;Vác;1.5;igen\\n").fee()', expect=1700)
```

## Tipikus hibák
Csak a sorvégjeles sor lett rossz: ott az utolsó darab `"igen\n"`, és az nem egyenlő azzal, hogy `"igen"`. A fájlból olvasott sorok is így jönnek, ezért darabolás előtt kell a `strip()`.
```python
class Parcel:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.split(";")
        self.parcel_id: str = parts[0]
        self.city: str = parts[1]
        self.weight: float = float(parts[2])
        self.is_fragile: bool = parts[3] == "igen"

    def fee(self) -> int:
        result: int = 1200
        if self.weight > 2:
            result = 1900
        if self.is_fragile:
            result += 500
        return result


parcel: Parcel = Parcel("P-104;Győr;2.4;igen")
print(f"{parcel.city}: {parcel.fee()} Ft")
```

A „nem” is törékenynek számít. A `bool()` minden nem üres szövegre igazat ad; neked azt kell megnézned, hogy a szöveg egyenlő-e azzal, hogy `"igen"`.
```python
class Parcel:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.parcel_id: str = parts[0]
        self.city: str = parts[1]
        self.weight: float = float(parts[2])
        self.is_fragile: bool = bool(parts[3])

    def fee(self) -> int:
        result: int = 1200
        if self.weight > 2:
            result = 1900
        if self.is_fragile:
            result += 500
        return result


parcel: Parcel = Parcel("P-104;Győr;2.4;igen")
print(f"{parcel.city}: {parcel.fee()} Ft")
```

A pontosan 2 kg-os csomag a drágább díjat kapta. Az olcsóbb díj 2 kg-**ig** jár, a határral együtt.
```python
class Parcel:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.parcel_id: str = parts[0]
        self.city: str = parts[1]
        self.weight: float = float(parts[2])
        self.is_fragile: bool = parts[3] == "igen"

    def fee(self) -> int:
        result: int = 1200
        if self.weight >= 2:
            result = 1900
        if self.is_fragile:
            result += 500
        return result


parcel: Parcel = Parcel("P-104;Győr;2.4;igen")
print(f"{parcel.city}: {parcel.fee()} Ft")
```

## Hibás próbák
```python
class Parcel:
    def __init__(self, row: str) -> None:
        parts: list[str] = row.strip().split(";")
        self.parcel_id: str = parts[0]
        self.town: str = parts[1]
        self.weight: float = float(parts[2])
        self.is_fragile: bool = parts[3] == "igen"

    def fee(self) -> int:
        result: int = 1200
        if self.weight > 2:
            result = 1900
        if self.is_fragile:
            result += 500
        return result


parcel: Parcel = Parcel("P-104;Győr;2.4;igen")
print(f"{parcel.town}: {parcel.fee()} Ft")
```

## Megjegyzés
Az utolsó próba sorvégjellel adja át a sort, ahogy a fájlból érkezne. `strip()` nélkül az utolsó darab `"igen\n"` lenne, és a törékeny csomag nem számítana annak.
