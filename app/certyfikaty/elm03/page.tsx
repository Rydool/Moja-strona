export const dynamic = "error";
export const runtime = "edge";
export const revalidate = 0;
"use client";


import Navbar from "../../../components/Navbar";
import { useRouter, useSearchParams } from "next/navigation";


export default function Elm03Page() {
  const router = useRouter();
  const params = useSearchParams();

  const backTarget =
    params.get("from") === "all" ? "/certyfikaty" : "/#certificates";

  const goBackInstant = () => {
    router.push(backTarget, { scroll: false });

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

      <div className="min-h-screen pt-24 p-4 bg-white" onClick={goBackInstant}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            goBackInstant();
          }}
          className="fixed top-6 right-6 text-3xl font-bold text-gray-600 hover:text-black"
        >
          ×
        </button>

        <main
          className="max-w-3xl mx-auto text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <h1 className="text-4xl font-bold mb-6">Certyfikat ELM.03</h1>

          <a
            href="/certyfikaty-files/elm03.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/certyfikaty-files/elm03-big.jpg"
              alt="Certyfikat ELM.03"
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
