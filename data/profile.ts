export const contact = {
  name: "Kacper Zboch",
  email: "kacper.zboch1@gmail.com",
  linkedin: "https://www.linkedin.com/in/kacperzboch/",
};

export type TimelineItem = {
  role: string;
  org: string;
  period: string;
  duration?: string;
  description: string;
};

export const experience: TimelineItem[] = [
  {
    role: "Monter Automatyki",
    org: "Dec Poland Tekpro",
    period: "Lipiec 2025 – Wrzesień 2025",
    duration: "3 miesiące",
    description:
      "Kontynuacja pracy przy prefabrykacji szaf sterowniczych, obejmująca montaż komponentów, prowadzenie okablowania oraz przygotowanie paneli do dalszych etapów produkcji. Pracowałem przy bardziej złożonych układach automatyki, co pozwoliło mi rozwinąć umiejętności w zakresie organizacji instalacji i pracy z dokumentacją techniczną. Wspierałem zespół podczas testów wewnętrznych oraz bieżącej kontroli jakości wykonania.",
  },
  {
    role: "Monter Automatyki",
    org: "Dec Poland Tekpro",
    period: "Maj 2024 – Wrzesień 2024",
    duration: "5 miesięcy",
    description:
      "Prefabrykacja paneli oraz szaf sterowniczych: obróbka mechaniczna, montaż, diagnostyka i testy funkcjonalne. Prace instalacyjne: montaż instalacji pneumatycznych i elektrycznych, prowadzenie przewodów, oznaczanie elementów zgodnie z P&ID.",
  },
  {
    role: "Praktykant",
    org: "Dec Poland Tekpro",
    period: "Czerwiec 2023 – Sierpień 2023",
    duration: "3 miesiące",
    description:
      "Prefabrykacja paneli i szaf sterowniczych: obróbka mechaniczna, montaż, diagnostyka oraz testy funkcjonalne. Montaż instalacji elektrycznych i pneumatycznych, prowadzenie przewodów.",
  },
  {
    role: "Praktykant",
    org: "Dec Poland Tekpro",
    period: "Marzec 2023",
    duration: "1 miesiąc",
    description:
      "Prefabrykacja paneli i szaf sterowniczych, montaż komponentów, diagnostyka oraz testy funkcjonalne.",
  },
  {
    role: "Praktykant",
    org: "ENERVIGO",
    period: "Listopad 2021",
    duration: "1 miesiąc",
    description: "Montaż elektryki w szafach sterowniczych oraz prace magazynowe.",
  },
];

export const education: TimelineItem[] = [
  {
    role: "Automatyka i Robotyka",
    org: "Politechnika Rzeszowska (Rzeszow University of Technology)",
    period: "Październik 2024 – obecnie",
    description:
      "Studia inżynierskie na kierunku Automatyka i Robotyka, obejmujące zagadnienia z zakresu robotyki, mechatroniki, systemów sterowania oraz projektowania układów automatyki.",
  },
  {
    role: "Technik Mechatronik",
    org: "Zespół Szkół im. prof. Janusza Groszkowskiego",
    period: "Wrzesień 2019 – Maj 2024",
    description:
      "Nauka w technikum mechatronicznym, obejmująca podstawy automatyki, elektroniki, pneumatyki, mechaniki oraz projektowania systemów mechatronicznych.",
  },
];

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Automatyka i elektryka",
    items: [
      "Prefabrykacja szaf sterowniczych",
      "Montaż instalacji elektrycznych",
      "Diagnostyka i testy funkcjonalne",
      "Oznaczanie komponentów zgodnie z P&ID",
      "Praca z dokumentacją techniczną",
    ],
  },
  {
    title: "Technika i narzędzia",
    items: [
      "Obróbka mechaniczna paneli",
      "Konfiguracja okablowania",
      "Prace montażowe i instalacyjne",
      "Testy FAT",
      "Praca z narzędziami warsztatowymi",
    ],
  },
  {
    title: "Oprogramowanie",
    items: [
      "CAD 3D (Fusion 360 / SolidWorks)",
      "Podstawy PLC",
      "Podstawy systemów wizyjnych",
      "Projektowanie modeli 3D",
    ],
  },
  {
    title: "Kompetencje miękkie",
    items: [
      "Dokładność i precyzja",
      "Samodzielność w pracy",
      "Umiejętność pracy zespołowej",
      "Rozwiązywanie problemów technicznych",
      "Organizacja pracy",
    ],
  },
];
