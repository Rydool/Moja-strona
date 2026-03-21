"use client";

import Navbar from "../../../components/Navbar";
import { notFound, useRouter, useSearchParams } from "next/navigation";
import { use } from "react";

type Project = {
  title: string;
  description: string;
  images: string[];
};

const projects: Record<string, Project> = {
  "ramie-robotyczne": {
    title: "Ramię robotyczne",
    description: `
      Szczegółowy opis ramienia robotycznego.
      Tu dodasz zdjęcia, film, modele CAD, proces projektowania itd.
    `,
    images: ["/robot.jpg"],
  },

  cnc: {
    title: "Frezarka CNC",
    description: `
      Pełny opis budowy frezarki CNC, elektroniki, sterowania,
      zdjęcia, film z działania, schematy itd.
    `,
    images: ["/frezarka.jpg"],
  },

  "przekladnia-cykloidalna": {
    title: "Przekładnia cykloidalna",
    description: `
      Dokładny opis przekładni cykloidalnej, obliczenia,
      modele CAD, testy wytrzymałościowe, zdjęcia itd.
    `,
    images: ["/przekladnia.jpg"],
  },
  
  "modul-analizy-gleby": {
    title: "Moduł analizy gleby",
    description: `
      Moduł opracowany na potrzeby łazika Legendary Rover.
      Został wykorzystany w jednej z misji podczas zawodów Tottori Rover Challenge 2026 w Japonii.
      Jego zadaniem było zbadanie gęstości próbki pobranego materiału.
    `,
    images: ["/soil-module.jpg"],
  },
};

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const search = useSearchParams();

  const project = projects[slug];
  if (!project) return notFound();

  // 🔥 LOGIKA POWROTU
  const from = search.get("from");

  let backTarget = "/#projects"; // domyślnie strona główna

  if (from === "portfolio") {
    backTarget = "/portfolio";
  } else if (from?.startsWith("post-")) {
    backTarget = "/portfolio"; // wejście z posta → wracamy do portfolio
  }

  const goBack = () => {
    router.push(backTarget);
  };

  return (
    <>
      <Navbar />

      <main className="pt-24 max-w-4xl mx-auto p-4 space-y-8 relative">

        <button
          onClick={goBack}
          className="fixed top-20 right-6 z-[9999] text-4xl font-bold text-gray-700 hover:text-black"
        >
          ×
        </button>

        <h1 className="text-4xl font-bold">{project.title}</h1>

        <p className="text-gray-700 whitespace-pre-line">
          {project.description}
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {project.images.map((src, i) => (
            <img key={i} src={src} className="rounded-lg shadow" />
          ))}
        </div>
      </main>
    </>
  );
}
