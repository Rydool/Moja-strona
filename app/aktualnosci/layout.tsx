import { dict } from "../../lib/i18n";
import { pageMetadata } from "../../lib/meta";

export const metadata = pageMetadata({
  plPath: "/aktualnosci",
  lang: "pl",
  title: dict.pl.news.title,
  description: dict.pl.news.description,
  image: "/news/japan1.jpg",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
