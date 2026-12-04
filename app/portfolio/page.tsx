import PortfolioView from "../../components/views/PortfolioView";
import { dict } from "../../lib/i18n";
import { pageMetadata } from "../../lib/meta";

export const metadata = pageMetadata({ plPath: "/portfolio", lang: "pl", title: dict.pl.portfolio.title, description: dict.pl.portfolio.description });

export default function PortfolioPage() {
  return <PortfolioView lang="pl" />;
}
