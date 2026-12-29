---
title: Vonalkód-ellenőr
chapter: 5.11
level: 3
---
A kis termékek vonalkódja nyolc számjegy (EAN-8). Az utolsó az **ellenőrző számjegy**: ebből derül ki, ha a pénztáros elütötte a kódot.

Így működik: az első számjegyet szorozd 3-mal, a másodikat 1-gyel, a harmadikat megint 3-mal, és így tovább mind a nyolcon. Ha a szorzatok összege osztható 10-zel, a kód érvényes.

Példa a `96385074` kóddal: 27 + 6 + 9 + 8 + 15 + 0 + 21 + 4 = 90, tehát érvényes.

Kérd be a kódot szövegként, és írd ki: `Érvényes kód.` vagy `Hibás kód.` Ha nem pontosan nyolc számjegyet kaptál, ezt: `Nyolc számjegy kell.`

## Tippek
- Előbb a forma: a hosszt a `len()`, a számjegyeket az `isdigit()` ellenőrzi.
- Itt a karakter helye is számít, ezért indexszel járd be: `for i in range(len(code)):`
- A 0., 2., 4., 6. indexű számjegyet kell 3-mal szorozni, vagyis ahol `i % 2 == 0`. A karaktert `int(code[i])` alakítja számmá.

## Megoldás
```python
code: str = input("Vonalkód: ").strip()
if len(code) != 8 or not code.isdigit():
    print("Nyolc számjegy kell.")
else:
    total: int = 0
    for i in range(len(code)):
        digit: int = int(code[i])
        if i % 2 == 0:
            total += digit * 3
        else:
            total += digit
    if total % 10 == 0:
        print("Érvényes kód.")
    else:
        print("Hibás kód.")
```

## Ellenőrzés
```python
test("A példa", inputs=[96385074], output="Érvényes kód.")
test("Egy elütött számjegy", inputs=[96385174], output="Hibás kód.")
test("Két felcserélt számjegy", inputs=[69385074], output="Hibás kód.")
test("Nullával kezdődő kód", inputs=["01234565"], output="Érvényes kód.")
test("Hét számjegy", inputs=[9638507], output="Nyolc számjegy kell.")
test("Betű a kódban", inputs=["9638507x"], output="Nyolc számjegy kell.")
```

## Tipikus hibák
Az érvényes kódot is hibásnak látja, tehát nem jó összeg jön ki. Az első, a harmadik, az ötödik és a hetedik számjegyet kell 3-mal szorozni. Ezek **indexe** 0, 2, 4 és 6, vagyis páros.
```python
code: str = input("Vonalkód: ").strip()
if len(code) != 8 or not code.isdigit():
    print("Nyolc számjegy kell.")
else:
    total: int = 0
    for i in range(len(code)):
        digit: int = int(code[i])
        if i % 2 == 0:
            total += digit
        else:
            total += digit
    if total % 10 == 0:
        print("Érvényes kód.")
    else:
        print("Hibás kód.")
```

A program a betűt is megpróbálta számmá alakítani, és leállt. A hossz mellett azt is vizsgáld meg előre, hogy csupa számjegy-e a szöveg: `isdigit()`.
Minta: `^(?![\s\S]*isdigit)`
```python
code: str = input("Vonalkód: ").strip()
if len(code) != 8:
    print("Nyolc számjegy kell.")
else:
    total: int = 0
    for i in range(len(code)):
        digit: int = int(code[i])
        if i % 2 == 0:
            total += digit * 3
        else:
            total += digit
    if total % 10 == 0:
        print("Érvényes kód.")
    else:
        print("Hibás kód.")
```

## Hibás próbák
```python
code: str = input("Vonalkód: ").strip()
if len(code) != 8 or not code.isdigit():
    print("Nyolc számjegy kell.")
else:
    total: int = 0
    for i in range(len(code)):
        digit: int = int(code[i])
        if i % 2 == 1:
            total += digit * 3
        else:
            total += digit
    if total % 10 == 0:
        print("Érvényes kód.")
    else:
        print("Hibás kód.")
```

```python
code: str = input("Vonalkód: ").strip()
if not code.isdigit():
    print("Nyolc számjegy kell.")
else:
    total: int = 0
    for i in range(len(code)):
        digit: int = int(code[i])
        if i % 2 == 0:
            total += digit * 3
        else:
            total += digit
    if total % 10 == 0:
        print("Érvényes kód.")
    else:
        print("Hibás kód.")
```

## Megjegyzés
Azért kell a 3-as szorzó, hogy két szomszédos számjegy felcserélése is többnyire kiderüljön: sima összegnél a sorrend nem számítana. A kódot szövegként kezeljük, mert számként az elején álló 0 elveszne.
