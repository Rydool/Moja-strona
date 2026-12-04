export type NewsPost = {
  id: number;
  slug: string;
  title: string;
  date: string;
  content: string;
  images?: string[];
  video?: string;
};

export const posts: NewsPost[] = [
  {
    id: 1,
    slug: "tottori-rover-challenge-2026",
    title: "Legendary Rover – 4. miejsce na Tottori Rover Challenge 2026",
    date: "2026-03-21",
    content: `
Nasz łazik Legendary Rover zajął 4. miejsce na zawodach Tottori Rover Challenge 2026 w Japonii. To najwyższa pozycja spośród wszystkich drużyn spoza Japonii.

Opracowałem moduł analizy gleby, który został wykorzystany w jednej z misji. Jego zadaniem było zbadanie gęstości próbki pobranego materiału.

<a href="/portfolio/modul-analizy-gleby">Moduł analizy gleby</a>
<a href="https://legendary.prz.edu.pl/" target="_blank" rel="noopener noreferrer">Strona Legendary Rover</a>
<a href="https://b86c96fe-cbec-47d7-b89b-7c4b4d3fdd26.filesusr.com/ugd/de35c0_b6d4987f5d524062905eccded0635705.pdf" target="_blank" rel="noopener noreferrer">Wyniki</a>
    `,
    images: ["/news/japan1.jpg", "/news/japan2.jpg", "/news/japan3.jpg"],
  },
  {
    id: 2,
    slug: "ramie-robotyczne-postepy",
    title: "Ramię robotyczne 6-DOF – postępy",
    date: "2026-12-04",
    content: `
Projekt ramienia robotycznego ma nową stronę z pełnym opisem. Sześcioosiowy manipulator własnej konstrukcji jest wykonany w technologii druku 3D, a sterowanie odbywa się z autorskiego panelu w przeglądarce.

Na stronie projektu można obejrzeć wizualizację 3D, w której robot wykonuje program paletyzacji, oraz modele CAD poszczególnych osi. Osobno opisałem przekładnię cykloidalną 20 : 1 zaprojektowaną do osi A2.

<a href="/portfolio/ramie-robotyczne">Ramię robotyczne 6-DOF</a>
<a href="/portfolio/przekladnia-cykloidalna">Przekładnia cykloidalna</a>
    `,
    images: ["/projekty/ramie-robotyczne/cover.webp", "/projekty/przekladnia-cykloidalna/wnetrze.webp"],
  },
  {
    id: 3,
    slug: "start-keychain3d",
    title: "Keychain3D działa online",
    date: "2026-12-04",
    content: `
Uruchomiłem Keychain3D, aplikację webową do projektowania breloków do druku 3D. Opisujesz brelok słowami, agent AI tworzy model jako kod OpenSCAD, a przeglądarka od razu pokazuje go w 3D. Model poprawiasz rozmową i pobierasz jako plik STL.

<a href="/portfolio/keychain3d">Opis projektu</a>
<a href="https://brelok3d.vercel.app/" target="_blank" rel="noopener noreferrer">Otwórz aplikację</a>
    `,
    images: ["/projekty/keychain3d/cover.webp", "/projekty/keychain3d/generator.webp"],
  },
];
