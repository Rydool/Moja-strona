import type { Metadata } from "next";
import ProjectCard from "../../components/ProjectCard";
import { BackLink, SectionHeading } from "../../components/ui";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Wszystkie projekty: robotyka, mechatronika, konstrukcje i elektronika.",
};

export default function PortfolioPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-28">
      <BackLink href="/#projects" label="Strona główna" />
      <SectionHeading
        eyebrow="Portfolio"
        title="Wszystkie projekty"
        lead="Konstrukcje, elektronika i oprogramowanie, które zaprojektowałem i zbudowałem."
        className="mt-8"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </main>
  );
}
