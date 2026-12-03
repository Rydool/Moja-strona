export type ProjectSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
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
  sections?: ProjectSection[];
  gallery?: GalleryImage[];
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
      src: `${ARM}/render.webp`,
      alt: "Render ramienia robotycznego 6-DOF z chwytakiem",
      width: 1400,
      height: 1400,
    },
    status: "W trakcie uruchamiania",
    tags: ["CAD", "Druk 3D", "ESP32-S3", "GRBL", "TypeScript", "three.js", "Kinematyka"],
    featured: true,
    highlights: [
      { value: "6", label: "osi obrotowych" },
      { value: "PTP · LIN · CIRC", label: "typy ruchu planera" },
      { value: "410 + 38", label: "testów jednostkowych i E2E" },
      { value: "ESP32-S3", label: "sterownik osi" },
    ],
    specs: [
      { label: "Liczba osi", value: "6 + chwytak" },
      { label: "Nadgarstek", value: "sferyczny (A4–A6)" },
      { label: "Napęd", value: "silniki krokowe z przekładniami" },
      { label: "Przełożenia", value: "od ok. 4,6 : 1 (A6) do 20 : 1 (A2, A3)" },
      { label: "Sterownik", value: "ESP32-S3, firmware zgodny z GRBL" },
      { label: "Bazowanie", value: "krańcówka na każdej osi" },
      { label: "Zasilanie", value: "24 V" },
      { label: "Chwytak", value: "szczękowy, napęd serwo, rozwarcie ok. 30 mm" },
      { label: "A3 → środek nadgarstka", value: "207,5 mm" },
      { label: "Środek nadgarstka → TCP", value: "133,25 mm" },
    ],
    sections: [
      {
        title: "O projekcie",
        paragraphs: [
          "Ramię zaprojektowałem od podstaw w CAD i wykonałem w technologii druku 3D. Każda z sześciu osi jest napędzana silnikiem krokowym przez przekładnię redukcyjną, a całością steruje mikrokontroler ESP32-S3 z firmware zgodnym z GRBL. Wymiary modelu kinematycznego pochodzą bezpośrednio ze złożenia CAD.",
          "Do obsługi robota napisałem własną aplikację webową — odpowiednik panelu operatorskiego robota przemysłowego. Łączy się z robotem przez USB (Web Serial), ma przygotowany transport Wi-Fi (WebSocket) i wbudowany symulator, dzięki któremu każdy program można sprawdzić bez fizycznego robota.",
        ],
      },
      {
        title: "Mechanika i elektronika",
        bullets: [
          "Konstrukcja 6-osiowa z nadgarstkiem sferycznym i chwytakiem szczękowym napędzanym serwem.",
          "Silniki krokowe z przekładniami redukcyjnymi — przełożenia dobrane osobno dla każdej osi (od ok. 4,6 : 1 do 20 : 1).",
          "Sterownik ESP32-S3: sygnały STEP/DIR dla sześciu osi, wspólny sygnał ENABLE, krańcówki do bazowania, PWM chwytaka.",
          "Okablowanie prowadzone wiązkami ze złączami 12-pinowymi, zasilanie 24 V; pełna dokumentacja pinów i przewodów w arkuszu danych projektu.",
        ],
      },
      {
        title: "Panel sterowania — aplikacja webowa",
        paragraphs: [
          "Aplikacja napisana w TypeScript (Vite, three.js) obejmuje cały łańcuch: od kinematyki, przez planowanie trajektorii, po generowanie i strumieniowanie G-code do sterownika.",
        ],
        bullets: [
          "Kinematyka prosta i odwrotna — analityczne IK z 8 konfiguracjami, filtrem limitów i wyborem rozwiązania najbliższego bieżącej pozycji.",
          "Wizualizacja 3D z modelami CAD robota, podglądem pola roboczego i kamerą narzędzia.",
          "Planer ruchu PTP / LIN / CIRC z profilem prędkości S-curve, zaokrąglaniem narożników (blend) i automatycznym ograniczaniem prędkości przegubów.",
          "Kontrola kolizji: człony robota modelowane jako kapsuły, sprawdzanie kolizji własnych, z podłogą i z obiektami otoczenia przed każdym ruchem.",
          "Własny język programowania robota — punkty, pętle, warunki, zmienne i podprogramy; edytor tekstowy zsynchronizowany z listą kroków, eksport do G-code.",
          "Workplace: otoczenie z przeszkodami i przedmiotami, symulacja chwytania i grawitacji, import modeli STL i STEP.",
          "Kalibracja narzędzia (TCP) metodą stożka, układy współrzędnych definiowane z 3 punktów, kreator kierunków i zer osi.",
          "Funkcje bezpieczeństwa: STOP, tryb T1, override prędkości, tryb krokowy, punkty przerwania, diagnostyka ustawień GRBL.",
        ],
      },
      {
        title: "Jakość oprogramowania",
        bullets: [
          "410 testów jednostkowych (Vitest) i 38 testów przeglądarkowych (Playwright).",
          "Ciągła integracja w GitHub Actions — typy, testy i build przy każdej zmianie.",
          "Interfejs w dwóch językach (PL / EN) i układ dostosowany do tabletu i telefonu.",
        ],
      },
      {
        title: "Stan prac",
        paragraphs: [
          "Panel sterowania jest gotowy i przetestowany na symulatorze. Robot jest w fazie uruchamiania — trwają pierwsze testy poszczególnych osi na rzeczywistym sprzęcie.",
        ],
      },
    ],
    gallery: [
      {
        src: `${ARM}/panel-overview.png`,
        alt: "Widok główny panelu sterowania",
        caption: "Widok główny panelu: scena 3D z otoczeniem robota i programem „Wieża z trzech kostek”.",
        width: 1440,
        height: 900,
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
      {
        src: `${ARM}/panel-tcp-target.png`,
        alt: "Cel TCP w scenie 3D",
        caption: "Cel TCP: przeciągany uchwyt w scenie i rozwiązanie kinematyki odwrotnej.",
        width: 816,
        height: 568,
      },
      {
        src: `${ARM}/panel-picker.png`,
        alt: "Paleta wyboru kroku programu",
        caption: "Paleta wyboru kroku z wyszukiwarką i opisami.",
        width: 600,
        height: 836,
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
      { label: "Relacja z zawodów", href: "/aktualnosci#1" },
      { label: "Strona Legendary Rover", href: "https://legendary.prz.edu.pl/", external: true },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
