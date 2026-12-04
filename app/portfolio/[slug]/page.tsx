import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { IconType } from "react-icons";
import {
  FiActivity,
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiCpu,
  FiFlag,
  FiInfo,
  FiMail,
  FiMonitor,
  FiShield,
  FiTool,
} from "react-icons/fi";
import Figures from "../../../components/Figures";
import ArmViewerLoader from "../../../components/viewer/ArmViewerLoader";
import { BackLink, CoverPlaceholder, Tag } from "../../../components/ui";
import { getProject, projects, type SectionIcon } from "../../../data/projects";
import { defaultOgImage } from "../../../lib/site";

const ICONS: Record<SectionIcon, IconType> = {
  info: FiInfo,
  tool: FiTool,
  cpu: FiCpu,
  route: FiActivity,
  monitor: FiMonitor,
  shield: FiShield,
  check: FiCheckCircle,
  flag: FiFlag,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} · Kacper Zboch`,
      description: project.summary,
      type: "article",
      locale: "pl_PL",
      // Podgląd linku w JPG (LinkedIn i Messenger nie zawsze obsługują WebP).
      images: [project.cover ? project.cover.src.replace(/\.webp$/, ".jpg") : defaultOgImage],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <main className="pb-24 pt-28">
      {/* NAGŁÓWEK */}
      <header className="mx-auto max-w-[1480px] px-5">
        <BackLink href="/portfolio" label="Portfolio" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            {project.status && (
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {project.status}
              </p>
            )}
            <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {project.links?.filter((l) => l.external).slice(0, 1).map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                {l.label} <FiArrowUpRight />
              </a>
            ))}
          </div>

          {project.highlights && (
            <dl className={`grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${project.highlights.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {project.highlights.map((h) => (
                <div key={h.label} className="bg-card p-5">
                  <dt className="text-xl font-semibold tracking-tight">{h.value}</dt>
                  <dd className="mt-1 text-sm text-muted">{h.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      {/* OKŁADKA */}
      {!project.viewer3d && (
      <div className="mx-auto mt-12 max-w-[1480px] px-5">
        <div className={`relative aspect-[16/9] overflow-hidden rounded-2xl border border-line ${project.cover ? "bg-black" : "bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#eef0f3_55%,#dfe3e8_100%)]"}`}
        style={project.cover?.bg ? { background: project.cover.bg } : undefined}>
          {project.cover ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              sizes="(min-width: 1152px) 1152px, 100vw"
              className={project.cover.wide ? "object-cover" : "object-contain p-6 md:p-10"}
            />
          ) : (
            <CoverPlaceholder title={project.title} />
          )}
        </div>
      </div>
      )}

      {/* WIZUALIZACJA 3D: pierwsza rzecz pod nagłówkiem */}
      {project.viewer3d && project.cover && (
        <section className="mx-auto mt-12 max-w-[1480px] px-5" aria-label="Wizualizacja 3D: robot wykonuje paletyzację">
          <ArmViewerLoader fallbackSrc={project.cover.src} />
        </section>
      )}

      {/* TREŚĆ */}
      <div className="mx-auto mt-16 grid max-w-[1480px] gap-14 px-5 xl:grid-cols-[1fr_340px]">
        <article className="min-w-0 space-y-14">
          {project.pillars && (
            <div className="grid gap-4 sm:grid-cols-3">
              {project.pillars.map((p, i) => (
                <div key={p.title} className="rounded-2xl border border-line bg-card p-5">
                  <p className="font-mono text-xs text-accent">0{i + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              ))}
            </div>
          )}

          {project.sections?.map((s, n) => {
            const Icon = s.icon ? ICONS[s.icon] : null;
            return (
              <section key={s.title} className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  {Icon && (
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-xl text-accent">
                      <Icon />
                    </span>
                  )}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
                      {String(n + 1).padStart(2, "0")}
                    </p>
                    <h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2>
                  </div>
                </div>
                <div className="mt-5 max-w-4xl space-y-4 leading-relaxed text-muted">
                  {s.paragraphs?.map((p, i) => (
                    <p key={p.slice(0, 40)} className={i === 0 ? "text-lg text-foreground/80" : "text-base"}>
                      {p}
                    </p>
                  ))}
                </div>
                {s.figures && <Figures images={s.figures} />}
                {s.bullets && (
                  <ul className="mt-8 grid gap-3 md:grid-cols-2">
                    {s.bullets.map((b) => (
                      <li
                        key={b.slice(0, 40)}
                        className="flex gap-3 rounded-xl border border-line bg-card p-4 text-[15px] leading-relaxed text-muted"
                      >
                        <FiCheckCircle className="mt-1 shrink-0 text-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}

          {project.pending && (
            <section className="rounded-2xl border border-dashed border-slate-300 bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                Opis w przygotowaniu
              </p>
              <p className="mt-3 leading-relaxed text-muted">
                Pełny opis projektu, zdjęcia i szczegóły techniczne pojawią się wkrótce. Jeśli
                chcesz dowiedzieć się więcej już teraz — napisz do mnie.
              </p>
              <Link
                href="/#contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium hover:text-accent"
              >
                <FiMail /> Kontakt
              </Link>
            </section>
          )}

        </article>

        <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
          {project.specs && (
            <div className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                Dane techniczne
              </h2>
              <dl className="mt-4 divide-y divide-line text-sm">
                {project.specs.map((s) => (
                  <div key={s.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0">
                    <dt className="text-subtle">{s.label}</dt>
                    <dd className="font-medium text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {project.links && (
            <div className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Linki</h2>
              <ul className="mt-4 space-y-2">
                {project.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent"
                      >
                        {l.label} <FiArrowUpRight />
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent"
                      >
                        {l.label} <FiArrowUpRight />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
              Inne projekty
            </h2>
            <ul className="mt-4 space-y-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/portfolio/${p.slug}`}
                    className="text-sm font-medium hover:text-accent"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* NASTĘPNY / POPRZEDNI */}
      <nav aria-label="Inne projekty" className="mx-auto mt-16 grid max-w-[1480px] gap-4 px-5 sm:grid-cols-2">
        {[
          { p: prev, label: "Poprzedni projekt", Icon: FiArrowLeft, align: "" },
          { p: next, label: "Następny projekt", Icon: FiArrowRight, align: "sm:text-right" },
        ].map(({ p, label, Icon, align }) => (
          <Link
            key={label}
            href={`/portfolio/${p.slug}`}
            className={`group rounded-2xl border border-line bg-card p-6 transition-all hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60 ${align}`}
          >
            <span className={`flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-subtle ${align ? "sm:justify-end" : ""}`}>
              {label === "Poprzedni projekt" && <Icon />}
              {label}
              {label === "Następny projekt" && <Icon />}
            </span>
            <span className="mt-2 block text-xl font-semibold tracking-tight group-hover:text-accent">{p.title}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
