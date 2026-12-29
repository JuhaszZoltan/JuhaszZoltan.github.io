# juhaszzoltan.github.io

A programozás jegyzeteim weboldala. A jegyzetek szövege nem itt van: az építés minden jegyzet saját repójából a legutóbbi kiadott címkét (`vX.Y`) tölti le, és abból készít oldalakat.

## Használat

Node.js 22 és .NET 10 SDK kell hozzá (az utóbbi a C#-gyakorlók motorjához).

```sh
npm ci
npm run prepare-notes   # a jegyzetek letöltése, a képek tömörítése, a mermaid-ábrák megrajzolása (Chrome kell hozzá, más helyen: CHROME_PATH)
npm run dev             # helyi előnézet (keresés nélkül)
npm run build           # a kész oldal a dist mappában, kereshetően
npm run check           # belső linkek, képek, címsorok, helykitöltők
```

A félkész oldalak listája a `notes.config.mjs` végén áll (`unfinishedPages`). Ezek és a `draft: true` jelölésű blogbejegyzések csak `SHOW_DRAFTS=1` környezeti változóval készülnek el (egy-egy oldal: `SHOW_DRAFTS=paths`), a nyilvános oldalon a menüpontjuk szürke.

## Közzététel

A `.github/workflows/publish.yml` minden push után és naponta egyszer újraépíti és közzéteszi az oldalt, így a jegyzetek új kiadása magától megjelenik. Azonnali frissítés: **Actions > Oldal közzététele > Run workflow**. Ha az ellenőrzés hibát vagy helykitöltőt talál, a régi változat marad kint.

## Mi hol van?

| Mit szeretnél? | Hol? |
|---|---|
| jegyzetet felvenni, színt, leírást, rövid utat módosítani | `notes.config.mjs` |
| a Rólam oldalt, önéletrajzot, gyakori kérdéseket írni | `src/content/*.md` |
| blogbejegyzést írni | `src/content/blog/<cim-angolul>.md` |
| a kinézeten változtatni | `src/styles/site.css` |
| a jegyzetek Markdownjának feldolgozása | `src/lib/markdown.mjs`, `src/lib/notes.mjs` |
| folyamatos olvasás (a következő rész betöltése görgetéskor) | `src/lib/reader.js` |
| fejezetenként külön fájlban tárolt jegyzetek összefűzése (Godot, Angular) | `src/lib/source.mjs` |
| a mintajáték linkjei és a tervdokumentuma (GDD) | `notes.config.mjs` (`project`), `src/pages/notes/[note]/gdd.astro` |
| a letölthető játékok listája és méretük | `notes.config.mjs` (`games`), `scripts/prepare-notes.mjs` (`findGames`); ami nincs fent a kiadásnál, kimarad |
| a mermaid-ábrák színe, betűje | `scripts/diagrams.mjs`; az elhelyezésük: `src/styles/site.css` (`.diagram`) |
| interaktív gyakorlófeladatot írni vagy javítani | `src/exercises/`, a formátum: [`src/exercises/README.md`](src/exercises/README.md); próba: `npm run build-practice`, `npm run check-exercises` |
| a gyakorlók szerkesztője, futtatása, ellenőrzése | `src/practice/`, a kinézete: `src/styles/practice.css` |
| a C#-gyakorlók motorja (.NET és Roslyn a böngészőben) | `engines/csharp/`, az építése: `scripts/build-csharp.mjs`; .NET 10 SDK kell hozzá, a változata: `global.json` |
| vizsgakvíz-kérdést írni vagy javítani | az `ExamQuizBank` repóban, a formátum az ottani README-ben; az a kérdés, amelyiknek nem létező fejezetre mutat a linkje, kimarad |
| a vizsgakvíz sorsolása, pontozása, felülete | `src/quiz/` (próba: `node --test src/quiz/rules.test.js`), `src/lib/quiz.mjs`, `src/views/quiz.astro`, a kinézete: `src/styles/quiz.css` |
| feladatot írni vagy javítani a feladatbankba | a `CodingTaskBank` repóban, a felépítés az ottani README-ben; a témák jegyzete és színe: `notes.config.mjs` (`taskBank`) |
| a feladatbank oldalai | `src/lib/tasks.mjs`, `src/views/tasks.astro`, `src/pages/tasks/`, a kinézetük: `src/styles/tasks.css` |
| a két külön repó hibája | a hibás kérdés vagy feladat kimarad, az oldal többi része kikerül; a figyelmeztetés a futás összefoglalójában áll. Szigorú próba: `STRICT_BANKS=1`, helyi mappából: `QUIZ_BANK`, `TASK_BANK` |
| melyik fájlnévből lesz link a GitHubra | `src/lib/notes.mjs` (`fileUrl`); a célokat a `check` ellenőrzi |

## Licenc

A jegyzetek és az oldal szövege: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.hu).
