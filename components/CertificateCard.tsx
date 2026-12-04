import Image from "next/image";
import Link from "next/link";
import { FiAward } from "react-icons/fi";
import type { Certificate } from "../data/certificates";
import { dict, localePath, type Locale } from "../lib/i18n";

export default function CertificateCard({ cert, lang = "pl" }: { cert: Certificate; lang?: Locale }) {
  const inner = (
    <>
      {cert.image && (
        <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-slate-50">
          <Image
            src={cert.image}
            alt={`${dict[lang].certs.certificate} ${cert.title}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex items-start gap-3 p-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
          <FiAward />
        </span>
        <div>
          <h3 className="font-semibold tracking-tight">{cert.title}</h3>
          <p className="mt-0.5 text-sm text-muted">{cert.description}</p>
        </div>
      </div>
    </>
  );

  const base = "group block overflow-hidden rounded-2xl border bg-card transition-all";

  if (cert.placeholder) {
    return <div className={`${base} border-dashed border-slate-300`}>{inner}</div>;
  }

  return (
    <Link
      href={localePath(`/certyfikaty/${cert.slug}`, lang)}
      className={`${base} border-line hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60`}
    >
      {inner}
    </Link>
  );
}
