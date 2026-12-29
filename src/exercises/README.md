# Interaktív gyakorlófeladatok

Egy feladat egy fájl: `src/exercises/<tárgy>/NN-angol-nev.md`. A tárgy `python`, `csharp`, `sql`, `javascript` vagy `web` (HTML és CSS). A sorszám csak a sorrendet adja, a címben nem jelenik meg, ezért később is beszúrható közéjük egy új.

## Kipróbálás

```text
npm run build-practice
npm run check-exercises                    mind
npm run check-exercises python             egy tárgy
npm run check-exercises sql/still-waiting  egy feladat
```

Az ellenőrző valódi böngészőben, az oldal saját motorjával fut. Akkor jó egy feladat, ha

- a megoldás minden teszten átmegy,
- a kiinduló kód megbukik,
- minden tipikus hiba megbukik, és a saját magyarázatát kapja.

## A fejléc

```text
---
title: Elosztott számla
chapter: 7.3
level: 2
---
```

| Mező | Mit jelent? |
|---|---|
| `title` | A feladat címe. |
| `chapter` | A jegyzet fejezete (`7`) vagy szakasza (`7.3`). Erre mutat a „Hol tanultad?” link, és a feladat csak az addigi anyagra építhet. |
| `level` | Nehézség: 1, 2 vagy 3. |
| `kind` | Csak akkor kell, ha nem a tárgy alapesete (lásd lejjebb). |
| `database`, `order`, `names` | Csak SQL (lásd ott). |

| `kind` | Mit ír a diák? | Alapeset |
|---|---|---|
| `python` | Python-program | `python` |
| `csharp` | konzolos C#-program | `csharp` |
| `sql` | SQL-utasítás | `sql` |
| `js` | JavaScript oldal nélkül: konzol és függvények | `javascript` |
| `page` | JavaScript egy kész oldalhoz | – |
| `html` | a teljes HTML-oldal | `web` |
| `css` | stíluslap egy kész oldalhoz | – |

## A szakaszok

A fejléc után a feladat szövege áll (Markdown), azután ezek közül annyi, amennyi kell, tetszőleges sorrendben:

| Szakasz | Tartalma |
|---|---|
| `## Kiindulás` | Kódblokk: ez áll a szerkesztőben. Elhagyható. |
| `## Tippek` | Felsorolás, a gyengébbtől az erősebbig. Egyesével nyílnak meg. |
| `## Megoldás` | Kódblokk. **Kötelező.** |
| `## Ellenőrzés` | A tesztek. SQL-nél elhagyható, máshol **kötelező**. |
| `## Tipikus hibák` | Magyarázat, alatta a hibás kód; akárhányszor ismételve. A diák akkor kapja meg a magyarázatot, ha az ő eredménye ugyanaz, mint a hibás kódé. |
| `## Hibás próbák` | Csak kódblokkok. Az ellenőrző megnézi, hogy megbuknak-e; az oldalra nem kerülnek ki. |
| `## Megjegyzés` | A sikeres megoldás után jelenik meg. |
| `## Kikötések` | Mi szerepeljen, és mi ne a kódban (lásd lejjebb). |
| `## Fájl: names.txt` | Kódblokk: egy fájl a program mellett (Python, C#). Több is lehet. |
| `## Oldal` | HTML-kódblokk. A `page` és a `css` feladatnál kötelező. |
| `## Stílus` | CSS-kódblokk a kész oldalhoz. A `css` feladatnál a diák stílusai elé kerül. |
| `## Válaszok` | A kitalált szerver válaszai (`fetch`). |
| `## Kezdő adatok`, `## Más adatok` | SQL-utasítások (lásd ott). |

A kódblokk nyelve mindig legyen kiírva: `python`, `csharp`, `sql`, `js`, `html`, `css`, a sima fájlé `text`.

### Kikötések

```text
- tilos: `sum(`, `max(` | Itt a saját ciklusod számoljon.
- kell: `while` | Ehhez a feladathoz while ciklus kell.
```

A „kell” sorban elég, ha a felsoroltak közül **az egyik** megvan. A „tilos” a szövegekben (idézőjelek között) is tiltja a részletet, a megjegyzésekben egyik sem számít.

### Tipikus hiba, amelynek az eredménye üres

Ha a hibás kód eredménye semmitmondó (egy sor sem jött, `None`, hibaüzenet), abból nem derül ki, mi volt a baj. Ilyenkor a magyarázat csak pontosan ugyanarra a kódra jelenik meg, hacsak a magyarázat alatt egy külön sorban nincs reguláris kifejezés, amelynek a diák kódjára illenie kell:

````text
A `NULL`-lal végzett összehasonlítás soha nem igaz. `IS NULL` kell.
Minta: `=\s*null`
```sql
SELECT name FROM animals WHERE adopted_on = NULL;
```
````

## Python

Az „Ellenőrzés” minden `test(…)` hívása friss futás. A `print()` kimenetét nézi: az `input()` kérdésének szövege szabad, a sorok végén álló szóköz és a záró üres sor nem számít.

```python
test(inputs=[3], output="Fizetendő: 4470 Ft")
test("Másik fájllal", files={"plants.txt": "Bambusz;nappali;1;180\n"}, output="""
    1. Növények száma: 1
    2. A legmagasabb: Bambusz (180 cm)
""")
test(call="mask_card('12 3456')", expect="** **56")
test(call="share(100, 0)", raises="ValueError")
test("A today.txt tartalma", written={"today.txt": "Fikusz\nAloe\n"})
test("Három növény van", check=lambda p: len(p["plants"]) == 3 or fail("Nem három elem van a listában."))
```

| Beállítás | Mit néz? |
|---|---|
| első érték | A teszt neve. Elhagyható: ilyenkor a hívás vagy a bemenet lesz az. |
| `inputs` | A begépelt sorok. Mindet be kell olvasnia, és nem kérhet többet. |
| `output` | A teljes kimenet. A `"""` közötti szöveg közös behúzása lekerül. |
| `contains` | Egy szöveg vagy lista: ezek legyenek benne a kimenetben. |
| `call` + `expect` | A kifejezés értéke. A típus is számít: `True` és `1`, `"3"` és `3` nem egyforma. |
| `call` + `raises` | A kivétel osztályának neve. |
| `files` | Ehhez a teszthez más tartalmú fájlok. |
| `written` | A program által írt fájlok tartalma. |
| `check` | Függvény, amely a lefutott programot kapja: `p["név"]` egy változó, `p.output`, `p.lines`, `p.eval("kifejezés")`. A `fail(üzenet, várt, kapott)` jelzi a hibát. |

Teljes példa: [`python/03-electricity-bill.md`](python/03-electricity-bill.md) (bemenet és kimenet), [`python/14-mask-card.md`](python/14-mask-card.md) (függvény), [`python/22-watering-list.md`](python/22-watering-list.md) (fájlok).

## C#

A diák teljes konzolos programot ír (top-level utasítások, C# 14, .NET 10), a tizedesjel vessző, mint egy magyar gépen. A motor forrása az `engines/csharp` mappában van, az építéséhez .NET 10 SDK kell. Az „Ellenőrzés” JavaScript, minden `test('név', { … })` friss futás:

```js
test('A minta', { inputs: [120, '38,5'], output: `
  Egy oldal: 38,50 Ft
  Összesen: 4 620 Ft
` });
test('A hibaüzenet piros', { inputs: [-3, 2], colors: { 'egész számot írj!': 'red' } });
```

| Beállítás | Mit néz? |
|---|---|
| `inputs` | A begépelt sorok. Mindet be kell olvasnia, és nem kérhet többet. |
| `output` | A teljes kimenet, a bemenet kérdései nélkül: azok szövege szabad. A közös behúzás lekerül, a sorvégi szóköz nem számít. |
| `contains` | Egy szöveg vagy tömb: ezek legyenek benne a kimenetben, a kérdésekkel együtt. |
| `files`, `written` | A program melletti fájlok, illetve amit a programnak írnia kell: `{ 'names.txt': '…' }`. |
| `colors` | A szövegrész színe: `red`, `green`, `yellow`, `cyan`, `blue`, `magenta`; `out` az alapszín. |

Nem megy: `Console.SetCursorPosition`, `Console.Read`, több szál, hálózat, JSON és NuGet-csomag. A `Console.ReadKey` Entert ad.

Teljes példa: [`csharp/04-egg-boxes.md`](csharp/04-egg-boxes.md).

## SQL

SQLite fut a böngészőben. Minden futtatás a mintaadatbázis friss másolatán indul.

- `database`: a mintaadatbázis neve. A `pastry-shop` a jegyzet cukrászdája (ez az alapeset), a `shelter` az állatmenhely, az `empty` üres. Új adatbázis: `sql/databases/<név>.sql`.
- `order: yes`: a sorok sorrendje is számít.
- `names: yes`: az oszlopok neve is számít. (Az oszlopok száma és sorrendje mindig.)
- „Ellenőrzés” nélkül a diák utolsó `SELECT`-jének eredményét veti össze a megoldáséval.
- Módosító feladatnál (`INSERT`, `UPDATE`, `DELETE`) a futtatás után **az összes tábla teljes tartalmát** összeveti, ezért itt sem kell „Ellenőrzés”. Az új sorok `id`-je mindegy.
- `CREATE TABLE` és `CREATE VIEW` feladatnál az „Ellenőrzés” lekérdezései a diák és a megoldás adatbázisán is lefutnak, és az eredményük legyen egyforma. A `-- hiba:` kezdetű utasítást az adatbázisnak vissza kell utasítania:

```sql
-- A két sor bekerült
SELECT name, price FROM toys ORDER BY name;
-- hiba: Negatív ár nem lehet
INSERT INTO toys (name, price) VALUES ('Labda', -5);
```

- „Kezdő adatok”: minden futtatás előtt lefut. „Más adatok”: az ellenőrzés ezzel is megismétli a próbát, így a beégetett válasz megbukik.
- Pótolt MariaDB-függvények: `YEAR`, `MONTH`, `DAY`, `HOUR`, `MINUTE`, `WEEKDAY`, `DAYOFWEEK`, `DATEDIFF`, `DATE_FORMAT`, `CURDATE`, `LEFT`, `RIGHT`, `LOCATE`, `CHAR_LENGTH`, `UPPER`, `LOWER`. Nem megy: `INTERVAL`, `TIMESTAMPDIFF`, `DELETE … JOIN`, `UPDATE … JOIN`.

Teljes példa: [`sql/01-first-select.md`](sql/01-first-select.md).

## JavaScript (`js` és `page`), HTML és CSS

Az „Ellenőrzés” JavaScript: `test('név', { beállítások }, függvény)`. A beállítás elhagyható, a függvény lehet `async`. Minden teszt friss programmal, friss oldallal és üres `localStorage`-dzsal indul. A teszt a diák `let` és `const` változóit is látja.

```js
test('average([80, 95, 65])', () => equal(average([80, 95, 65]), 80));
test('Üres tömb', () => throws(() => average([]), 'Nincs pontszám.'));
test('A konzolon', () => output('80'));
```

| Mindenhol | Mit csinál? |
|---|---|
| `equal(kapott, várt, üzenet)` | Érték szerint hasonlít, tömböt és objektumot is. Az üzenet elhagyható. |
| `ok(feltétel, üzenet)`, `fail(üzenet, várt, kapott)` | |
| `throws(függvény, 'az üzenet része')` | Kivételt vár. Aszinkron függvénynél `await throws(…)`. |
| `output('teljes szöveg')`, `logs` | A konzolra írt sorok. |
| `await wait(ezredmásodperc)`, `await until(() => feltétel)` | Várakozás; az `until` legfeljebb 1,5 másodpercig. |
| `requests` | Az elküldött kérések: `method`, `url`, `headers`, `body` (JSON-ból kibontva; ha lemaradt a `JSON.stringify`, `"[object Object]"`), és `requests.maxParallel`. |
| `dialogs` | Az `alert`, `confirm`, `prompt` szövegei. |

| Oldallal (`page`, `html`, `css`) | Mit csinál? |
|---|---|
| `$('szelektor')`, `$$('szelektor')` | Egy elem, illetve tömb. A `$` érthető hibával bukik, ha nincs ilyen elem. |
| `text(elem)` | A látható szöveg, összevont szóközökkel. |
| `click(elem)`, `type(elem, érték)`, `key(elem, 'Enter')`, `submit(űrlap)` | A `type` jelölőnégyzetnél `true` vagy `false` értéket vár. Szövegmezőnél az `input` esemény azonnal jön, a `change` csak akkor, amikor másik elemre lépsz, vagy a `leave()` hívásakor. |
| `style(elem, 'color')` | A számított stílus. A szín alakja `rgb(255, 0, 0)`. |
| `box(elem)` | `left`, `top`, `right`, `bottom`, `width`, `height`, egész képpontban. |
| `await resize(szélesség)` | Átméretezi az ablakot. |
| `source` | A diák kódja szövegként. |

Az elem mindenhol szelektor is lehet: `click('#add')`.

| Beállítás | Mit csinál? |
|---|---|
| `prompts: ['Anna', '12']` | A `prompt()` válaszai. |
| `confirm: false` | A `confirm()` válasza (alapból `true`). |
| `storage: { clicks: '7' }` | Ezzel indul a `localStorage`. |
| `responses: { … }` | Ehhez a teszthez más válaszok a „Válaszok” helyett. |
| `replace: { 'data-n="1"': 'data-n="8"' }` | Csere az oldal HTML-jében, hogy a beégetett válasz megbukjon. |
| `width`, `height`, `timeout` | Az ablak mérete (1000 × 800), és ennyi idő után bukik (8000 ms). |

**Újratöltés:** ha a `test` két függvényt kap, a második előtt az oldal újratöltődik, a `localStorage` megmarad: `test('Megmarad', () => click('#add'), () => equal(text('#count'), '1'))`.

**Válaszok:** egy objektum, a kulcs a módszer és a cím. Az érték lehet függvény is, amely a kérésből készít választ. A fel nem sorolt cím 404-et ad.

```js
{
  "GET /api/books": { body: [{ id: 1, title: "Momo" }], delay: 30 },
  "POST /api/books": ({ body }) => (body.title ? { status: 201, body } : { status: 400, body: { message: "Hiányzó cím" } }),
  "GET /api/broken": { networkError: true }
}
```

**Oldal:** a `<link rel="stylesheet" href="style.css">` helyére a stílus kerül, a `<script src="script.js" defer></script>` csak a látvány kedvéért kell: a diák kódja a teljes oldal után fut le. Elég HTML-részletet is megadni. Kép és külső fájl nem tölthető be. `import` és `export` nem használható.

Teljes példák: [`javascript/21-share.md`](javascript/21-share.md), [`javascript/14-stock.md`](javascript/14-stock.md) (oldallal), [`javascript/25-review.md`](javascript/25-review.md) (szerverrel), [`web/03-swim-table.md`](web/03-swim-table.md), [`web/10-cards.md`](web/10-cards.md) (CSS).
