"use client";

import Navbar from "../../../components/Navbar";
import { notFound, useRouter, useSearchParams } from "next/navigation";
import { use } from "react";

type Certificate = {
  title: string;
  description: string;
  image: string;
};

const certificates: Record<string, Certificate> = {
  elm06: {
    title: "ELM.06 – Montaż i konserwacja instalacji elektrycznych",
    description: `
      Pełny opis certyfikatu ELM.06.
      Możesz dodać zdjęcie certyfikatu, zakres uprawnień,
      datę uzyskania, numer dokumentu itd.
    `,
    image: "/cert-elm06.jpg",
  },

  elm03: {
    title: "ELM.03 – Obsługa układów automatyki przemysłowej",
    description: `
      Szczegółowy opis certyfikatu ELM.03.
      Zakres egzaminu, zdobyte umiejętności, zdjęcie certyfikatu.
    `,
    image: "/cert-elm03.jpg",
  },

  toeic: {
    title: "TOEIC C1 – Zaawansowany angielski",
    description: `
      Wynik egzaminu TOEIC, opis poziomu C1,
      zdjęcie certyfikatu, zakres kompetencji językowych.
    `,
    image: "/cert-toeic.jpg",
  },

  sep: {
    title: "SEP – Uprawnienia elektryczne",
    description: `
      Uprawnienia SEP do 1kV.
      Możesz dodać zdjęcie certyfikatu, numer uprawnień,
      zakres prac, datę ważności.
    `,
    image: "/cert-sep.jpg",
  },
};

export default function CertificatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const search = useSearchParams();

  const cert = certificates[slug];
  if (!cert) return notFound();

  // Jeśli weszliśmy z listy certyfikatów → wracamy tam
  // Jeśli weszliśmy z głównej → wracamy do sekcji certyfikatów
  const backTarget =
    search.get("from") === "all" ? "/certyfikaty" : "/#certificates";

  const goBack = () => {
    router.push(backTarget);
  };

  return (
    <>
      <Navbar />

      {/* X */}
      <button
        onClick={goBack}
        className="fixed top-20 right-6 z-[9999] text-4xl font-bold text-gray-700 hover:text-black"
      >
        ×
      </button>

      <main className="pt-24 max-w-4xl mx-auto p-4 space-y-8">

        <h1 className="text-4xl font-bold">{cert.title}</h1>

        <p className="text-gray-700 whitespace-pre-line">
          {cert.description}
        </p>

        <img
          src={cert.image}
          alt={cert.title}
          className="rounded-lg shadow-lg mt-6"
        />
      </main>
    </>
  );
}
