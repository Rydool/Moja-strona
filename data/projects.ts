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
  /** Na szerokich ekranach zajmuje całą szerokość siatki. */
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

export const projects: Project[] = [
  {
    slug: "ramie-robotyczne",
    title: "Ramię robotyczne 6-DOF",
    summary:
      "Sześcioosiowy manipulator własnej konstrukcji, wykonany w technologii druku 3D, z autorskim panelem sterowania działającym w przeglądarce.",
    cover: {
      src: `${ARM}/cover.webp`,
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
          "Ramię zaprojektowałem od podstaw w CAD i wykonałem w technologii druku 3D. Każda z sześciu osi jest napędzana silnikiem krokowym przez przekładnię redukcyjną, a całością steruje mikrokontroler ESP32-S3 z firmware zgodnym z GRBL. Wymiary modelu kinematycznego pochodzą bezpośrednio ze złożenia CAD.",
          "Do obsługi robota napisałem własną aplikację webową — odpowiednik panelu operatorskiego robota przemysłowego. Łączy się z robotem przez USB (Web Serial), ma przygotowany transport Wi-Fi (WebSocket) i wbudowany symulator, dzięki któremu każdy program można sprawdzić bez fizycznego robota.",
          "Cały projekt obejmuje więc trzy warstwy: konstrukcję mechaniczną, elektronikę z firmware oraz oprogramowanie — kinematykę, planowanie ruchu i interfejs operatora.",
        ],
      },
      {
        title: "Konstrukcja mechaniczna",
        icon: "tool",
        paragraphs: [
          "Robot ma budowę zbliżoną do klasycznych robotów przemysłowych typu KUKA: obrotową karuzelę (A1), ramię (A2), przedramię (A3) i sferyczny nadgarstek (A4–A6). Oś A4 biegnie wzdłuż przedramienia, A5 jest równoległa do osi A2 i A3, a A6 pokrywa się z osią narzędzia. Dzięki przecięciu osi nadgarstka w jednym punkcie kinematykę odwrotną można rozwiązać analitycznie.",
        ],
        bullets: [
          "Oś A2 leży 270 mm nad podłożem, przedramię (A3 → środek nadgarstka) ma 207,5 mm, a środek nadgarstka dzieli od końcówki roboczej (TCP) 133,25 mm.",
          "Człony i obudowy są drukowane w 3D według modelu CAD, z przekładniami redukcyjnymi dobranymi osobno dla każdej osi (od ok. 4,6 : 1 na A6 do 20 : 1 na A2 i A3).",
          "Chwytak ma dwie szczęki poruszające się ruchem przesuwnym, napędzane serwem sterowanym sygnałem PWM; pełne rozwarcie to ok. 30 mm (po ok. 15 mm skoku na szczękę).",
          "Złożenie CAD zostało skonwertowane do siatek STL, z których aplikacja buduje wizualizację 3D, a ich zredukowana wersja (kilkaset trójkątów na część, łącznie ok. 0,7 MB) napędza podgląd 3D na tej stronie.",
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
              caption: "Oś A6: silnik krokowy z przekładnią, widok z boku — śruby ściągające i obudowa przekładni.",
              width: 1600,
              height: 900,
            },
            {
              src: `${ARM}/cad-przekladnia.webp`,
              alt: "Przekładnia planetarna",
              caption: "Przekładnia planetarna: koło słoneczne, trzy satelity i wieniec.",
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
          "Sterownikiem jest płytka z ESP32-S3. Sześć osi robota jest mapowanych na osie maszyny X, Y, Z, A, B i C, przy czym 1 mm odpowiada 1° obrotu przegubu — dzięki temu standardowy firmware zgodny z GRBL steruje robotem tak jak zwykłą maszyną wieloosiową. Impulsy kroków generuje sprzętowo peryferium RMT mikrokontrolera.",
        ],
        bullets: [
          "Dla każdej osi: sygnały STEP i DIR do sterownika silnika, wspólny sygnał ENABLE oraz krańcówka do bazowania.",
          "Osobny kanał PWM obsługuje serwo chwytaka.",
          "Okablowanie jest poprowadzone wiązkami ze złączami 12-pinowymi; zasilanie robota to 24 V.",
          "Kroki na stopień wyliczyłem z przełożeń przekładni i parametrów silników; zestawienie pinów i przewodów prowadzę w arkuszu danych projektu.",
        ],
      },
      {
        title: "Kinematyka i planowanie ruchu",
        icon: "route",
        paragraphs: [
          "Aplikacja liczy kinematykę prostą i odwrotną. Dla zadanej pozycji i orientacji końcówki znajduje do ośmiu rozwiązań (konfiguracje ramienia: przód/tył, łokieć góra/dół, nadgarstek dodatni/ujemny), odrzuca te, które łamią limity przegubów, i wybiera najbliższe bieżącej pozycji — dzięki temu ramię nie „przeskakuje” między konfiguracjami.",
        ],
        bullets: [
          "Ruchy PTP (w przestrzeni przegubów), LIN (po prostej) i CIRC (po łuku przez trzy punkty), a także CONE — obrót narzędzia po stożku wokół nieruchomego TCP.",
          "Profil prędkości trapezowy z wygładzeniem do krzywej S, zsynchronizowany czasowo dla wszystkich osi.",
          "Zaokrąglanie narożników (blend) między kolejnymi odcinkami, żeby robot nie zatrzymywał się w punktach pośrednich.",
          "Automatyczne zwalnianie, gdy któryś przegub zbliża się do swojego limitu prędkości, oraz ostrzeżenia o zmianie konfiguracji w trakcie ruchu po torze (możliwa osobliwość).",
          "Orientacja narzędzia w konwencji KUKA (A, B, C), definiowane narzędzia (TCP) i własne układy współrzędnych wyznaczane z trzech punktów.",
        ],
      },
      {
        title: "Panel sterowania — aplikacja webowa",
        icon: "monitor",
        paragraphs: [
          "Aplikacja napisana w TypeScript (Vite, three.js) obejmuje cały łańcuch: od kinematyki, przez planowanie trajektorii, po generowanie i strumieniowanie G-code do sterownika.",
        ],
        bullets: [
          "Wizualizacja 3D z modelami CAD robota, podglądem pola roboczego i kamerą zamontowaną na narzędziu.",
          "Własny język programowania robota — punkty, pętle, warunki, zmienne i podprogramy; edytor tekstowy zsynchronizowany z listą kroków, kreator palety, wersje programu z podglądem różnic i eksport do G-code.",
          "Workplace: otoczenie z przeszkodami i przedmiotami, symulacja chwytania i grawitacji, import modeli STL i STEP.",
          "Kontrola kolizji: człony robota modelowane jako kapsuły, sprawdzanie kolizji własnych, z podłogą i z obiektami otoczenia przed każdym ruchem.",
          "Kalibracja narzędzia metodą stożka, kreator kierunków i zer osi, wykresy położeń i prędkości przegubów zaplanowanego programu.",
          "Diagnostyka ustawień GRBL z kopią zapasową i przywracaniem oraz wskaźnik jakości łącza.",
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
          "Panel ma kilka warstw zabezpieczeń na czas pierwszych prób na rzeczywistym robocie.",
        ],
        bullets: [
          "STOP (także klawiszem Esc), suwak override prędkości 10–100 % działający w trakcie ruchu i tryb T1, który ogranicza prędkości do 250 mm/s w przestrzeni oraz 45°/s w przegubach.",
          "Znacznik braku bazowania i pytanie o potwierdzenie przed startem programu na niebazowanym robocie.",
          "Tryb krokowy, punkty przerwania i wznawianie programu od przerwanego kroku po alarmie lub utracie połączenia.",
          "Spowolnienie ruchu ręcznego w pobliżu limitów przegubów i podświetlanie członów będących w kolizji.",
          "Cały program jest planowany i sprawdzany przed pierwszym ruchem — przy błędzie robot nie rusza.",
        ],
      },
      {
        title: "Jakość oprogramowania",
        icon: "check",
        bullets: [
          "410 testów jednostkowych (Vitest) i 38 testów przeglądarkowych (Playwright).",
          "Ciągła integracja w GitHub Actions — typy, testy i build przy każdej zmianie.",
          "Interfejs w dwóch językach (PL / EN) i układ dostosowany do tabletu i telefonu.",
        ],
      },
      {
        title: "Stan prac",
        icon: "flag",
        paragraphs: [
          "Panel sterowania jest gotowy i przetestowany na symulatorze. Robot jest w fazie uruchamiania — trwają pierwsze testy poszczególnych osi na rzeczywistym sprzęcie.",
        ],
      },
    ],
  },
  {
    slug: "cnc",
    title: "Frezarka CNC",
    summary: "Własnoręcznie zbudowana frezarka wraz z elektroniką sterującą.",
    tags: ["CNC", "Mechanika", "Elektronika"],
    featured: true,
    pending: true,
  },
  {
    slug: "przekladnia-cykloidalna",
    title: "Przekładnia cykloidalna",
    summary: "Przekładnia zastosowana w robocie – projekt i konstrukcja własna.",
    tags: ["Mechanika", "Robotyka"],
    pending: true,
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
          "Drużyna zajęła 4. miejsce — najwyższe spośród wszystkich drużyn spoza Japonii.",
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
