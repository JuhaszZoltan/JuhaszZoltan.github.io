---
title: Terjed a hír
chapter: 4.5
level: 1
---
Egy hírt először néhányan tudnak, utána óránként **háromszor annyian**. Kérd be, hányan tudják most, és hány fős az iskola. Írd ki óránként a létszámot, amíg az el nem éri az iskoláét, a végén pedig azt, hány óra kellett.

Minta (5 és 100):

```text
1. óra: 15 fő
2. óra: 45 fő
3. óra: 135 fő
Az egész iskola tudja 3 óra alatt.
```

Ha már az elején mindenki tudja, csak az utolsó sor jelenjen meg, 0 órával. A létszám a minta szerint túlnőhet az iskoláén. A kezdő létszám legalább 1.

## Tippek
- Nem tudod előre, hányszor kell ismételni: `while` kell.
- A ciklus addig megy, amíg a létszám **kisebb** az iskoláénál.
- A cikluson belül három dolog történik: nő az óra, nő a létszám, kiírod mindkettőt.

## Megoldás
```python
informed: int = int(input("Hányan tudják most? "))
school: int = int(input("Hány fős az iskola? "))
hours: int = 0
while informed < school:
    hours += 1
    informed *= 3
    print(f"{hours}. óra: {informed} fő")
print(f"Az egész iskola tudja {hours} óra alatt.")
```

## Ellenőrzés
```python
test("A minta", inputs=[5, 100], output="""
    1. óra: 15 fő
    2. óra: 45 fő
    3. óra: 135 fő
    Az egész iskola tudja 3 óra alatt.
""")
test("Pontosan elérik", inputs=[10, 90], output="""
    1. óra: 30 fő
    2. óra: 90 fő
    Az egész iskola tudja 2 óra alatt.
""")
test("Már mindenki tudja", inputs=[50, 50], output="Az egész iskola tudja 0 óra alatt.")
```

## Tipikus hibák
Amikor a létszám pontosan elérte az iskoláét, a program még egy órát számolt. Addig ismételj, amíg a létszám **kisebb**: `<`, nem `<=`.
```python
informed: int = int(input("Hányan tudják most? "))
school: int = int(input("Hány fős az iskola? "))
hours: int = 0
while informed <= school:
    hours += 1
    informed *= 3
    print(f"{hours}. óra: {informed} fő")
print(f"Az egész iskola tudja {hours} óra alatt.")
```

A végén eggyel több óra szerepel. A számláló induljon 0-ról, és a ciklusmag **elején** nőjön, így a ciklus után is az utolsó órát mutatja.
```python
informed: int = int(input("Hányan tudják most? "))
school: int = int(input("Hány fős az iskola? "))
hours: int = 1
while informed < school:
    informed *= 3
    print(f"{hours}. óra: {informed} fő")
    hours += 1
print(f"Az egész iskola tudja {hours} óra alatt.")
```

Az 1. óránál még a kezdő létszám jelent meg. Előbb szorozz, utána írj ki.
```python
informed: int = int(input("Hányan tudják most? "))
school: int = int(input("Hány fős az iskola? "))
hours: int = 0
while informed < school:
    hours += 1
    print(f"{hours}. óra: {informed} fő")
    informed *= 3
print(f"Az egész iskola tudja {hours} óra alatt.")
```

## Megjegyzés
Ha a feltétel már az elején hamis, a `while` törzse egyszer sem fut le. Így a harmadik próba külön elágazás nélkül is jó.
