---
title: Lift
chapter: 8.2
level: 2
---
Írj `Elevator` osztályt! A lift a földszinten (0) indul, és a konstruktorban kapja meg, melyik a legfelső emelet.

- `floor`: lekérdezhető, hányadik emeleten áll. Kívülről ne lehessen átírni: az osztály minden mezője **privát** legyen.
- `up()` és `down()`: egy emeletet megy. Ha már a legfelsőn vagy a földszinten van, helyben marad.
- `goTo(floor)`: a megadott emeletre megy. Ha nincs olyan emelet, `Error` kivételt dob ezzel az üzenettel: `Nincs ilyen emelet.`

```js
const elevator = new Elevator(4);
elevator.up();
elevator.goTo(3);
elevator.floor; // 3
```

## Kiindulás
```js
class Elevator {

}
```

## Tippek
- A privát mező neve `#` jellel kezdődik, és az osztály elején kell felsorolni. Két dolgot kell megjegyezni: hol áll a lift, és meddig mehet.
- A `get floor() { return this.#floor; }` miatt az `elevator.floor` zárójel nélkül olvasható. Ha nincs hozzá `set`, kívülről nem írható.
- A `Math.min(this.#top, this.#floor + 1)` sosem lesz nagyobb a legfelső emeletnél.
- A `goTo` elején ellenőrizz, és hiba esetén `throw new Error("…")`. A lift ilyenkor marad, ahol volt.

## Megoldás
```js
class Elevator {
  #floor = 0;
  #top;

  constructor(top) {
    this.#top = top;
  }

  get floor() {
    return this.#floor;
  }

  up() {
    this.#floor = Math.min(this.#top, this.#floor + 1);
  }

  down() {
    this.#floor = Math.max(0, this.#floor - 1);
  }

  goTo(floor) {
    if (!Number.isInteger(floor) || floor < 0 || floor > this.#top) {
      throw new Error("Nincs ilyen emelet.");
    }
    this.#floor = floor;
  }
}
```

## Ellenőrzés
```js
function ride(top, ...steps) {
  const elevator = new Elevator(top);
  for (const step of steps) {
    if (typeof step === "number") {
      elevator.goTo(step);
    } else {
      elevator[step]();
    }
  }
  return elevator.floor;
}
function overwrite() {
  const elevator = new Elevator(4);
  elevator.up();
  try {
    elevator.floor = 99;
  } catch {
    // modulban kivétel, máshol csendben marad
  }
  return elevator.floor;
}
function publicFields() {
  return Object.keys(new Elevator(4));
}
function afterError() {
  const elevator = new Elevator(4);
  elevator.goTo(2);
  try {
    elevator.goTo(7);
  } catch {
    // ezt vártuk
  }
  return elevator.floor;
}

test('A földszintről indul', () => equal(ride(4), 0));
test('Kettőt fel, egyet le', () => equal(ride(4, "up", "up", "down"), 1));
test('goTo(3)', () => equal(ride(4, 3), 3));
test('Kétemeletes házban háromszor fel', () => equal(ride(2, "up", "up", "up"), 2));
test('A földszintről lefelé', () => equal(ride(4, "down"), 0));
test('A legfelső emeletre is elmegy', () => equal(ride(4, 4), 4));
test('goTo(5) egy négyemeletes házban', () => throws(() => ride(4, 5), 'Nincs ilyen emelet.'));
test('goTo(-1)', () => throws(() => ride(4, -1), 'Nincs ilyen emelet.'));
test('Hibás goTo után a helyén marad', () => equal(afterError(), 2, 'A lift a hibás kérés után elmozdult.'));
test('Kívülről nem írható át', () => equal(overwrite(), 1, 'Az elevator.floor = 99 megváltoztatta az emeletet.'));
test('Nincs kívülről látható mező', () => equal(publicFields(), [], 'Ez a mező kívülről is elérhető. Kezdd a nevét # jellel.'));
```

## Tipikus hibák
A lift kiment a tetőn. A legfelső emeletről az `up()` ne vigye tovább.
```js
class Elevator {
  #floor = 0;
  #top;

  constructor(top) {
    this.#top = top;
  }

  get floor() {
    return this.#floor;
  }

  up() {
    this.#floor = this.#floor + 1;
  }

  down() {
    this.#floor = Math.max(0, this.#floor - 1);
  }

  goTo(floor) {
    if (!Number.isInteger(floor) || floor < 0 || floor > this.#top) {
      throw new Error("Nincs ilyen emelet.");
    }
    this.#floor = floor;
  }
}
```

A lift a földszint alá ment. A `down()` a nullánál álljon meg.
```js
class Elevator {
  #floor = 0;
  #top;

  constructor(top) {
    this.#top = top;
  }

  get floor() {
    return this.#floor;
  }

  up() {
    this.#floor = Math.min(this.#top, this.#floor + 1);
  }

  down() {
    this.#floor = this.#floor - 1;
  }

  goTo(floor) {
    if (!Number.isInteger(floor) || floor < 0 || floor > this.#top) {
      throw new Error("Nincs ilyen emelet.");
    }
    this.#floor = floor;
  }
}
```

A legfelső emelet is létezik, oda is lehet menni. A `>=` helyett `>` kell.
```js
class Elevator {
  #floor = 0;
  #top;

  constructor(top) {
    this.#top = top;
  }

  get floor() {
    return this.#floor;
  }

  up() {
    this.#floor = Math.min(this.#top, this.#floor + 1);
  }

  down() {
    this.#floor = Math.max(0, this.#floor - 1);
  }

  goTo(floor) {
    if (!Number.isInteger(floor) || floor < 0 || floor >= this.#top) {
      throw new Error("Nincs ilyen emelet.");
    }
    this.#floor = floor;
  }
}
```
