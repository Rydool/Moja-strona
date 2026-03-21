"use client";

import Navbar from "../../../components/Navbar";
import { notFound, useRouter, useSearchParams } from "next/navigation";
import { use } from "react";

type Certificate = {
  title: string;
  description: string;
  image: string;
};

// 🔥 Slug obsługuje TYLKO certyfikaty, które NIE mają własnych stron
const certificates: Record<string, Certificate> = {
  // Przykład przyszłego certyfikatu:
  // "nowy-cert": {
  //   title: "Nowy certyfikat",
  //   description: "Opis nowego certyfikatu.",
  //   image: "/certyfikaty-files/placeholder.jpg",
  // },
};

export default function CertificatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const search = useSearchParams();

  const cert = certificates[slug];
  if (!cert) return notFound(); // jeśli nie ma w slug → 404 (i dobrze)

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
