import { getProjects } from "../../lib/content";
import { dict, localePath, type Locale } from "../../lib/i18n";
import ProjectCard from "../ProjectCard";
import { BackLink, SectionHeading } from "../ui";

export default function PortfolioView({ lang }: { lang: Locale }) {
  const t = dict[lang].portfolio;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-28">
      <BackLink href={localePath("/#projects", lang)} label={t.back} />
      <SectionHeading eyebrow={t.title} title={t.heading} lead={t.lead} className="mt-8" />
      <div className="grid gap-6 md:grid-cols-2">
        {getProjects(lang).map((p) => (
          <ProjectCard key={p.slug} project={p} lang={lang} />
        ))}
      </div>
    </main>
  );
}
