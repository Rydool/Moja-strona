import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import { BackLink } from "../../../components/ui";
import { certificates, getCertificate } from "../../../data/certificates";

export const dynamicParams = false;

export function generateStaticParams() {
  return certificates.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertificate(slug);
  if (!cert) return {};
  return { title: `Certyfikat ${cert.title}`, description: cert.description };
}

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cert = getCertificate(slug);
  if (!cert) notFound();

  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-28">
      <BackLink href="/certyfikaty" label="Wszystkie certyfikaty" />

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Certyfikat</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{cert.title}</h1>
          <p className="mt-3 text-lg text-muted">{cert.description}</p>
        </div>
        {cert.pdf && (
          <div className="flex gap-3">
            <a
              href={cert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent"
            >
              <FiExternalLink /> Otwórz PDF
            </a>
            <a
              href={cert.pdf}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-foreground"
            >
              <FiDownload /> Pobierz
            </a>
          </div>
        )}
      </div>

      {cert.placeholder ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-card p-10 text-center text-muted">
          Tu pojawi się kolejny certyfikat.
        </div>
      ) : cert.image ? (
        <a
          href={cert.pdf ?? cert.image}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 block overflow-hidden rounded-2xl border border-line bg-card p-4 shadow-sm transition-shadow hover:shadow-lg"
        >
          <Image
            src={cert.image}
            alt={`Certyfikat ${cert.title}`}
            width={1112}
            height={1567}
            sizes="(min-width: 768px) 672px, 100vw"
            className="mx-auto h-auto w-full max-w-2xl rounded-lg"
            priority
          />
        </a>
      ) : null}
    </main>
  );
}
