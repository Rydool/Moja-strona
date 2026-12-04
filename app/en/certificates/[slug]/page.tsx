import type { Metadata } from "next";
import CertificateView from "../../../../components/views/CertificateView";
import { certificates } from "../../../../data/certificates";
import { certificateMetadata } from "../../../../lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return certificates.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return certificateMetadata((await params).slug, "en");
}

export default async function CertificatePage({ params }: { params: Promise<{ slug: string }> }) {
  return <CertificateView slug={(await params).slug} lang="en" />;
}
