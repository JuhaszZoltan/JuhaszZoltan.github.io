---
title: Palacsinta hány főre?
chapter: 2.7
level: 2
---
A recept **4 főre** szól: 280 g liszt, 6 dl tej, 2 tojás. Kérd be, hány főre készül, és írd ki az átszámolt mennyiségeket. A liszt egész grammra, a tej egy tizedesjegyre kerekítve jelenjen meg. Tojásból csak egész darab van: ha nem jön ki pontosan, **felfelé** kerekíts.

Minta (7 fő):

```text
Liszt: 490 g
Tej: 10.5 dl
Tojás: 4 db
```

Elágazás nélkül is megoldható: elég az egész osztás.

## Tippek
- Számold ki előbb az egy főre jutó mennyiséget, vagy szorozz a fővel, és ossz néggyel.
- Négy főre két tojás, tehát két főre jut egy. Ez a kérdés: hány **megkezdett** pár van a társaságban?
- Felfelé kerekítés egész osztással: `(people + 1) // 2`. Próbáld ki 1, 2 és 3 főre.

## Megoldás
```python
people: int = int(input("Hány főre? "))
flour: float = 280 / 4 * people
milk: float = 6 / 4 * people
eggs: int = (people + 1) // 2
print(f"Liszt: {flour:.0f} g")
print(f"Tej: {milk:.1f} dl")
print(f"Tojás: {eggs} db")
```

## Ellenőrzés
```python
test("A minta: 7 fő", inputs=[7], output="""
    Liszt: 490 g
    Tej: 10.5 dl
    Tojás: 4 db
""")
test("Az eredeti recept: 4 fő", inputs=[4], output="""
    Liszt: 280 g
    Tej: 6.0 dl
    Tojás: 2 db
""")
test("1 fő", inputs=[1], output="""
    Liszt: 70 g
    Tej: 1.5 dl
    Tojás: 1 db
""")
test("10 fő", inputs=[10], output="""
    Liszt: 700 g
    Tej: 15.0 dl
    Tojás: 5 db
""")
```

## Tipikus hibák
Páratlan létszámnál lefelé kerekítettél: 7 főre 3 tojás jutott, pedig 3,5 kellene, tehát 4. Egy főnek pedig egy sem jutott.
```python
people: int = int(input("Hány főre? "))
flour: float = 280 / 4 * people
milk: float = 6 / 4 * people
eggs: int = people // 2
print(f"Liszt: {flour:.0f} g")
print(f"Tej: {milk:.1f} dl")
print(f"Tojás: {eggs} db")
```

A 7 fő jó, az 1 főre viszont 0 tojás jött ki. A `round()` a pontosan feles értéket a páros szomszédra kerekíti, ezért a `round(0.5)` eredménye 0. Itt egész osztással kerekíts felfelé.
```python
people: int = int(input("Hány főre? "))
flour: float = 280 / 4 * people
milk: float = 6 / 4 * people
eggs: int = round(people / 2)
print(f"Liszt: {flour:.0f} g")
print(f"Tej: {milk:.1f} dl")
print(f"Tojás: {eggs} db")
```

Fél tojást nem lehet venni, és az egész darab után sem kell `.0`. A `/` mindig törtet ad, neked egész osztás kell, felfelé kerekítve.
```python
people: int = int(input("Hány főre? "))
flour: float = 280 / 4 * people
milk: float = 6 / 4 * people
eggs: int = people / 2
print(f"Liszt: {flour:.0f} g")
print(f"Tej: {milk:.1f} dl")
print(f"Tojás: {eggs} db")
```

## Megjegyzés
Az `(n + 1) // 2` páros számnál a felét adja, páratlannál eggyel többet. A `round()` itt nem jó: a `round(0.5)` eredménye 0, tehát egy főre nem jutna tojás.
