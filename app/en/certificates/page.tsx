import CertificatesView from "../../../components/views/CertificatesView";
import { dict } from "../../../lib/i18n";
import { pageMetadata } from "../../../lib/meta";

export const metadata = pageMetadata({ plPath: "/certyfikaty", lang: "en", title: dict.en.certs.title, description: dict.en.certs.description });

export default function CertificatesPage() {
  return <CertificatesView lang="en" />;
}
