import type { Metadata } from "next";
import CertificateCard from "../../components/CertificateCard";
import { BackLink, SectionHeading } from "../../components/ui";
import { certificates } from "../../data/certificates";

export const metadata: Metadata = {
  title: "Certyfikaty",
  description: "Kwalifikacje zawodowe, uprawnienia i certyfikaty językowe.",
};

export default function CertificatesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-28">
      <BackLink href="/#certificates" label="Strona główna" />
      <SectionHeading
        eyebrow="Certyfikaty"
        title="Wszystkie certyfikaty"
        lead="Kwalifikacje zawodowe, uprawnienia i certyfikaty językowe. Kliknij kartę, aby zobaczyć dokument."
        className="mt-8"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => (
          <CertificateCard key={c.slug} cert={c} />
        ))}
      </div>
    </main>
  );
}
