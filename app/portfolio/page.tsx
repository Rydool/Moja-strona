"use client";

import Navbar from "../../components/Navbar";
import ProjectCard from "../../components/ProjectCard";
import { useRouter } from "next/navigation";

export default function PortfolioPage() {
  const router = useRouter();

  const goBack = () => {
    router.push("/#projects");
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

      <main className="pt-24 max-w-6xl mx-auto p-4 space-y-12">

        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Portfolio – wszystkie projekty
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          <ProjectCard
            title="Ramię robotyczne"
            description="Samodzielnie zaprojektowane i wykonane ramię robotyczne w technologii druku 3D."
            image="/robot.png"
            link="/portfolio/ramie-robotyczne?from=portfolio"
          />

          <ProjectCard
            title="Frezarka CNC"
            description="Własnoręcznie zbudowana frezarka wraz z elektroniką sterującą."
            image="/frezarka.jpg"
            link="/portfolio/cnc?from=portfolio"
          />

          <ProjectCard
            title="Przekładnia cykloidalna"
            description="Przekładnia zastosowana w robocie – projekt i konstrukcja własna."
            image="/przekladnia.jpg"
            link="/portfolio/przekladnia-cykloidalna?from=portfolio"
          />

          <ProjectCard
            title="Moduł analizy gleby"
            description="Moduł użyty w jednej z misji łazika Legendary Rover podczas zawodów w Japonii."
            image="/soil-module.jpg" // możesz zmienić na swoje zdjęcie
            link="/portfolio/modul-analizy-gleby?from=portfolio"
          />

        </div>

      </main>
    </>
  );
}
