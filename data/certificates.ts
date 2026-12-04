export type Certificate = {
  slug: string;
  title: string;
  description: string;
  /** Skan dokumentu; brak = karta bez grafiki. */
  image?: string;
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
  },
];

export function getCertificate(slug: string) {
  return certificates.find((c) => c.slug === slug);
}
