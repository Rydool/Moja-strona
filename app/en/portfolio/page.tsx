import PortfolioView from "../../../components/views/PortfolioView";
import { dict } from "../../../lib/i18n";
import { pageMetadata } from "../../../lib/meta";

export const metadata = pageMetadata({ plPath: "/portfolio", lang: "en", title: dict.en.portfolio.title, description: dict.en.portfolio.description });

export default function PortfolioPage() {
  return <PortfolioView lang="en" />;
}
