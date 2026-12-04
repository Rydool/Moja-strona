/** Dwie wersje językowe: polska pod „/”, angielska pod „/en”. Adresy polskie zostają bez zmian. */
export type Locale = "pl" | "en";

/** Pary ścieżek PL ↔ EN (od najdłuższych prefiksów). */
const ROUTES: [pl: string, en: string][] = [
  ["/certyfikaty", "/en/certificates"],
  ["/aktualnosci", "/en/news"],
  ["/portfolio", "/en/portfolio"],
];

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") || pathname.startsWith("/en#") ? "en" : "pl";
}

/** Zamienia polską ścieżkę (np. „/portfolio/cnc”, „/#projects”) na ścieżkę w danym języku. */
export function localePath(path: string, lang: Locale): string {
  if (lang === "pl" || !path.startsWith("/")) return path;
  for (const [pl, en] of ROUTES) {
    if (path === pl || path.startsWith(`${pl}/`) || path.startsWith(`${pl}#`)) return en + path.slice(pl.length);
  }
  if (path === "/") return "/en";
  if (path.startsWith("/#")) return `/en${path.slice(1)}`;
  return path; // pliki (PDF, obrazy) i inne adresy bez zmian
}

/** Ta sama strona w drugim języku — dla przełącznika. */
export function switchPath(pathname: string): string {
  if (localeFromPath(pathname) === "pl") return localePath(pathname, "en");
  for (const [pl, en] of ROUTES) {
    if (pathname === en || pathname.startsWith(`${en}/`)) return pl + pathname.slice(en.length);
  }
  return "/";
}

export const ogLocale: Record<Locale, string> = { pl: "pl_PL", en: "en_US" };

export const dict = {
  pl: {
    nav: {
      about: "O mnie",
      experience: "Doświadczenie",
      skills: "Umiejętności",
      projects: "Projekty",
      certificates: "Certyfikaty",
      news: "Aktualności",
      contact: "Kontakt",
      openMenu: "Otwórz menu",
      closeMenu: "Zamknij menu",
      switchTo: "EN",
      switchLabel: "English version",
      toTop: "Przewiń do góry",
    },
    footer: {
      eyebrow: "Kontakt",
      title: "Porozmawiajmy o praktykach, pracy lub projekcie.",
      lead: "Napisz do mnie mailowo lub przez LinkedIn. Chętnie opowiem więcej o moich projektach i doświadczeniu.",
      cv: "Pobierz CV (PDF)",
      portfolio: "Portfolio",
      certificates: "Certyfikaty",
      news: "Aktualności",
    },
    home: {
      badge: "Automatyka i Robotyka · Politechnika Rzeszowska",
      heroLead:
        "Projektuję i buduję urządzenia mechatroniczne. Zajmuję się wszystkim od modelu CAD, przez dobór komponentów i elektronikę, aż po oprogramowanie i działający prototyp.",
      seeProjects: "Zobacz projekty",
      contact: "Kontakt",
      cv: "Pobierz CV",
      facts: [
        { label: "Doświadczenie", value: "Prefabrykacja szaf sterowniczych. Dec Poland Tekpro" },
        { label: "Zawody", value: "4. miejsce. Tottori Rover Challenge 2026, Legendary Rover" },
        { label: "Kwalifikacje", value: "ELM.03 · ELM.06" },
      ],
      aboutEyebrow: "O mnie",
      aboutTitle: "Mechanika, elektronika i kod w jednym",
      about: [
        "Jestem studentem **3. roku (5. semestru)** Automatyki i Robotyki na Politechnice Rzeszowskiej. Od kilku lat rozwijam się w kierunku mechatroniki, automatyki przemysłowej oraz projektowania systemów sterowania.",
        "Projektuję i buduję urządzenia mechatroniczne. Zajmuję się wszystkim od koncepcji i modelu CAD, przez dobór komponentów, aż po wykonanie prototypu i testy funkcjonalne. Interesuje mnie praktyczne łączenie mechaniki, elektroniki i programowania.",
        "Doświadczenie zdobywam zarówno w pracy zawodowej, jak i w projektach realizowanych samodzielnie. Lubię tworzyć rozwiązania, które realnie działają. Może to być ramię robotyczne, frezarka CNC albo moduł automatyki wykorzystywany w zawodach robotycznych.",
      ],
      expEyebrow: "Doświadczenie",
      expTitle: "Ścieżka zawodowa",
      eduEyebrow: "Edukacja",
      eduTitle: "Wykształcenie",
      skillsEyebrow: "Umiejętności",
      skillsTitle: "Z czym pracuję",
      projectsEyebrow: "Projekty",
      projectsTitle: "Wybrane realizacje",
      projectsLead: "Projekty, które zaprojektowałem i zbudowałem. Obejmują wszystko od konstrukcji mechanicznej po oprogramowanie sterujące.",
      fullPortfolio: "Pełne portfolio",
      flagship: "Projekt flagowy",
      projectDetails: "Szczegóły projektu",
      certsEyebrow: "Certyfikaty",
      certsTitle: "Kwalifikacje zawodowe",
      allCerts: "Wszystkie certyfikaty",
    },
    portfolio: {
      title: "Portfolio",
      description: "Wszystkie projekty: robotyka, mechatronika, konstrukcje i elektronika.",
      back: "Strona główna",
      heading: "Wszystkie projekty",
      lead: "Konstrukcje, elektronika i oprogramowanie, które zaprojektowałem i zbudowałem.",
    },
    project: {
      toc: "Spis treści",
      back: "Portfolio",
      viewerLabel: "Wizualizacja 3D: robot wykonuje paletyzację",
      pendingEyebrow: "Opis w przygotowaniu",
      pendingText:
        "Pełny opis projektu, zdjęcia i szczegóły techniczne pojawią się wkrótce. Chcesz dowiedzieć się więcej już teraz? Napisz do mnie.",
      contact: "Kontakt",
      specs: "Dane techniczne",
      links: "Linki",
      others: "Inne projekty",
      prev: "Poprzedni projekt",
      next: "Następny projekt",
      noPhotos: "Zdjęcia wkrótce",
    },
    figures: { zoom: "Powiększ", more: "Zobacz więcej", close: "Zamknij" },
    certs: {
      title: "Certyfikaty",
      description: "Kwalifikacje zawodowe w zawodzie technik mechatronik.",
      back: "Strona główna",
      heading: "Wszystkie certyfikaty",
      lead: "Kwalifikacje zawodowe w zawodzie technik mechatronik. Kliknij kartę, aby zobaczyć dokument.",
      certificate: "Certyfikat",
      backAll: "Wszystkie certyfikaty",
      openPdf: "Otwórz PDF",
      download: "Pobierz",
      soon: "Tu pojawi się kolejny certyfikat.",
    },
    news: {
      title: "Aktualności",
      description: "Zawody, postępy w projektach i inne wydarzenia.",
      back: "Strona główna",
      eyebrow: "Aktualności",
      heading: "Co nowego",
      newest: "Najnowsze",
      oldest: "Najstarsze",
      toc: "Spis treści",
      empty: "Na razie brak aktualności",
      emptyLead: "Nowe wpisy pojawią się tu wkrótce.",
      photo: "zdjęcie",
      prevPhoto: "Poprzednie zdjęcie",
      nextPhoto: "Następne zdjęcie",
      dateLocale: "pl-PL",
    },
    notFound: {
      eyebrow: "Błąd 404",
      title: "Nie ma takiej strony",
      lead: "Adres mógł się zmienić albo strona została usunięta. Zajrzyj do projektów albo wróć na stronę główną.",
      projects: "Zobacz projekty",
      home: "Strona główna",
    },
    viewer: {
      views: { main: "Ogólny", top: "Z góry", close: "Stanowisko" },
      pause: "Pauza",
      start: "Start",
      pauseLabel: "Wstrzymaj animację",
      resumeLabel: "Wznów animację",
      autoRotate: "Auto-obrót",
      program: "Program",
      starting: "Uruchamianie…",
      load: "Paletyzacja",
      unload: "Rozładunek",
      block: "klocek",
      cycles: "cykle",
      gripper: "chwytak",
      open: "otwarty",
      closed: "zamknięty",
      loading: "Ładowanie sceny 3D…",
      preview: "Podgląd 3D",
      noWebgl: "Twoja przeglądarka nie obsługuje WebGL, więc podgląd 3D jest niedostępny.",
      fallbackAlt: "Render ramienia",
    },
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      news: "News",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchTo: "PL",
      switchLabel: "Wersja polska",
      toTop: "Back to top",
    },
    footer: {
      eyebrow: "Contact",
      title: "Let’s talk about an internship, a job or a project.",
      lead: "Send me an email or a message on LinkedIn. I’m happy to tell you more about my projects and experience.",
      cv: "Download CV (PDF, in Polish)",
      portfolio: "Portfolio",
      certificates: "Certificates",
      news: "News",
    },
    home: {
      badge: "Automation and Robotics · Rzeszów University of Technology",
      heroLead:
        "I design and build mechatronic devices. I handle everything from the CAD model, through component selection and electronics, to software and a working prototype.",
      seeProjects: "See projects",
      contact: "Contact",
      cv: "Download CV (PL)",
      facts: [
        { label: "Experience", value: "Control cabinet prefabrication. Dec Poland Tekpro" },
        { label: "Competition", value: "4th place. Tottori Rover Challenge 2026, Legendary Rover" },
        { label: "Qualifications", value: "ELM.03 · ELM.06" },
      ],
      aboutEyebrow: "About",
      aboutTitle: "Mechanics, electronics and code in one",
      about: [
        "I am a **3rd-year (5th-semester)** Automation and Robotics student at Rzeszów University of Technology. For several years I have been developing my skills in mechatronics, industrial automation and control system design.",
        "I design and build mechatronic devices. I handle everything from the concept and CAD model, through component selection, to building the prototype and functional testing. I am interested in combining mechanics, electronics and programming in practice.",
        "I gain experience both at work and in my own projects. I like building solutions that actually work. It can be a robotic arm, a CNC milling machine or an automation module used in robotics competitions.",
      ],
      expEyebrow: "Experience",
      expTitle: "Career",
      eduEyebrow: "Education",
      eduTitle: "Education",
      skillsEyebrow: "Skills",
      skillsTitle: "What I work with",
      projectsEyebrow: "Projects",
      projectsTitle: "Selected work",
      projectsLead: "Projects I designed and built. They cover everything from the mechanical design to the control software.",
      fullPortfolio: "Full portfolio",
      flagship: "Flagship project",
      projectDetails: "Project details",
      certsEyebrow: "Certificates",
      certsTitle: "Vocational qualifications",
      allCerts: "All certificates",
    },
    portfolio: {
      title: "Portfolio",
      description: "All projects: robotics, mechatronics, mechanical design and electronics.",
      back: "Home",
      heading: "All projects",
      lead: "Mechanical designs, electronics and software I designed and built.",
    },
    project: {
      toc: "Contents",
      back: "Portfolio",
      viewerLabel: "3D visualisation: the robot runs a palletising program",
      pendingEyebrow: "Description in progress",
      pendingText:
        "A full description, photos and technical details will be added soon. If you would like to know more now, get in touch.",
      contact: "Contact",
      specs: "Specifications",
      links: "Links",
      others: "Other projects",
      prev: "Previous project",
      next: "Next project",
      noPhotos: "Photos coming soon",
    },
    figures: { zoom: "Enlarge", more: "See more", close: "Close" },
    certs: {
      title: "Certificates",
      description: "Vocational qualifications in the mechatronics technician profession.",
      back: "Home",
      heading: "All certificates",
      lead: "Vocational qualifications in the mechatronics technician profession. Click a card to see the document.",
      certificate: "Certificate",
      backAll: "All certificates",
      openPdf: "Open PDF",
      download: "Download",
      soon: "Another certificate will appear here.",
    },
    news: {
      title: "News",
      description: "Competitions, project progress and other events.",
      back: "Home",
      eyebrow: "News",
      heading: "What’s new",
      newest: "Newest",
      oldest: "Oldest",
      toc: "Contents",
      empty: "No news yet",
      emptyLead: "New posts will appear here soon.",
      photo: "photo",
      prevPhoto: "Previous photo",
      nextPhoto: "Next photo",
      dateLocale: "en-GB",
    },
    notFound: {
      eyebrow: "Error 404",
      title: "Page not found",
      lead: "The address may have changed or the page was removed. Have a look at the projects or go back to the home page.",
      projects: "See projects",
      home: "Home",
    },
    viewer: {
      views: { main: "Overview", top: "Top", close: "Workstation" },
      pause: "Pause",
      start: "Play",
      pauseLabel: "Pause animation",
      resumeLabel: "Resume animation",
      autoRotate: "Auto-rotate",
      program: "Program",
      starting: "Starting…",
      load: "Palletising",
      unload: "Unloading",
      block: "block",
      cycles: "cycles",
      gripper: "gripper",
      open: "open",
      closed: "closed",
      loading: "Loading 3D scene…",
      preview: "3D preview",
      noWebgl: "Your browser does not support WebGL, so the 3D preview is unavailable.",
      fallbackAlt: "Robotic arm render",
    },
  },
} as const;

export type Dict = (typeof dict)[Locale];
