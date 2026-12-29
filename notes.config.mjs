// A weboldalon megjelenő jegyzetek. Új jegyzet: egy új elem ide, a többit az építés elvégzi.
// pdfPages: a kiadott PDF oldalszáma (ettől függ a könyv vastagsága a főoldalon). pdfVolumes: ha több kötetben jelenik meg, a kötetek száma,
// a pdfPages ilyenkor az összes oldal.
// route: a "rövid út" fejezetei, ha a jegyzetnek van ilyenje.
// folders: ha minden fejezet külön fájlban van (main helyett); intro: a bevezető fájlja, a sorrend a README.md táblázatából jön.
// games: ebből a fájlból derül ki, mely játékok tölthetők le a kiadás oldaláról Windowsra.
// short: a könyv gerincén és a kereső szűrőjében álló cím, „témakör – név” alakban.
// outside: nem tartozik a technikusi képzéshez; a főoldalon szaggatott keretet kap.
// download: mi van még a kiadás oldalán a PDF mellett; '' = csak a PDF.
// project: a jegyzetben épülő mintajáték repója és tervdokumentuma. playUrl: ahol játszható; amíg üres, a link szürke.
export const github = 'https://github.com/JuhaszZoltan';

export const notes = [
  {
    slug: 'python',
    repo: 'PythonBasics2026',
    title: 'Python programozási alapok',
    short: 'Python – Basics',
    main: 'python-notes.md',
    extras: { file: 'python-appendices.md', prefix: 'appendix', part: 'Kiegészítők' },
    pdfPages: 188,
    color: '#F5C83A', onColor: '#15202B', accent: '#7A5C00', accentDark: '#F5C83A',
    summary: 'Teljesen kezdőknek. Az alapfogalmakkal és a telepítéssel indul, és az ágazati alapvizsgára készít fel.',
    needs: 'Visual Studio Code és Python 3.12 vagy újabb.',
    download: 'a kiegészítők, a feladatok fájljai és a tizenöt vizsgafeladatsor nyomtatható lapjai is',
  },
  {
    slug: 'csharp-console',
    repo: 'CSharpConsole2026',
    title: 'C# konzolos programozás',
    short: '.NET C# – Console App',
    main: 'csharp-console-notes.md',
    extras: { file: 'csharp-console-extras.md', prefix: 'extra', part: 'Kiegészítő füzet' },
    pdfPages: 487,
    color: '#2A3E9E', onColor: '#FFFFFF', accent: '#2A3E9E', accentDark: '#A9BBFF',
    summary: 'Az első programtól az objektumokon és a LINQ-lekérdezéseken át a szakmai vizsga konzolos feladatáig.',
    needs: 'Visual Studio 2026 és .NET 10.',
    route: ['01', '02', '03', '04', '05', '06', '08', '09', '12', '13', '14', '16', '17', '29'],
    routeText: 'A rövid út 14 fejezet. Ezekre épülnek a 29. fejezet vizsgaszintű feladatsorai; a többi elmélyít, és a szakma további részeire készít fel.',
    download: 'a kiegészítő füzet (konzolgrafika és játékok), a feladatok fájljai és a mintaprogramok is',
  },
  {
    slug: 'windows-forms',
    repo: 'WinFormsTaskCollection2026',
    title: 'Windows Forms feladatgyűjtemény',
    short: '.NET C# – Windows Forms App',
    main: 'task_collection.md',
    pdfPages: 97,
    color: '#9CCDE8', onColor: '#15202B', accent: '#1F5F82', accentDark: '#9CCDE8',
    summary: 'Ablakos programok C#-ban: gombok, listák, adatfájlok, táblázat, menü, több ablak, adatbázis. A konzolos alapokra épít.',
    needs: 'Visual Studio 2026 és .NET 10.',
  },
  {
    slug: 'wpf',
    repo: 'DotNetWpf2027',
    title: 'WPF: ablakos programok C#-ban',
    short: '.NET C# – Windows Presentation Foundation',
    main: 'wpf-notes.md',
    pdfPages: 175,
    color: '#D9D2C3', onColor: '#15202B', accent: '#6B5B34', accentDark: '#D9D2C3',
    summary: 'Asztali programok Windowsra: szerencsesüti, kapukód, aknakereső, a végén adatbázisos filmtár, tesztekkel és kiadással.',
    needs: 'Visual Studio 2026, .NET 10 és alapszintű C#. Windows Forms-előismeret nem kell.',
    download: 'a kész mintaprogramok és a programokhoz kapott fájlok is, két zipben',
  },
  {
    slug: 'xunit',
    repo: 'XUnitTesting2026',
    title: 'Egységtesztelés xUnittal',
    short: '.NET C# – xUnit Testing',
    main: 'xunit-testing-notes.md',
    pdfPages: 127,
    color: '#A8D26D', onColor: '#15202B', accent: '#3F6B14', accentDark: '#A8D26D',
    summary: 'Tesztek C# programokhoz: az első zöld teszttől a tesztelhető programszerkezeten át a hibajegyekig.',
    needs: 'Visual Studio 2026 és .NET 10.',
    download: 'a megadott és a kész mintaprogramok is, egy zipben',
  },
  {
    slug: 'maui',
    repo: 'DotNetMaui2026',
    title: '.NET MAUI: WinFormsból mobilra',
    short: '.NET C# – MAUI App',
    main: 'maui-notes.md',
    pdfPages: 162,
    color: '#6C3AA8', onColor: '#FFFFFF', accent: '#6C3AA8', accentDark: '#CDB2F0',
    summary: 'Mobilalkalmazás C#-ban azoknak, akik a Windows Forms alapjait már ismerik. Ugyanaz a kód Androidon és Windowson.',
    needs: 'Visual Studio 2026 a .NET MAUI munkacsomaggal, .NET 10 és egy Android-emulátor.',
    download: 'a kész mintaprogramok és a feladatok fájljai is, két zipben',
  },
  {
    slug: 'web-basics',
    repo: 'WebBasics2027',
    title: 'Weboldalak készítése kezdőknek',
    short: 'Web – HTML, CSS',
    folders: { intro: 'tools/intro.md' },
    pdfPages: 125,
    color: '#C4411D', onColor: '#FFFFFF', accent: '#A63512', accentDark: '#FFA98C',
    summary: 'HTML, CSS és Bootstrap teljesen kezdőknek. Egy játékterem oldala épül, a végén három teljes feladatsorral az ágazati alapvizsgára.',
    needs: 'Visual Studio Code és egy böngésző. Előismeret nem kell.',
    download: 'a kommentelt mintakód és a feladatokhoz kapott fájlok is, két zipben',
  },
  {
    slug: 'javascript',
    repo: 'JavaScriptBasics2027',
    title: 'JavaScript a böngészőben',
    short: 'Web – JavaScript',
    folders: { intro: 'tools/intro.md' },
    pdfPages: 70,
    color: '#55C2BC', onColor: '#15202B', accent: '#0F6B66', accentDark: '#7ED8D2',
    summary: 'A nyelv alapjaitól az űrlapokon és a modulokon át a szerverről érkező adatokig. Egy játékterem rekordtáblája épül. Az Angular-, a Web API- és az MVC-jegyzet erre számít.',
    needs: 'HTML- és CSS-alapok, Visual Studio Code, egy böngésző, a gyakorló szerverhez Node.js.',
    download: 'a kommentelt mintakód és a feladatokhoz kapott fájlok is, két zipben',
  },
  {
    slug: 'sql-databases',
    repo: 'SqlDatabases2027',
    title: 'Adatbázisok és SQL',
    short: 'Database – SQL',
    main: 'sql-databases-notes.md',
    pdfPages: 107,
    color: '#7A4A2B', onColor: '#FFFFFF', accent: '#7A4A2B', accentDark: '#E3B48F',
    summary: 'Lekérdezések, tervezés, kapcsolótáblák, és ami a munkahelyen kell hozzá: index, tranzakció, jogok, mentés. Egy cukrászda adatbázisán, MariaDB-vel, SQL Serverrel és SQLite-tal.',
    needs: 'MariaDB és Visual Studio Code a DBCode bővítménnyel. Előismeret csak a C#-os fejezethez kell.',
    download: 'a mintaadatok és két C#-mintaprogram is, egy zipben',
  },
  {
    slug: 'aspnet-web-api',
    repo: 'AspNetCoreWebApi2026',
    title: 'ASP.NET Core Web API',
    short: '.NET C# – ASP.NET Core Web API',
    main: 'aspnet-notes.md',
    extras: { file: 'aspnet-appendices.md', prefix: 'appendix', part: 'Kiegészítők' },
    pdfPages: 156,
    color: '#0B6E5B', onColor: '#FFFFFF', accent: '#0B6E5B', accentDark: '#7FD6C2',
    summary: 'REST API az első végponttól az adatbázisig, a kliensekig és a teljes vizsgafeladatsorokig.',
    needs: 'Visual Studio 2026 az ASP.NET munkacsomaggal és .NET 10.',
    download: 'a kiegészítők kötete, a feladatok fájljai és a mintaprogramok is',
  },
  {
    slug: 'aspnet-mvc',
    repo: 'AspNetCoreMvc2026',
    title: 'ASP.NET Core MVC',
    short: '.NET C# – ASP.NET Core MVC',
    main: 'aspnet-mvc-notes.md',
    part: 'I. rész',
    extras: { file: 'aspnet-mvc-notes-part-2.md', prefix: '', part: 'II. rész: ami a munkahelyen vár', lead: 'A II. részről' },
    pdfPages: 364,
    pdfVolumes: 2,
    color: '#B02A4C', onColor: '#FFFFFF', accent: '#B02A4C', accentDark: '#F5A3B7',
    summary: 'Teljes webalkalmazás egy kézművesháznak az első oldaltól a közzétételig, majd tovább a webáruházig és az üzemeltetésig.',
    needs: 'Visual Studio 2026 az ASP.NET munkacsomaggal, .NET 10 és a vele települő LocalDB.',
    download: 'a mintaprogramok és a feladatok fájljai is, két zipben',
  },
  {
    slug: 'angular',
    repo: 'AngularBasics2027',
    title: 'Angular alapok TypeScripttel',
    short: 'Web – Angular',
    folders: { intro: 'tools/intro.md' },
    pdfPages: 132,
    color: '#F39AC1', onColor: '#15202B', accent: '#A3195B', accentDark: '#F7B5D2',
    summary: 'Webalkalmazás a böngészőben, az első parancstól a kiadásig. Egy ház közös kölcsönzőpolca épül, a végén pedig egy webshop ASP.NET Core Web API-val, annak, aki C#-ban is ír szervert.',
    needs: 'HTML-, CSS- és JavaScript-alapok, Node.js, Angular 22 és Visual Studio Code. A webshophoz Visual Studio 2026 és .NET 10 is.',
    download: 'a gyakorló szerver és a webshop fájljai is, egy zipben',
  },
  {
    slug: 'unity-2d',
    repo: 'Unity2DGameDev2026',
    title: 'Unity 2D játékfejlesztés',
    short: 'GameDev – Unity 2D',
    outside: true,
    main: 'unity-notes.md',
    pdfPages: 699,
    color: '#1D2733', onColor: '#FFFFFF', accent: '#34506B', accentDark: '#B4C9DC',
    summary: 'Egy platformjáték felépítése az első sprite-tól a kiadásig: mozgás, harc, ellenségek, hang, pályák, menük, mentés.',
    needs: 'Unity 6.7 LTS és Visual Studio 2026.',
    project: { title: 'Cinderwood', slug: 'cinderwood', repo: 'Unity2DCinderwood2026', gdd: 'docs/cinderwood-gdd.md', playUrl: 'https://juhaszzoltan.github.io/cinderwood/' },
  },
  {
    slug: 'godot',
    repo: 'GodotGames2027',
    title: 'Godot C#-ban, kis játékokon át',
    short: 'GameDev – Godot',
    outside: true,
    folders: { intro: 'tools/part-1.md' },
    games: 'tools/export_games.py',
    pdfPages: 450,
    pdfVolumes: 3,
    color: '#3A78A8', onColor: '#FFFFFF', accent: '#2B6490', accentDark: '#93C6EA',
    summary: 'Minden fejezet egy kész kis játék, más műfajban és más hangulatban: kalandkönyv, Pong, Snake, aknakereső, túlélő aréna, tower defense, pakliépítős.',
    needs: 'Godot 4.8 (.NET), .NET 10 SDK és alapszintű C#.',
    download: 'a kész Godot-projektek is, egy zipben',
  },
  {
    slug: 'git-github',
    repo: 'GitHubGuide2026',
    title: 'Git és GitHub lépésről lépésre',
    short: 'DevTools – Git, GitHub',
    main: 'github-guide.md',
    pdfPages: 79,
    color: '#F08A24', onColor: '#15202B', accent: '#9A4B00', accentDark: '#FFB870',
    summary: 'Képernyőképes útmutató a fiók létrehozásától a beadott repóig és a csoportmunkáig, VS Code-hoz és Visual Studióhoz.',
    needs: 'Visual Studio Code vagy Visual Studio 2026, és Git.',
  },
  {
    slug: 'project-teamwork',
    repo: 'ProjectTeamwork2027',
    title: 'Projektmunka csapatban: az ötlettől a vizsgaremekig',
    short: 'Projektmunka – Teamwork',
    main: 'project-teamwork-notes.md',
    pdfPages: 26,
    color: '#B9B4DC', onColor: '#15202B', accent: '#574F94', accentDark: '#C9C4EC',
    summary: 'Két-három fős csapatoknak: tervezés, szerepek, vízesés, Scrum és Kanban, végül a vizsgaremek leadása és bemutatása.',
    needs: 'Program nem kell. Az 1–3. és az 5. fejezet az ágazati alapvizsgához is jó.',
    download: '',
  },
  {
    slug: 'developer-english',
    repo: 'DeveloperEnglish2027',
    title: 'Szakmai angol szoftverfejlesztőknek és -tesztelőknek',
    short: 'Szakmai angol – Developer English',
    main: 'developer-english.md',
    pdfPages: 123,
    color: '#5F6B1A', onColor: '#FFFFFF', accent: '#5A6618', accentDark: '#CBD67A',
    summary: 'Hibajegyen, pull requesten, vizsgabemutatón és állásinterjún gyakoroltatja az angolt, önálló felkészüléshez is.',
    needs: 'Program nem kell. A célszint B1, a fejezetek egymás nélkül is érthetők.',
    download: '',
  },
];

// A főoldal ajánlója.
export const startingPoints = [
  { title: 'Még sosem programoztam', notes: ['python', 'web-basics'] },
  { title: 'Programoztam már, de C#-ban nem', notes: ['csharp-console'] },
  { title: 'A C# alapjai megvannak', notes: ['windows-forms', 'wpf', 'xunit', 'maui', 'aspnet-web-api', 'aspnet-mvc', 'unity-2d', 'godot'] },
  { title: 'A HTML és a CSS már megy', notes: ['javascript'] },
  { title: 'A HTML, a CSS és a JavaScript már megy', notes: ['angular'] },
  { title: 'Bármikor jól jön', notes: ['sql-databases', 'git-github', 'project-teamwork', 'developer-english'] },
];

// Tanulási utak. Egy lépés vagy jegyzet (note), vagy olyan téma, amelyhez itt még nincs jegyzet (missing).
// chapters: csak a megadott fejezetek kellenek hozzá; nélküle a teljes jegyzet. optional: kihagyható lépés.
export const paths = [
  {
    slug: 'dotnet',
    title: '.NET-programozó',
    goal: 'Asztali és mobilalkalmazást írsz C#-ban, tiszta kóddal, tesztelhetően.',
    steps: [
      { note: 'csharp-console', text: 'Az alapoktól a tesztelhető kódig. Az első kilenc fejezet után már elkezdheted mellette a Windows Formsot is.' },
      { note: 'windows-forms', text: 'Ablak, gombok, események: a program már nem fentről lefelé fut, hanem a felhasználóra vár.' },
      { note: 'maui', text: 'Ugyanaz a tudás telefonon: több képernyő, adatkötés, adatok az internetről.' },
    ],
  },
  {
    slug: 'aspnet',
    title: 'ASP.NET-fullstack',
    goal: 'Teljes webalkalmazást építesz: adatbázis, szerver és felület.',
    steps: [
      { note: 'csharp-console', chapters: ['01', '02', '03', '04', '05', '06', '08', '09', '10', '12', '13', '14', '16', '21', '24'], text: 'Osztályok, listák, LINQ, kivételek, interfész: ezekre épül a szerveroldali kód.' },
      { note: 'web-basics', text: 'Az oldal váza és kinézete: HTML, CSS, Bootstrap.' },
      { note: 'javascript', text: 'Működő oldal: események, űrlapok, adatok a szerverről.' },
      { note: 'sql-databases', text: 'Lekérdezések és tervezés: a szerveroldali jegyzetek ezt ismertnek veszik.' },
      { note: 'aspnet-web-api', text: 'REST API adatbázissal és tesztekkel. A technikusi vizsga backend-feladata is ilyen.' },
      { note: 'aspnet-mvc', text: 'Kész oldalakat küldő szerver: űrlapok, bejelentkezés, jogosultság, közzététel.' },
      { note: 'angular', text: 'A böngészőben futó felület a Web API fölé.' },
    ],
  },
  {
    slug: 'game-dev',
    title: 'Játékfejlesztő',
    goal: 'Saját 2D platformjátékot készítesz Unityben.',
    steps: [
      { note: 'csharp-console', chapters: ['01', '02', '03', '04', '05', '08'], text: 'Típusok, ciklusok, metódusok, osztályok: ennyi C# kell az első scriptekhez.' },
      { note: 'unity-2d', text: 'Egyetlen játék épül végig: mozgás, harc, ellenségek, hang, pálya.' },
      { note: 'csharp-console', chapters: ['18', '19', '21', '22', '23', '24'], optional: true, text: 'Objektumorientált programozás: akkor jön jól, amikor a játékodban már sokféle ellenség és tárgy van.' },
    ],
  },
];
// Mindegyik út elé és mellé.
export const pathBasics = [
  { note: 'python', text: 'Ha még sosem programoztál, itt kezdd.' },
  { note: 'git-github', text: 'Már az első programjaidat is érdemes feltölteni. A saját fejlesztőkörnyezeted fejezete elég.' },
];

// A vizsgakvíz kérdéseinek repója.
export const quizBank = 'ExamQuizBank';
// A feladatbank repója, és hogy melyik témájához melyik jegyzet való (ennek a színét is kapja).
export const taskBank = {
  repo: 'CodingTaskBank',
  notes: { 'programming-basics': 'csharp-console', 'csharp-basics': 'csharp-console', 'csharp-file-reading': 'csharp-console', 'file-reading': 'csharp-console', 'csharp-linq': 'csharp-console', 'csharp-algorithms': 'csharp-console', winforms: 'windows-forms', 'aspnet-api': 'aspnet-web-api', 'aspnet-mvc': 'aspnet-mvc', wpf: 'wpf', maui: 'maui', xunit: 'xunit', python: 'python', sql: 'sql-databases', 'html-css': 'web-basics', 'bootstrap-pages': 'web-basics', javascript: 'javascript', 'js-ts': 'javascript', angular: 'angular' },
  // Amelyik nyelvnek vagy keretrendszernek bármelyik témában saját jegyzete van; a többinél a témáé számít.
  languageNotes: { python: 'python', wpf: 'wpf', maui: 'maui', typescript: 'angular' },
  // Megszűnt témák, amelyeknek a lapjai máshová kerültek: a régi címük oda irányít.
  moved: { python: { topic: 'programming-basics', language: 'python' }, 'csharp-basics': { topic: 'programming-basics', language: 'csharp' }, 'csharp-file-reading': { topic: 'file-reading', language: 'csharp' } },
  // Jegyzetben álló teljes feladatsorok, amelyekre a lista a végén mutat.
  fromNotes: [
    { note: 'python', chapter: 'E', level: 'alapvizsga', languages: ['python'], title: 'Python: teljes vizsgafeladatsorok', description: 'Tizenöt feladatsor az ágazati alapvizsga programozás részéhez, egyenként 60 percre, a könnyebbtől a nehezebb felé. Ezek a Python-jegyzetben vannak, a végükön ott a megoldás is.' },
  ],
};

// Félkész oldalak: a nyilvános változatból kimaradnak, a menüpontjuk szürke. Ha egy elkészült, vedd ki innen.
export const unfinishedPages = ['about', 'cv', 'credits', 'faq', 'blog', 'paths'];
