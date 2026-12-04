import CertificatesView from "../../components/views/CertificatesView";
import { dict } from "../../lib/i18n";
import { pageMetadata } from "../../lib/meta";

export const metadata = pageMetadata({ plPath: "/certyfikaty", lang: "pl", title: dict.pl.certs.title, description: dict.pl.certs.description });

export default function CertificatesPage() {
  return <CertificatesView lang="pl" />;
}
