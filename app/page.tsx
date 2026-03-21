"use client";

import { useEffect } from "react";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import CertificateCard from "../components/CertificateCard";
import { motion } from "framer-motion";

export default function Home() {

  useEffect(() => {
    const hash = window.location.hash;

    if (
      hash === "#certificates" ||
      hash === "#projects" ||
      hash === "#skills" ||
      hash === "#contact"
    ) {
      const id = hash.slice(1);
      const el = document.getElementById(id);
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
          className="scroll-mt-24 max-w-5xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-10 text-gray-800 text-center">
            O mnie
          </h2>

          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* Zdjęcie prostokątne z gradientem */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-sm h-96 rounded-xl overflow-hidden shadow-lg">
                <img
                  src="/me.jpg"
                  alt="Kacper Zboch"
                  className="w-full h-full object-cover"
                />

                {/* Subtelny gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/10 to-transparent pointer-events-none"></div>
              </div>
            </div>

            {/* Opis */}
            <div className="text-gray-700 text-lg leading-relaxed">
              <p className="mb-4">
                Jestem studentem <strong>2. roku (4. semestru)</strong> Automatyki i Robotyki
                na Politechnice Rzeszowskiej. Od kilku lat rozwijam się w kierunku
                mechatroniki, automatyki przemysłowej oraz projektowania systemów sterowania.
              </p>

              <p className="mb-4">
                Projektuję i buduję urządzenia mechatroniczne — od koncepcji i modelu CAD,
                przez dobór komponentów, aż po wykonanie prototypu i testy funkcjonalne.
                Interesuje mnie praktyczne łączenie mechaniki, elektroniki i programowania.
              </p>

              <p>
                Doświadczenie zdobywam zarówno w pracy zawodowej, jak i w projektach
                realizowanych samodzielnie. Lubię tworzyć rozwiązania, które realnie działają —
                niezależnie od tego, czy jest to ramię robotyczne, frezarka CNC, czy moduł
                automatyki wykorzystywany w zawodach robotycznych.
              </p>
            </div>

          </div>
        </motion.section>

        {/* Ścieżka zawodowa */}
        <motion.section id="career" className="scroll-mt-24">
          <h2 className="text-4xl font-bold mb-6 text-gray-800 text-center">Ścieżka zawodowa</h2>

          <div className="space-y-6 text-gray-700 max-w-3xl mx-auto">

            {/* 2025 */}
            <div className="bg-card shadow-md rounded-xl p-6">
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

            {/* 2024 */}
            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Monter Automatyki — Dec Poland Tekpro</h3>
              <p className="text-sm text-gray-500 mb-3">Maj 2024 – Wrzesień 2024 · 5 miesięcy</p>
              <p>
                Prefabrykacja paneli oraz szaf sterowniczych: obróbka mechaniczna, montaż, diagnostyka i testy funkcjonalne.
                Prace instalacyjne: montaż instalacji pneumatycznych i elektrycznych, prowadzenie przewodów,
                oznaczanie elementów zgodnie z P&ID.
              </p>
            </div>

            {/* 2023 (3 mies) */}
            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Praktykant — Dec Poland Tekpro</h3>
              <p className="text-sm text-gray-500 mb-3">Czerwiec 2023 – Sierpień 2023 · 3 miesiące</p>
              <p>
                Prefabrykacja paneli i szaf sterowniczych: obróbka mechaniczna, montaż, diagnostyka oraz testy funkcjonalne.
                Montaż instalacji elektrycznych i pneumatycznych, prowadzenie przewodów.
              </p>
            </div>

            {/* 2023 (1 mies) */}
            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Praktykant — Dec Poland Tekpro</h3>
              <p className="text-sm text-gray-500 mb-3">Marzec 2023 · 1 miesiąc</p>
              <p>
                Prefabrykacja paneli i szaf sterowniczych, montaż komponentów, diagnostyka oraz testy funkcjonalne.
              </p>
            </div>

            {/* ENERVIGO */}
            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Praktykant — ENERVIGO</h3>
              <p className="text-sm text-gray-500 mb-3">Listopad 2021 · 1 miesiąc</p>
              <p>
                Montaż elektryki w szafach sterowniczych oraz prace magazynowe.
              </p>
            </div>

          </div>
        </motion.section>

        {/* EDUKACJA */}
        <motion.section id="education" className="scroll-mt-24">
          <h2 className="text-4xl font-bold mb-6 text-gray-800 text-center">Edukacja</h2>

          <div className="space-y-6 text-gray-700 max-w-3xl mx-auto">

            {/* Politechnika Rzeszowska */}
            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Rzeszow University of Technology</h3>
              <p className="text-sm text-gray-500 mb-3">Automatyka i Robotyka · Październik 2024 – Aktualnie</p>
              <p>
                Studia inżynierskie na kierunku Automatyka i Robotyka, obejmujące zagadnienia z zakresu
                robotyki, mechatroniki, systemów sterowania oraz projektowania układów automatyki.
              </p>
            </div>

            {/* Technikum */}
            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-1">Zespół Szkół im. prof. Janusza Groszkowskiego</h3>
              <p className="text-sm text-gray-500 mb-3">Technik Mechatronik · Wrzesień 2019 – Maj 2024</p>
              <p>
                Nauka w technikum mechatronicznym, obejmująca podstawy automatyki, elektroniki,
                pneumatyki, mechaniki oraz projektowania systemów mechatronicznych.
              </p>
            </div>

          </div>
        </motion.section>

        {/* UMIEJĘTNOŚCI */}
        <motion.section id="skills" className="scroll-mt-24">
          <h2 className="text-4xl font-bold mb-8 text-gray-800 text-center">Umiejętności</h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">

            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Automatyka i elektryka</h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>Prefabrykacja szaf sterowniczych</li>
                <li>Montaż instalacji elektrycznych</li>
                <li>Diagnostyka i testy funkcjonalne</li>
                <li>Oznaczanie komponentów zgodnie z P&ID</li>
                <li>Praca z dokumentacją techniczną</li>
              </ul>
            </div>

            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Technika i narzędzia</h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>Obróbka mechaniczna paneli</li>
                <li>Konfiguracja okablowania</li>
                <li>Prace montażowe i instalacyjne</li>
                <li>Testy FAT</li>
                <li>Praca z narzędziami warsztatowymi</li>
              </ul>
            </div>

            <div className="bg-card shadow-md rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Oprogramowanie</h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>CAD 3D (Fusion 360 / SolidWorks)</li>
                <li>Podstawy PLC</li>
                <li>Podstawy systemów wizyjnych</li>
                <li>Projektowanie modeli 3D</li>
              </ul>
            </div>

            <div className="bg-card shadow-md rounded-xl p-6">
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

        {/* PROJEKTY */}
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

        {/* CERTYFIKATY */}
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

          </div>

          <div className="text-center mt-10">
            <a
              href="/certyfikaty"
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
            >
              Zobacz wszystkie certyfikaty
            </a>
          </div>
        </section>

      </main>

      {/* STOPKA — motion.section na samym dole */}
      <motion.section
        id="contact"
        className="bg-white border-t py-10 mt-20 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center space-y-5">

          {/* Ikona LinkedIn */}
          <a
            href="https://www.linkedin.com/in/kacperzboch/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gray-800"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 
              2.761 2.239 5 5 5h14c2.762 0 5-2.239 
              5-5v-14c0-2.761-2.238-5-5-5zm-11 
              19h-3v-11h3v11zm-1.5-12.268c-.966 
              0-1.75-.79-1.75-1.764s.784-1.764 
              1.75-1.764 1.75.79 1.75 
              1.764-.783 1.764-1.75 
              1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 
              0v5.604h-3v-11h3v1.765c1.396-2.586 
              7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          {/* Email */}
          <p className="text-gray-700 text-lg">
            <span className="font-medium">Email:</span>
            <a
              href="mailto:kacper.zboch1@gmail.com"
              className="ml-2 text-gray-900 hover:text-gray-600 transition"
            >
              kacper.zboch1@gmail.com
            </a>
          </p>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Kacper Zboch — Portfolio
          </p>
        </div>
      </motion.section>
    </>
  );
}
