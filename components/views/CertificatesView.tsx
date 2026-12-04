import { getCertificates } from "../../lib/content";
import { dict, localePath, type Locale } from "../../lib/i18n";
import CertificateCard from "../CertificateCard";
import { BackLink, SectionHeading } from "../ui";

export default function CertificatesView({ lang }: { lang: Locale }) {
  const t = dict[lang].certs;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-28">
      <BackLink href={localePath("/#certificates", lang)} label={t.back} />
      <SectionHeading eyebrow={t.title} title={t.heading} lead={t.lead} className="mt-8" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {getCertificates(lang).map((c) => (
          <CertificateCard key={c.slug} cert={c} lang={lang} />
        ))}
      </div>
    </main>
  );
}
