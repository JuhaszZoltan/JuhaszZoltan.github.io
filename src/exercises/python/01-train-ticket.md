---
title: Vonatjegy
chapter: 1.4
level: 1
---
Írj programot, amely pontosan ezt a négy sort írja ki:

```text
Járat: "Tisza" InterCity
Honnan: Szolnok
Hova: Budapest-Nyugati
Két jegy ára: 5380 Ft
```

A két jegy árát a program számolja ki: egy jegy 2690 Ft. Az 5380 ne szerepeljen a kódodban.

## Tippek
- Négy `print()` kell, soronként egy.
- Ha a szövegen belül idézőjel kell, írj elé fordított perjelet: `\"`.
- A `print()` több értéket is kiír, vesszővel elválasztva, köztük egy-egy szóközzel: `print("Ár:", 3 * 100, "Ft")`.

## Megoldás
```python
print("Járat: \"Tisza\" InterCity")
print("Honnan: Szolnok")
print("Hova: Budapest-Nyugati")
print("Két jegy ára:", 2 * 2690, "Ft")
```

## Ellenőrzés
```python
test("A négy sor", output="""
    Járat: "Tisza" InterCity
    Honnan: Szolnok
    Hova: Budapest-Nyugati
    Két jegy ára: 5380 Ft
""")
```

## Kikötések
- tilos: `5380` | A két jegy árát a program számolja ki, ne te írd be.

## Tipikus hibák
Dupla szóköz van a szám két oldalán. A `print()` a vesszővel elválasztott értékek közé magától tesz egy szóközt, ezért a szöveg végére és elejére már ne írj.
```python
print("Járat: \"Tisza\" InterCity")
print("Honnan: Szolnok")
print("Hova: Budapest-Nyugati")
print("Két jegy ára: ", 2 * 2690, " Ft")
```

Dupla szóköz van a szám előtt. A vessző helyére a `print()` magától tesz egyet, a szöveg végén tehát ne legyen szóköz.
```python
print("Járat: \"Tisza\" InterCity")
print("Honnan: Szolnok")
print("Hova: Budapest-Nyugati")
print("Két jegy ára: ", 2 * 2690, "Ft")
```

Ez egy jegy ára. A kettőét a program számolja ki, szorzással.
```python
print("Járat: \"Tisza\" InterCity")
print("Honnan: Szolnok")
print("Hova: Budapest-Nyugati")
print("Két jegy ára:", 2690, "Ft")
```

A számolás idézőjelek közé került, ezért a Python betűről betűre kiírta. A szorzás az idézőjeleken kívül legyen, vesszővel elválasztva.
```python
print("Járat: \"Tisza\" InterCity")
print("Honnan: Szolnok")
print("Hova: Budapest-Nyugati")
print("Két jegy ára: 2 * 2690 Ft")
```

## Hibás próbák
```python
print("Járat: \"Tisza\" InterCity")
print("Honnan: Szolnok")
print("Hova: Budapest-Nyugati")
print("Két jegy ára:", 5380, "Ft")
```

## Megjegyzés
A `print()` a vesszővel elválasztott értékek közé magától tesz szóközt, ezért a szöveg végére és elejére nem kell külön írni.
