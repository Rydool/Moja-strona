import Navbar from "../../../components/Navbar";
import { notFound } from "next/navigation";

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
};

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const project = projects[slug];
  if (!project) return notFound();

  return (
    <>
      <Navbar />

      <main className="pt-24 max-w-4xl mx-auto p-4 space-y-8">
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
