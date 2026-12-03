export type Certificate = {
  slug: string;
  title: string;
  description: string;
  image: string;
  pdf?: string;
  /** Wyróżnione certyfikaty pokazują się na stronie głównej. */
  featured?: boolean;
  /** Karta-zaślepka (np. „Wkrótce”) – bez podstrony i pliku. */
  placeholder?: boolean;
};

export const certificates: Certificate[] = [
  {
    slug: "elm06",
    title: "ELM.06",
    description: "Eksploatacja i programowanie urządzeń i systemów mechatronicznych",
    image: "/certyfikaty-files/elm06-big.jpg",
    pdf: "/certyfikaty-files/elm06.pdf",
    featured: true,
  },
  {
    slug: "elm03",
    title: "ELM.03",
    description: "Montaż, uruchamianie i konserwacja urządzeń i systemów mechatronicznych",
    image: "/certyfikaty-files/elm03-big.jpg",
    pdf: "/certyfikaty-files/elm03.pdf",
    featured: true,
  },
  {
    slug: "sep",
    title: "SEP",
    description: "Uprawnienia elektryczne",
    image: "/certyfikaty-files/sep.jpg",
    pdf: "/certyfikaty-files/sep.pdf",
  },
  {
    slug: "toeic",
    title: "TOEIC C1",
    description: "Zaawansowana znajomość języka angielskiego",
    image: "/certyfikaty-files/toeic.jpg",
    pdf: "/certyfikaty-files/toeic.pdf",
  },
  {
    slug: "sinf",
    title: "Służba Informacyjna",
    description: "Zaświadczenie o ukończeniu kursu",
    image: "/certyfikaty-files/sinf.jpg",
    pdf: "/certyfikaty-files/sinf.pdf",
  },
  {
    slug: "placeholder",
    title: "Wkrótce",
    description: "Miejsce na przyszły certyfikat",
    image: "/certyfikaty-files/placeholder.jpg",
    placeholder: true,
  },
];

export function getCertificate(slug: string) {
  return certificates.find((c) => c.slug === slug);
}
