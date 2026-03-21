"use client";

import Navbar from "../../components/Navbar";
import CertificateCard from "../../components/CertificateCard";
import { useRouter } from "next/navigation";

export default function AllCertificates() {
  const router = useRouter();

  const goBack = () => {
    router.push("/#certificates");
  };

  return (
    <>
      <Navbar />

      {/* X w prawym górnym rogu */}
      <button
        onClick={goBack}
        className="fixed top-20 right-6 z-[9999] text-4xl font-bold text-gray-700 hover:text-black"
      >
        ×
      </button>

      <main className="pt-24 max-w-6xl mx-auto p-4 space-y-12">

        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Wszystkie certyfikaty
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          <CertificateCard
            title="ELM.06"
            description="Montaż i konserwacja instalacji elektrycznych"
            link="/certyfikaty/elm06?from=all"
            image="/certyfikaty-files/elm06-big.jpg"
          />

          <CertificateCard
            title="ELM.03"
            description="Obsługa układów automatyki przemysłowej"
            link="/certyfikaty/elm03?from=all"
            image="/certyfikaty-files/elm03-big.jpg"
          />

          <CertificateCard
            title="SEP"
            description="Uprawnienia elektryczne"
            link="/certyfikaty/sep?from=all"
            image="/certyfikaty-files/sep.jpg"
          />

          <CertificateCard
            title="TOEIC C1"
            description="Zaawansowana znajomość języka angielskiego"
            link="/certyfikaty/toeic?from=all"
            image="/certyfikaty-files/toeic.jpg"
          />

          <CertificateCard
            title="Służba Informacyjna"
            description="Zaświadczenie o ukończeniu kursu"
            link="/certyfikaty/sinf?from=all"
            image="/certyfikaty-files/sinf.jpg"
          />

          <CertificateCard
            title="Wkrótce"
            description="Miejsce na przyszły certyfikat"
            link="/certyfikaty/placeholder?from=all"
            image="/certyfikaty-files/placeholder.jpg"
          />

        </div>
      </main>
    </>
  );
}
