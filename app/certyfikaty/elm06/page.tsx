"use client";

import Navbar from "../../../components/Navbar";
import { useRouter, useSearchParams } from "next/navigation";

export default function Elm06Page() {
  const router = useRouter();
  const params = useSearchParams();

  // Jeśli przyszliśmy z /certyfikaty → wracamy tam
  // Jeśli z głównej → wracamy do sekcji certyfikatów
  const backTarget =
    params.get("from") === "all" ? "/certyfikaty" : "/#certificates";

  const goBackInstant = () => {
    router.push(backTarget, { scroll: false });

    // Wymuszenie natychmiastowego scrolla (działa tylko dla strony głównej)
    setTimeout(() => {
      if (backTarget === "/#certificates") {
        const el = document.getElementById("certificates");
        if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
      }
    }, 10);
  };

  return (
    <>
      <Navbar />

      <div
        className="min-h-screen pt-24 p-4 bg-white"
        onClick={goBackInstant}
      >
        {/* PRZYCISK X */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            goBackInstant();
          }}
          className="fixed top-6 right-6 text-3xl font-bold text-gray-600 hover:text-black"
        >
          ×
        </button>

        {/* GŁÓWNA ZAWARTOŚĆ */}
        <main
          className="max-w-3xl mx-auto text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <h1 className="text-4xl font-bold mb-6">Certyfikat ELM.06</h1>

          <a
            href="/certyfikaty/elm06.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/certyfikaty/elm06-big.jpg"
              alt="Certyfikat ELM.06"
              className="w-full rounded-xl shadow-lg cursor-pointer fade-in"
            />
          </a>

          <p className="mt-4 text-gray-600">
            Kliknij certyfikat, aby otworzyć PDF. Kliknij poza nim, aby wrócić.
          </p>
        </main>
      </div>
    </>
  );
}
