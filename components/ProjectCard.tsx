import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "../data/projects";
import { dict, localePath, type Locale } from "../lib/i18n";
import { CoverMedia, Tag } from "./ui";

export default function ProjectCard({ project, lang = "pl" }: { project: Project; lang?: Locale }) {
  return (
    <Link
      href={localePath(`/portfolio/${project.slug}`, lang)}
      data-reveal
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60"
    >
      <CoverMedia
        cover={project.cover}
        title={project.title}
        placeholderLabel={dict[lang].project.noPhotos}
        sizes="(min-width: 768px) 33vw, 100vw"
        className="aspect-[16/10]"
      >
        {project.status && (
          <span className="absolute left-6 top-6 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-accent" />
            {project.status}
          </span>
        )}
      </CoverMedia>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
          <FiArrowUpRight className="mt-1 shrink-0 text-xl text-subtle transition-colors group-hover:text-accent" />
        </div>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 5).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
