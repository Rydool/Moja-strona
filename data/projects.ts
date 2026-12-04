export type SectionIcon = "info" | "tool" | "cpu" | "route" | "monitor" | "shield" | "check" | "flag";

export type ProjectSection = {
  title: string;
  icon?: SectionIcon;
  paragraphs?: string[];
  bullets?: string[];
  /** Duże zdjęcia wkomponowane w opis sekcji. */
  figures?: GalleryImage[];
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  /** Kolor tła ramki okładki (gdy grafika ma własne, jasne tło). */
  bg?: string;
  /** Zdjęcie: szerokie (cała szerokość siatki); okładka: wypełnia ramkę bez marginesów. */
  wide?: boolean;
  href?: string;
  hrefLabel?: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  /** Jedno zdanie na kartę projektu. */
  summary: string;
  /** Okładka; brak = elegancka zaślepka „Zdjęcia wkrótce”. */
  cover?: GalleryImage;
  status?: string;
  tags: string[];
  featured?: boolean;
  /** Projekt czeka na pełny opis i zdjęcia. */
  pending?: boolean;
  highlights?: { value: string; label: string }[];
  specs?: { label: string; value: string }[];
  /** Trzy–cztery krótkie filary projektu nad opisem. */
  pillars?: { title: string; text: string }[];
  sections?: ProjectSection[];
  /** Pokazuje interaktywny podgląd 3D (paletyzacja) pod okładką. */
  viewer3d?: boolean;
  links?: { label: string; href: string; external?: boolean }[];
};

const ARM = "/projekty/ramie-robotyczne";
const GEAR = "/projekty/przekladnia-cykloidalna";
const KEY = "/projekty/keychain3d";

export const projects: Project[] = [
  {
    slug: "ramie-robotyczne",
    title: "Ramię robotyczne 6-DOF",
    summary:
      "Sześcioosiowy manipulator własnej konstrukcji, wykonany w technologii druku 3D, z autorskim panelem sterowania działającym w przeglądarce.",
    cover: {
      src: `${ARM}/cover-light.webp`,
      alt: "Render ramienia robotycznego 6-DOF z chwytakiem",
      width: 1254,
      height: 1254,
    },
    status: "W trakcie uruchamiania",
    tags: ["CAD", "Druk 3D", "ESP32-S3", "GRBL", "TypeScript", "three.js", "Kinematyka"],
    featured: true,
    viewer3d: true,
    highlights: [
      { value: "6", label: "osi obrotowych" },
      { value: "PTP · LIN · CIRC", label: "typy ruchu planera" },
      { value: "410 + 38", label: "testów jednostkowych i E2E" },
      { value: "ESP32-S3", label: "sterownik osi" },
    ],
    specs: [
      { label: "Liczba osi", value: "6 + chwytak" },
      { label: "Układ kinematyczny", value: "6R, nadgarstek sferyczny (A4–A6)" },
      { label: "Napęd", value: "silniki krokowe 1,8° z przekładniami" },
      { label: "Przekładnie", value: "cykloidalne 20 : 1 (A1, A2), cykloidalne 10 : 1 (A3, A4), planetarne 3,5 : 1 (A5, A6)" },
      { label: "Przełożenia A1–A6", value: "9,64 · 20 · 20 · 10 · 9,13 · 4,57 : 1" },
      { label: "Zakresy przegubów", value: "A1 ±180°, A2 −105…100°, A3 ±180°, A4 ±270°, A5 ±110°, A6 ±270° (limity programowe)" },
      { label: "Sterownik", value: "ESP32-S3, firmware zgodny z GRBL" },
      { label: "Bazowanie", value: "krańcówka na każdej osi" },
      { label: "Zasilanie", value: "24 V" },
      { label: "Chwytak", value: "dwie szczęki, napęd serwo (PWM), rozwarcie ok. 30 mm" },
      { label: "Wysokość osi A2", value: "270 mm" },
      { label: "A3 → środek nadgarstka", value: "207,5 mm" },
      { label: "Środek nadgarstka → TCP", value: "133,25 mm" },
    ],
    pillars: [
      {
        title: "Mechanika",
        text: "Konstrukcja własna, druk 3D, sześć osi z przekładniami redukcyjnymi i dwuszczękowy chwytak.",
      },
      {
        title: "Elektronika",
        text: "ESP32-S3 z firmware zgodnym z GRBL, silniki krokowe, krańcówki i serwo chwytaka.",
      },
      {
        title: "Oprogramowanie",
        text: "Panel w przeglądarce: kinematyka, planowanie ruchu, symulator i własny język programów.",
      },
    ],
    sections: [
      {
        title: "O projekcie",
        icon: "info",
        paragraphs: [
          "Sześcioosiowe ramię robotyczne zaprojektowane od zera: konstrukcja w CAD, korpus drukowany w 3D, własna elektronika i własny program sterujący, który działa w przeglądarce. Robot porusza przedmioty jak maszyny przemysłowe. Pobiera je, przenosi i odkłada.",
          "Animacja powyżej jest liczona tą samą kinematyką i na tym samym modelu CAD, których używa symulator w panelu sterowania.",
        ],
      },
      {
        title: "Konstrukcja mechaniczna",
        icon: "tool",
        paragraphs: [
          "Budowa jak w klasycznych robotach przemysłowych: obrotowa podstawa (A1), ramię (A2), przedramię (A3) i trzyosiowy nadgarstek (A4–A6).",
          "Osie nadgarstka przecinają się w jednym punkcie, dlatego kinematykę odwrotną można policzyć wzorami, bez iteracji.",
        ],
        bullets: [
          "Zasięg: oś A2 na wysokości 270 mm, przedramię 207,5 mm, od środka nadgarstka do końcówki 133,25 mm.",
          "Napęd: silniki krokowe z przekładniami na każdej osi: cykloidalne 20 : 1 w osiach A1 i A2, mniejsze cykloidalne 10 : 1 w A3 i A4 oraz planetarne 3,5 : 1 w A5 i A6.",
          "Chwytak: dwie szczęki napędzane serwem, rozwarcie ok. 30 mm.",
          "Wykonanie: człony i obudowy drukowane w 3D.",
        ],
        figures: [
            {
              src: `${ARM}/cad-podstawa.webp`,
              alt: "Podstawa ramienia (oś A1), widok z góry",
              caption: "Podstawa osi A1: korpus na płycie montażowej, widoczne śruby mocujące i łożyskowanie wału.",
              width: 1600,
              height: 900,
            },
            {
              src: `${ARM}/cad-karuzela.webp`,
              alt: "Karuzela osi A1 od środka",
              caption: "Człon obrotowy osi A1 od środka: przekładnia pasowa (pasek zębaty) prowadzi napęd do osi A2.",
              width: 1600,
              height: 900,
            },
            {
              src: `${ARM}/cad-ramie.webp`,
              alt: "Człon osi A3 z przekładnią cykloidalną osi A2",
              caption: "Wnętrze członu osi A3 wraz z przekładnią cykloidalną osi A2 na dole.",
              width: 1600,
              height: 900,
              wide: true,
              href: "/portfolio/przekladnia-cykloidalna",
              hrefLabel: "Zobacz projekt: Przekładnia cykloidalna",
            },
            {
              src: `${ARM}/cad-silnik-gora.webp`,
              alt: "Oś A4: silnik krokowy z przekładnią, widok z boku",
              caption: "Oś A4: silnik krokowy z przekładnią w obudowie, widok z boku na wiązkę, płytkę i mocowania.",
              width: 1600,
              height: 900,
            },
            {
              src: `${ARM}/cad-silnik-bok.webp`,
              alt: "Oś A6: silnik krokowy z przekładnią, widok z boku",
              caption: "Oś A6: silnik krokowy z przekładnią, widok z boku. Widoczne są śruby ściągające i obudowa przekładni.",
              width: 1600,
              height: 900,
            },
            {
              src: `${ARM}/cad-przekladnia.webp`,
              alt: "Przekładnia planetarna",
              caption: "Przekładnia planetarna 3,5 : 1 osi A5 i A6: koło słoneczne, trzy satelity i wieniec.",
              width: 1600,
              height: 900,
            },
            {
              src: `${ARM}/cad-chwytak.webp`,
              alt: "Chwytak",
              caption: "Chwytak z dwiema szczękami na prowadnicach.",
              width: 1600,
              height: 900,
            },
        ],
      },
      {
        title: "Elektronika i firmware",
        icon: "cpu",
        paragraphs: [
          "Sterownikiem jest mikrokontroler ESP32-S3. Każdą oś porusza silnik krokowy, a krańcówki pozwalają robotowi samodzielnie znaleźć położenie zerowe.",
          "Firmware jest zgodny z GRBL: osie robota są widziane jako X, Y, Z, A, B i C (1 mm = 1°), więc gotowe oprogramowanie steruje nim jak maszyną wieloosiową.",
        ],
        bullets: [
          "Na każdą oś: sygnały STEP i DIR, wspólny ENABLE i krańcówka; serwo chwytaka ma osobny kanał PWM.",
          "Zasilanie 24 V, okablowanie wiązkami ze złączami 12-pinowymi.",
          "Impulsy kroków generuje sprzętowo peryferium RMT mikrokontrolera.",
        ],
      },
      {
        title: "Jak robot się porusza",
        icon: "route",
        paragraphs: [
          "Wskazujesz, gdzie ma trafić końcówka, a program wylicza kąty wszystkich sześciu osi i planuje ruch tak, żeby był płynny.",
          "Kinematyka odwrotna daje do ośmiu rozwiązań (przód/tył, łokieć góra/dół, nadgarstek dodatni/ujemny). Program odrzuca te poza limitami przegubów i wybiera najbliższe bieżącej pozycji, dzięki czemu ramię nie przeskakuje między konfiguracjami.",
        ],
        bullets: [
          "Ruchy PTP (po najkrótszej drodze przegubów), LIN (po prostej), CIRC (po łuku) i CONE (obrót narzędzia po stożku).",
          "Profil prędkości trapezowy z wygładzeniem do krzywej S, zsynchronizowany dla wszystkich osi.",
          "Zaokrąglanie narożników, żeby robot nie zatrzymywał się w punktach pośrednich.",
          "Automatyczne zwalnianie przy limitach prędkości przegubów i ostrzeżenie o możliwej osobliwości.",
        ],
      },
      {
        title: "Panel sterowania",
        icon: "monitor",
        paragraphs: [
          "Aplikacja w przeglądarce, odpowiednik panelu operatorskiego robota przemysłowego. Łączy się z robotem przez USB i ma wbudowany symulator, więc każdy program można sprawdzić bez sprzętu.",
          "Napisana w TypeScript (Vite, three.js).",
        ],
        bullets: [
          "Własny język programów: punkty, pętle, warunki, podprogramy; edytor tekstowy zsynchronizowany z listą kroków i eksport do G-code.",
          "Wizualizacja 3D, otoczenie z przeszkodami i symulacja chwytania przedmiotów.",
          "Kontrola kolizji przed każdym ruchem.",
          "Kalibracja narzędzia, wykresy położeń i prędkości przegubów, diagnostyka ustawień GRBL.",
        ],
        figures: [
            {
              src: `${ARM}/panel-overview.png`,
              alt: "Widok główny panelu sterowania",
              caption: "Widok główny panelu: scena 3D z otoczeniem robota i programem „Wieża z trzech kostek”.",
              width: 1440,
              height: 900,
              wide: true,
            },
            {
              src: `${ARM}/panel-program.png`,
              alt: "Panel programu robota",
              caption: "Programator: punkty z flagami konfiguracji i lista kroków.",
              width: 600,
              height: 836,
            },
            {
              src: `${ARM}/panel-plot.png`,
              alt: "Wykres przebiegu programu",
              caption: "Wykres zaplanowanego programu: położenia i prędkości przegubów w czasie.",
              width: 860,
              height: 792,
            },
        ],
      },
      {
        title: "Bezpieczeństwo",
        icon: "shield",
        paragraphs: [
          "Pierwsze próby na prawdziwym robocie są obwarowane kilkoma zabezpieczeniami.",
        ],
        bullets: [
          "STOP (także klawiszem Esc), suwak prędkości 10–100 % działający w trakcie ruchu i tryb T1 z limitem 250 mm/s.",
          "Pytanie o potwierdzenie przed startem programu na niebazowanym robocie.",
          "Tryb krokowy i wznawianie programu od przerwanego kroku po alarmie.",
          "Program jest sprawdzany przed pierwszym ruchem. Przy błędzie robot nie rusza.",
        ],
      },
      {
        title: "Jakość oprogramowania",
        icon: "check",
        bullets: [
          "410 testów jednostkowych (Vitest) i 38 testów przeglądarkowych (Playwright).",
          "Ciągła integracja w GitHub Actions: typy, testy i build przy każdej zmianie.",
          "Interfejs po polsku i angielsku, układ dostosowany do tabletu i telefonu.",
        ],
      },
      {
        title: "Stan prac",
        icon: "flag",
        paragraphs: [
          "Panel sterowania jest gotowy i przetestowany na symulatorze. Robot jest w fazie uruchamiania: trwają pierwsze testy osi na rzeczywistym sprzęcie.",
        ],
      },
    ],
  },
  {
    slug: "cnc",
    title: "Frezarka CNC",
    summary: "Własnoręcznie zbudowana frezarka portalowa z elektroniką sterującą.",
    cover: {
      src: "/projekty/cnc/cover.webp",
      alt: "Render frezarki CNC: portal na prowadnicach, trzy silniki krokowe i wrzeciono",
      width: 1131,
      height: 976,
      bg: "#b2b2b2",
    },
    tags: ["CNC", "Mechanika", "Elektronika"],
    featured: true,
    sections: [
      {
        title: "O projekcie",
        icon: "info",
        paragraphs: [
          "Frezarka CNC to maszyna, która według programu przesuwa narzędzie w trzech osiach i wycina kształty w materiale. Ta jest własnej konstrukcji: zbudowałem ją od podstaw razem z elektroniką sterującą.",
          "Konstrukcja portalowa: ruchomy portal z wrzecionem jedzie po prowadnicach wzdłuż stołu.",
        ],
        bullets: [
          "Trzy osie (X, Y, Z), każda napędzana silnikiem krokowym.",
          "Stalowe, szlifowane prowadnice okrągłe i ruchomy portal z wrzecionem.",
          "Płyta bazowa z siatką otworów i zaznaczonym polem roboczym.",
        ],
      },
    ],
  },
  {
    slug: "przekladnia-cykloidalna",
    title: "Przekładnia cykloidalna",
    summary:
      "Przekładnia cykloidalna 20 : 1 do ramienia robotycznego. Jest wydrukowana w 3D, ma stalowe pręty i mosiężne tulejki.",
    cover: {
      src: `${GEAR}/cover.webp`,
      alt: "Przekładnia cykloidalna, widok z góry pod kątem",
      width: 1800,
      height: 1013,
      wide: true,
    },
    tags: ["Mechanika", "CAD", "Druk 3D", "Robotyka"],
    highlights: [
      { value: "20 : 1", label: "przełożenie" },
      { value: "Druk 3D", label: "technologia wykonania" },
    ],
    specs: [
      { label: "Typ", value: "przekładnia cykloidalna" },
      { label: "Przełożenie", value: "20 : 1" },
      { label: "Wykonanie", value: "elementy drukowane w 3D" },
      { label: "Elementy metalowe", value: "stalowe pręty, mosiężne tulejki" },
      { label: "Zastosowanie", value: "osie A1 i A2 ramienia robotycznego 6-DOF" },
    ],
    sections: [
      {
        title: "O projekcie",
        icon: "info",
        paragraphs: [
          "Przekładnia cykloidalna to kompaktowy reduktor o dużym przełożeniu: tu 20 : 1, czyli 20 obrotów silnika daje jeden obrót wyjścia. Zaprojektowałem ją od zera do ramienia robotycznego 6-DOF, gdzie napędza osie A1 i A2. W osiach A3 i A4 pracują mniejsze przekładnie cykloidalne 10 : 1.",
          "Tarcze cykloidalne toczą się po pierścieniu sworzni, co w jednym stopniu daje duże przełożenie przy małych gabarytach.",
        ],
        bullets: [
          "Materiały: obudowa i tarcze drukowane w 3D, sworznie ze stalowych prętów, tulejki mosiężne.",
          "Zastosowanie: osie A1 i A2 ramienia robotycznego 6-DOF.",
        ],
        figures: [
          {
            src: `${GEAR}/widok-gora.webp`,
            alt: "Przekładnia cykloidalna, widok z góry",
            caption: "Widok z góry: obudowa z otworami montażowymi i tarcza wyjściowa.",
            width: 1800,
            height: 760,
            wide: true,
          },
          {
            src: `${GEAR}/widok-bok.webp`,
            alt: "Przekładnia cykloidalna, widok z boku",
            caption: "Obudowa z boku, pod kątem.",
            width: 1800,
            height: 760,
            wide: true,
          },
        ],
      },
      {
        title: "Budowa",
        icon: "tool",
        paragraphs: [
          "Wewnątrz: pierścień stalowych prętów i tarcze cykloidalne, które toczą się po nim i redukują obroty. Przekrój poniżej pokazuje układ części w obudowie.",
        ],
        figures: [
          {
            src: `${GEAR}/wnetrze.webp`,
            alt: "Wnętrze przekładni cykloidalnej",
            caption: "Wnętrze przekładni: pierścień prętów i tarcze cykloidalne.",
            width: 1800,
            height: 1013,
            wide: true,
          },
          {
            src: `${GEAR}/przekroj-1.webp`,
            alt: "Przekrój przekładni cykloidalnej",
            caption: "Przekrój przekładni; kolory oznaczają poszczególne części.",
            width: 937,
            height: 401,
          },
        ],
      },
    ],
    links: [{ label: "Użyta w projekcie: Ramię robotyczne 6-DOF", href: "/portfolio/ramie-robotyczne" }],
  },
  {
    slug: "keychain3d",
    title: "Keychain3D",
    summary:
      "Aplikacja webowa, w której opisujesz brelok słowami, a agent AI projektuje model 3D gotowy do druku. Podgląd w przeglądarce, poprawki rozmową, eksport STL.",
    cover: {
      src: `${KEY}/cover.webp`,
      alt: "Strona główna Keychain3D z animacją druku breloka warstwa po warstwie",
      width: 2600,
      height: 1463,
      wide: true,
    },
    tags: ["React", "Three.js", "FastAPI", "Python", "OpenSCAD", "Claude API", "Druk 3D"],
    featured: true,
    status: "Działa online",
    highlights: [
      { value: "STL", label: "gotowy do druku FDM" },
    ],
    specs: [
      { label: "Typ", value: "aplikacja webowa (full-stack)" },
      { label: "Frontend", value: "React, Vite, Tailwind, Three.js" },
      { label: "Backend", value: "FastAPI (Python)" },
      { label: "AI", value: "czat z modelem przez Anthropic API" },
      { label: "Modele", value: "kod OpenSCAD, eksport STL" },
      { label: "Konta", value: "logowanie, archiwum, limit tokenów" },
    ],
    pillars: [
      { title: "Projekt z opisu", text: "Wpisujesz, jaki ma być brelok. Agent AI pisze model jako kod OpenSCAD." },
      { title: "Podgląd na żywo", text: "Przeglądarka zamienia kod w bryłę 3D w około sekundę, z podziałką w milimetrach." },
      { title: "Gotowe do druku", text: "Modele uwzględniają ograniczenia druku FDM. Pobierasz plik STL jednym kliknięciem." },
    ],
    sections: [
      {
        title: "O projekcie",
        icon: "info",
        paragraphs: [
          "Keychain3D zamienia opis w model 3D breloka, który można wydrukować. Nie trzeba znać programu CAD: piszesz na przykład „okrągła zawieszka z napisem Natalia” i po chwili widzisz bryłę w przeglądarce.",
          "Pod spodem agent AI generuje kod OpenSCAD, czyli parametryczny opis bryły, a przeglądarka renderuje go w Three.js. Dzięki temu poprawki to zwykła rozmowa („pogrub napis”, „dodaj otwór na kółko”), a każda wersja zostaje zapisana.",
        ],
        figures: [
          {
            src: `${KEY}/generator.webp`,
            alt: "Generator Keychain3D: rozmowa z agentem AI po lewej, model 3D kota z napisem meow i wymiarami w milimetrach po prawej",
            caption: "Generator. Po lewej rozmowa z agentem AI: opis breloka („Kotek z wyszczególnionymi szczegółami i napisem meow”) i poprawka („Dodaj ogon”). Po prawej model 3D z liniałami w milimetrach (tu 43,2 × 64,0 × 3,2 mm) oraz przyciski „Pobierz STL” i „Wyślij do druku”.",
            width: 2000,
            height: 1054,
            wide: true,
          },
        ],
      },
      {
        title: "Jak to działa",
        icon: "route",
        bullets: [
          "Opisujesz brelok: kształt, rozmiar, napis.",
          "Agent AI projektuje model jako kod OpenSCAD, a przeglądarka zamienia go w model 3D w około sekundę.",
          "Poprawiasz model rozmową, aż będzie dobry, i pobierasz plik STL.",
        ],
      },
      {
        title: "Podgląd i narzędzia",
        icon: "monitor",
        paragraphs: [
          "Podgląd 3D to własna scena w Three.js: obracanie, przybliżanie, linijki w milimetrach na osiach X, Y i Z oraz siatka pomocnicza. Można przełączać linijki, krawędzie i kolory wysokości, które pokazują warstwy modelu.",
        ],
        bullets: [
          "Wymiary modelu widoczne na bieżąco (X, Y, Z w mm).",
          "Projekty dopasowane do ograniczeń druku FDM.",
          "Pobranie pliku STL jednym kliknięciem.",
          "Przykładowe opisy na start.",
        ],
      },
      {
        title: "Archiwum i konta",
        icon: "check",
        paragraphs: [
          "Zalogowany użytkownik ma archiwum projektów z miniaturami. Każdy brelok zachowuje historię rozmowy i kolejne wersje modelu, do których można wrócić, pobrać STL albo kontynuować edycję.",
          "Korzystanie z agenta AI jest ograniczone limitem tokenów przypisanym do konta.",
        ],
        figures: [
          {
            src: `${KEY}/wersja-1.webp`,
            alt: "Archiwum Keychain3D: wersja 1 breloka, kotek z napisem meow bez ogona",
            caption: "Archiwum, wersja 1: pierwszy model z opisu. Starszą wersję oznacza komunikat nad podglądem, a po prawej widać historię rozmowy z datami.",
            width: 1284,
            height: 1000,
          },
          {
            src: `${KEY}/wersja-2.webp`,
            alt: "Archiwum Keychain3D: wersja 2 breloka, kotek z napisem meow i dodanym ogonem",
            caption: "Archiwum, wersja 2 (aktualna): model po poleceniu „Dodaj ogon”. Między wersjami przełączasz się przyciskami nad podglądem, a „Edytuj” wraca do rozmowy.",
            width: 1189,
            height: 956,
          },
        ],
      },
      {
        title: "Technologia",
        icon: "cpu",
        paragraphs: [
          "Frontend: React, Vite, Tailwind i Three.js. Backend: FastAPI w Pythonie, który obsługuje konta, archiwum, wysyłanie maili i czat z modelem przez Anthropic API. Zachowanie agenta określa osobny prompt systemowy.",
        ],
      },
    ],
    links: [{ label: "Otwórz aplikację", href: "https://brelok3d.vercel.app/", external: true }],
  },
  {
    slug: "modul-analizy-gleby",
    title: "Moduł analizy gleby",
    summary:
      "Moduł użyty w jednej z misji łazika Legendary Rover podczas zawodów Tottori Rover Challenge 2026 w Japonii.",
    tags: ["Legendary Rover", "Pomiary", "Zawody"],
    pending: true,
    sections: [
      {
        title: "O projekcie",
        paragraphs: [
          "Moduł opracowany na potrzeby łazika Legendary Rover. Został wykorzystany w jednej z misji podczas zawodów Tottori Rover Challenge 2026 w Japonii. Jego zadaniem było zbadanie gęstości próbki pobranego materiału.",
          "Drużyna zajęła 4. miejsce. To najwyższy wynik spośród wszystkich drużyn spoza Japonii.",
        ],
      },
    ],
    links: [
      { label: "Strona Legendary Rover", href: "https://legendary.prz.edu.pl/", external: true },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
