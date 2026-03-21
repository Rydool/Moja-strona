"use client";

import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import CertificateCard from "../components/CertificateCard";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-24 max-w-6xl mx-auto p-4 space-y-24">

        {/* O mnie */}
        <motion.section
          id="about"
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">O mnie</h2>
          <p className="text-lg text-gray-700">
            Jestem studentem automatyki i robotyki. Projektuję i buduję systemy mechatroniczne – od modelu CAD po działający prototyp.
          </p>
        </motion.section>

        {/* Projekty */}
        <section id="projects">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Projekty</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="Ramię robotyczne"
              description="Samodzielnie zaprojektowane i wykonane ramię robotyczne w technologii druku 3D."
              image="/robot.jpg"
            />
            <ProjectCard
              title="Frezarka CNC"
              description="Własnoręcznie zbudowana frezarka wraz z elektroniką sterującą."
              image="/frezarka.jpg"
            />
            <ProjectCard
              title="Przekładnia cykloidalna"
              description="Przekładnia zastosowana w robocie – projekt i konstrukcja własna."
            />
          </div>
        </section>

        {/* Certyfikaty */}
        <section id="certificates">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Certyfikaty</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <CertificateCard title="ELM.06" description="Montaż i konserwacja instalacji elektrycznych" />
            <CertificateCard title="ELM.03" description="Obsługa układów automatyki przemysłowej" />
            <CertificateCard title="TOEIC C1" description="Zaawansowana znajomość języka angielskiego" />
            <CertificateCard title="SEP" description="Uprawnienia do pracy z urządzeniami elektrycznymi" />
          </div>
        </section>

        {/* Kontakt */}
        <motion.section
          id="contact"
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Kontakt</h2>
          <p className="mb-4 text-gray-700">Email: kacper@example.com</p>
          <a href="mailto:kacper@example.com" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
            Napisz do mnie
          </a>
        </motion.section>

      </main>
    </>
  );
}