"use client";

import Navbar from "../../../components/Navbar";
import { useRouter, useSearchParams } from "next/navigation";

export default function PlaceholderPage() {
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
          <h1 className="text-4xl font-bold mb-6">Wkrótce</h1>

          <img
            src="/certyfikaty-files/placeholder.jpg"
            alt="Placeholder certyfikatu"
            className="w-full rounded-xl shadow-lg cursor-pointer fade-in"
          />

          <p className="mt-4 text-gray-600">
            Miejsce na przyszły certyfikat. Kliknij poza obrazem, aby wrócić.
          </p>
        </main>
      </div>
    </>
  );
}
