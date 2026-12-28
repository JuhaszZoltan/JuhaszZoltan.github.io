// A weboldalon megjelenő jegyzetek. Új jegyzet: egy új elem ide, a többit az építés elvégzi.
// pdfPages: a kiadott PDF oldalszáma (ettől függ a könyv vastagsága a főoldalon). pdfVolumes: ha több kötetben jelenik meg, a kötetek száma,
// a pdfPages ilyenkor az összes oldal.
// route: a "rövid út" fejezetei, ha a jegyzetnek van ilyenje.
// folders: ha minden fejezet külön fájlban van (main helyett); intro: a bevezető fájlja, a sorrend a README.md táblázatából jön.
// games: ebből a fájlból derül ki, mely játékok tölthetők le a kiadás oldaláról Windowsra.
// download: mi van még a kiadás oldalán a PDF mellett.
// project: a jegyzetben épülő mintajáték repója és tervdokumentuma. playUrl: ahol játszható; amíg üres, a link szürke.
export const github = 'https://github.com/JuhaszZoltan';

export const notes = [
  {
    slug: 'python',
    repo: 'PythonBasics2026',
    title: 'Python programozási alapok',
    short: 'Python',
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
    short: 'C# konzolos programozás',
    main: 'csharp-console-notes.md',
    extras: { file: 'csharp-console-extras.md', prefix: 'extra', part: 'Kiegészítő füzet' },
    pdfPages: 531,
    color: '#2A3E9E', onColor: '#FFFFFF', accent: '#2A3E9E', accentDark: '#A9BBFF',
    summary: 'Az első programtól az objektumokon és a LINQ-lekérdezéseken át a szakmai vizsga konzolos feladatáig.',
    needs: 'Visual Studio 2026 és .NET 10.',
    route: ['01', '02', '03', '04', '05', '06', '08', '09', '12', '13', '14', '16', '17', '29'],
    routeText: 'A rövid út 14 fejezet. Ezekre épülnek a 29. fejezet vizsgaszintű feladatsorai; a többi elmélyít, és a szakma további részeire készít fel.',
  },
  {
    slug: 'windows-forms',
    repo: 'WinFormsTaskCollection2026',
    title: 'Windows Forms feladatgyűjtemény',
    short: 'Windows Forms',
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
    short: 'WPF',
    main: 'wpf-notes.md',
    pdfPages: 181,
    color: '#D9D2C3', onColor: '#15202B', accent: '#6B5B34', accentDark: '#D9D2C3',
    summary: 'Asztali programok Windowsra: szerencsesüti, kapukód, aknakereső, a végén adatbázisos filmtár, tesztekkel és kiadással.',
    needs: 'Visual Studio 2026, .NET 10 és alapszintű C#. Windows Forms-előismeret nem kell.',
    download: 'a programokhoz kapott fájlok is, egy zipben',
  },
  {
    slug: 'xunit',
    repo: 'XUnitTesting2026',
    title: 'Egységtesztelés xUnittal',
    short: 'xUnit',
    main: 'xunit-testing-notes.md',
    pdfPages: 136,
    color: '#A8D26D', onColor: '#15202B', accent: '#3F6B14', accentDark: '#A8D26D',
    summary: 'Tesztek C# programokhoz: az első zöld teszttől a tesztelhető programszerkezeten át a hibajegyekig.',
    needs: 'Visual Studio 2026 és .NET 10.',
  },
  {
    slug: 'maui',
    repo: 'DotNetMaui2026',
    title: '.NET MAUI: WinFormsból mobilra',
    short: '.NET MAUI',
    main: 'maui-notes.md',
    pdfPages: 157,
    color: '#6C3AA8', onColor: '#FFFFFF', accent: '#6C3AA8', accentDark: '#CDB2F0',
    summary: 'Mobilalkalmazás C#-ban azoknak, akik a Windows Forms alapjait már ismerik. Ugyanaz a kód Androidon és Windowson.',
    needs: 'Visual Studio 2026 a .NET MAUI munkacsomaggal, .NET 10 és egy Android-emulátor.',
  },
  {
    slug: 'aspnet-web-api',
    repo: 'AspNetCoreWebApi2026',
    title: 'ASP.NET Core Web API',
    short: 'ASP.NET Core Web API',
    main: 'aspnet-notes.md',
    extras: { file: 'aspnet-appendices.md', prefix: 'appendix', part: 'Kiegészítők' },
    pdfPages: 161,
    color: '#0B6E5B', onColor: '#FFFFFF', accent: '#0B6E5B', accentDark: '#7FD6C2',
    summary: 'REST API az első végponttól az adatbázisig, a kliensekig és a teljes vizsgafeladatsorokig.',
    needs: 'Visual Studio 2026 az ASP.NET munkacsomaggal és .NET 10.',
  },
  {
    slug: 'aspnet-mvc',
    repo: 'AspNetCoreMvc2026',
    title: 'ASP.NET Core MVC',
    short: 'ASP.NET Core MVC',
    main: 'aspnet-mvc-notes.md',
    part: 'I. rész',
    extras: { file: 'aspnet-mvc-notes-part-2.md', prefix: '', part: 'II. rész: ami a munkahelyen vár', lead: 'A II. részről' },
    pdfPages: 303,
    color: '#B02A4C', onColor: '#FFFFFF', accent: '#B02A4C', accentDark: '#F5A3B7',
    summary: 'Teljes webalkalmazás egy kézművesháznak az első oldaltól a közzétételig, majd tovább a webáruházig és az üzemeltetésig.',
    needs: 'Visual Studio 2026 az ASP.NET munkacsomaggal, .NET 10 és a vele települő LocalDB.',
  },
  {
    slug: 'angular',
    repo: 'AngularBasics2027',
    title: 'Angular alapok TypeScripttel',
    short: 'Angular',
    folders: { intro: 'tools/intro.md' },
    pdfPages: 133,
    color: '#F39AC1', onColor: '#15202B', accent: '#A3195B', accentDark: '#F7B5D2',
    summary: 'Webalkalmazás a böngészőben, az első parancstól a kiadásig. Egy ház közös kölcsönzőpolca épül, a végén pedig egy webshop ASP.NET Core Web API-val, annak, aki C#-ban is ír szervert.',
    needs: 'HTML-, CSS- és JavaScript-alapok, Node.js, Angular 22 és Visual Studio Code. A webshophoz Visual Studio 2026 és .NET 10 is.',
    download: 'a gyakorló szerver és a webshop fájljai is, egy zipben',
  },
  {
    slug: 'unity-2d',
    repo: 'Unity2DGameDev2026',
    title: 'Unity 2D játékfejlesztés',
    short: 'Unity 2D',
    main: 'unity-notes.md',
    pdfPages: 703,
    color: '#1D2733', onColor: '#FFFFFF', accent: '#34506B', accentDark: '#B4C9DC',
    summary: 'Egy platformjáték felépítése az első sprite-tól a kiadásig: mozgás, harc, ellenségek, hang, pályák, menük, mentés.',
    needs: 'Unity 6.7 LTS és Visual Studio 2026.',
    project: { title: 'Cinderwood', slug: 'cinderwood', repo: 'Unity2DCinderwood2026', gdd: 'docs/cinderwood-gdd.md', playUrl: 'https://juhaszzoltan.github.io/cinderwood/' },
  },
  {
    slug: 'godot',
    repo: 'GodotGames2027',
    title: 'Godot C#-ban, kis játékokon át',
    short: 'Godot',
    folders: { intro: 'tools/part-1.md' },
    games: 'tools/export_games.py',
    pdfPages: 459,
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
    short: 'Git és GitHub',
    main: 'github-guide.md',
    pdfPages: 73,
    color: '#F08A24', onColor: '#15202B', accent: '#9A4B00', accentDark: '#FFB870',
    summary: 'Képernyőképes útmutató a fiók létrehozásától a beadott repóig és a csoportmunkáig, VS Code-hoz és Visual Studióhoz.',
    needs: 'Visual Studio Code vagy Visual Studio 2026, és Git.',
  },
];

// A főoldal ajánlója.
export const startingPoints = [
  { title: 'Még sosem programoztam', notes: ['python'] },
  { title: 'Programoztam már, de C#-ban nem', notes: ['csharp-console'] },
  { title: 'A C# alapjai megvannak', notes: ['windows-forms', 'wpf', 'xunit', 'maui', 'aspnet-web-api', 'aspnet-mvc', 'unity-2d', 'godot'] },
  { title: 'A HTML, a CSS és a JavaScript már megy', notes: ['angular'] },
  { title: 'Bármikor jól jön', notes: ['git-github'] },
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
      { missing: 'HTML, CSS, JavaScript és SQL', text: 'A webes jegyzetek ezeket ismertnek veszik.' },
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

// Félkész oldalak: a nyilvános változatból kimaradnak, a menüpontjuk szürke. Ha egy elkészült, vedd ki innen.
export const unfinishedPages = ['about', 'cv', 'credits', 'faq', 'blog', 'paths'];
