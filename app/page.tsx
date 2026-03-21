"use client";

import { useEffect } from "react";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import CertificateCard from "../components/CertificateCard";
import { motion } from "framer-motion";

export default function Home() {

  // NATYCHMIASTOWY SKOK DO CERTYFIKATÓW
  useEffect(() => {
    if (window.location.hash === "#certificates") {
      const el = document.getElementById("certificates");
      if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, []);

  return (
    <>
      <Navbar />

      <main className="pt-24 max-w-6xl mx-auto p-4 space-y-24">

        {/* O mnie */}
        <motion.section
          id="about"
          className="text-center scroll-mt-24"
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">O mnie</h2>
          <p className="text-lg text-gray-700">
            Jestem studentem automatyki i robotyki. Projektuję i buduję systemy mechatroniczne – od modelu CAD po działający prototyp.
          </p>
        </motion.section>

        {/* Ścieżka zawodowa */}
        <motion.section
          id="career"
          className="scroll-mt-24"
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-gray-800 text-center">Ścieżka zawodowa</h2>

          <div className="space-y-6 text-gray-700 max-w-3xl mx-auto">

            {/* Monter Automatyki 2025 — NAJNOWSZE */}
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Monter Automatyki — Dec Poland Tekpro</h3>
              <p className="text-sm text-gray-500 mb-3">Lipiec 2025 – Wrzesień 2025 · 3 miesiące</p>
              <p>
                Kontynuacja pracy przy prefabrykacji szaf sterowniczych, obejmująca montaż komponentów,
                prowadzenie okablowania oraz przygotowanie paneli do dalszych etapów produkcji.
                Pracowałem przy bardziej złożonych układach automatyki, co pozwoliło mi rozwinąć
                umiejętności w zakresie organizacji instalacji i pracy z dokumentacją techniczną.
                Wspierałem zespół podczas testów wewnętrznych oraz bieżącej kontroli jakości wykonania.
              </p>
            </div>

            {/* Monter Automatyki 2024 */}
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Monter Automatyki — Dec Poland Tekpro</h3>
              <p className="text-sm text-gray-500 mb-3">Maj 2024 – Wrzesień 2024 · 5 miesięcy</p>
              <p>
                Prefabrykacja paneli oraz szaf sterowniczych: obróbka mechaniczna, montaż, diagnostyka i testy funkcjonalne.
                Prace instalacyjne: montaż instalacji pneumatycznych i elektrycznych, prowadzenie przewodów,
                oznaczanie elementów zgodnie z P&ID.
              </p>
            </div>

            {/* Praktyki 2023 (3 miesiące) */}
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Praktykant — Dec Poland Tekpro</h3>
              <p className="text-sm text-gray-500 mb-3">Czerwiec 2023 – Sierpień 2023 · 3 miesiące</p>
              <p>
                Prefabrykacja paneli i szaf sterowniczych: obróbka mechaniczna, montaż, diagnostyka oraz testy funkcjonalne.
                Montaż instalacji elektrycznych i pneumatycznych, prowadzenie przewodów.
              </p>
            </div>

            {/* Praktyki 2023 (1 miesiąc) */}
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Praktykant — Dec Poland Tekpro</h3>
              <p className="text-sm text-gray-500 mb-3">Marzec 2023 · 1 miesiąc</p>
              <p>
                Prefabrykacja paneli i szaf sterowniczych, montaż komponentów, diagnostyka oraz testy funkcjonalne.
              </p>
            </div>

            {/* ENERVIGO */}
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Praktykant — ENERVIGO</h3>
              <p className="text-sm text-gray-500 mb-3">Listopad 2021 · 1 miesiąc</p>
              <p>
                Montaż elektryki w szafach sterowniczych oraz prace magazynowe.
              </p>
            </div>

          </div>
        </motion.section>

        {/* Projekty */}
        <section id="projects" className="scroll-mt-24">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Projekty</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="Ramię robotyczne"
              description="Samodzielnie zaprojektowane i wykonane ramię robotyczne w technologii druku 3D."
              image="/robot.jpg"
              link="/portfolio/ramie-robotyczne"
            />

            <ProjectCard
              title="Frezarka CNC"
              description="Własnoręcznie zbudowana frezarka wraz z elektroniką sterującą."
              image="/frezarka.jpg"
              link="/portfolio/cnc"
            />

            <ProjectCard
              title="Przekładnia cykloidalna"
              description="Przekładnia zastosowana w robocie – projekt i konstrukcja własna."
              image="/przekladnia.jpg"
              link="/portfolio/przekladnia-cykloidalna"
            />
          </div>

          <div className="text-center mt-10">
            <a
              href="/portfolio"
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
            >
              Zobacz pełne portfolio
            </a>
          </div>
        </section>

        {/* Umiejętności */}
        <motion.section
          id="skills"
          className="scroll-mt-24"
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-8 text-gray-800 text-center">Umiejętności</h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">

            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Automatyka i elektryka</h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>Prefabrykacja szaf sterowniczych</li>
                <li>Montaż instalacji elektrycznych</li>
                <li>Diagnostyka i testy funkcjonalne</li>
                <li>Oznaczanie komponentów zgodnie z P&ID</li>
                <li>Praca z dokumentacją techniczną</li>
              </ul>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Technika i narzędzia</h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>Obróbka mechaniczna paneli</li>
                <li>Konfiguracja okablowania</li>
                <li>Prace montażowe i instalacyjne</li>
                <li>Testy FAT</li>
                <li>Praca z narzędziami warsztatowymi</li>
              </ul>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Oprogramowanie</h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>CAD 3D (Fusion 360 / SolidWorks)</li>
                <li>Podstawy PLC</li>
                <li>Podstawy systemów wizyjnych</li>
                <li>Projektowanie modeli 3D</li>
              </ul>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Kompetencje miękkie</h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>Dokładność i precyzja</li>
                <li>Samodzielność w pracy</li>
                <li>Umiejętność pracy zespołowej</li>
                <li>Rozwiązywanie problemów technicznych</li>
                <li>Organizacja pracy</li>
              </ul>
            </div>

          </div>
        </motion.section>

        {/* Certyfikaty */}
        <section id="certificates" className="scroll-mt-24">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Certyfikaty</h2>

          <div className="grid md:grid-cols-2 gap-8">

            <CertificateCard
              title="ELM.06"
              description="Montaż i konserwacja instalacji elektrycznych"
              link="/certyfikaty/elm06"
              image="/certyfikaty/elm06-big.jpg"
            />

            <CertificateCard
              title="ELM.03"
              description="Obsługa układów automatyki przemysłowej"
              link="/certyfikaty/elm03"
              image="/certyfikaty/elm03-big.jpg"
            />

            <CertificateCard
              title="SEP"
              description="Uprawnienia elektryczne"
              link="/certyfikaty/sep"
              image="/certyfikaty/sep.jpg"
            />

            <CertificateCard
              title="TOEIC C1"
              description="Zaawansowana znajomość języka angielskiego"
              link="/certyfikaty/toeic"
              image="/certyfikaty/toeic.jpg"
            />

            <CertificateCard
              title="Służba Informacyjna"
              description="Zaświadczenie o ukończeniu kursu"
              link="/certyfikaty/sinf"
              image="/certyfikaty/sinf.jpg"
            />

            <CertificateCard
              title="Wkrótce"
              description="Miejsce na przyszły certyfikat"
              link="/certyfikaty/placeholder"
              image="/certyfikaty/placeholder.jpg"
            />

          </div>
        </section>

        {/* Kontakt */}
        <motion.section
          id="contact"
          className="text-center scroll-mt-24"
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Kontakt</h2>

          <p className="mb-2 text-gray-700">
            Email:
            <a
              href="mailto:kacper.zboch1@gmail.com"
              className="text-blue-600 hover:underline ml-1"
            >
              kacper.zboch1@gmail.com
            </a>
          </p>

          <p className="mb-6 text-gray-700">
            LinkedIn:
            <a
              href="https://www.linkedin.com/in/kacperzboch/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline ml-1"
            >
              linkedin.com/in/kacperzboch
            </a>
          </p>
        </motion.section>

      </main>
    </>
  );
}
