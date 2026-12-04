import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiAward, FiDownload } from "react-icons/fi";
import ProjectCard from "../components/ProjectCard";
import { ButtonLink, SectionHeading, Tag } from "../components/ui";
import { contact, education, experience, skills, type TimelineItem } from "../data/profile";
import { projects } from "../data/projects";
import { certificates } from "../data/certificates";

const facts = [
  { label: "Doświadczenie", value: "Prefabrykacja szaf sterowniczych — Dec Poland Tekpro" },
  { label: "Zawody", value: "4. miejsce — Tottori Rover Challenge 2026, Legendary Rover" },
  { label: "Kwalifikacje", value: "ELM.03 · ELM.06" },
];

export default function Home() {
  const [flagship, ...otherProjects] = projects.slice(0, 4);
  const listedCerts = certificates.filter((c) => !c.placeholder);

  return (
    <main>
      {/* HERO */}
      <section className="bg-grid relative overflow-hidden border-b border-line pt-16">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.25fr_1fr] md:py-28">
          <div className="fade-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Automatyka i Robotyka · Politechnika Rzeszowska
            </p>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight md:text-6xl">
              Kacper Zboch
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              Projektuję i buduję urządzenia mechatroniczne — od modelu CAD, przez
              dobór komponentów i elektronikę, aż po oprogramowanie i działający
              prototyp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/#projects">
                Zobacz projekty <FiArrowRight />
              </ButtonLink>
              <ButtonLink href="/#contact" variant="secondary">
                Kontakt
              </ButtonLink>
              <ButtonLink href={contact.cv} variant="secondary" external>
                <FiDownload /> Pobierz CV
              </ButtonLink>
            </div>

            <dl className="mt-12 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-subtle">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-snug text-foreground">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="fade-in relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 -z-10 rounded-3xl border border-line bg-card/60" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl shadow-slate-300/50">
              <Image
                src="/me.webp"
                alt="Kacper Zboch"
                fill
                priority
                sizes="(min-width: 768px) 384px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* O MNIE */}
      <section id="about" className="scroll-mt-16 mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow="O mnie" title="Mechanika, elektronika i kod w jednym" className="mb-0" />
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Jestem studentem <strong className="text-foreground">3. roku (5. semestru)</strong>{" "}
              Automatyki i Robotyki na Politechnice Rzeszowskiej. Od kilku lat rozwijam się w
              kierunku mechatroniki, automatyki przemysłowej oraz projektowania systemów
              sterowania.
            </p>
            <p>
              Projektuję i buduję urządzenia mechatroniczne — od koncepcji i modelu CAD, przez
              dobór komponentów, aż po wykonanie prototypu i testy funkcjonalne. Interesuje mnie
              praktyczne łączenie mechaniki, elektroniki i programowania.
            </p>
            <p>
              Doświadczenie zdobywam zarówno w pracy zawodowej, jak i w projektach realizowanych
              samodzielnie. Lubię tworzyć rozwiązania, które realnie działają — niezależnie od
              tego, czy jest to ramię robotyczne, frezarka CNC, czy moduł automatyki
              wykorzystywany w zawodach robotycznych.
            </p>
          </div>
        </div>
      </section>

      {/* DOŚWIADCZENIE + EDUKACJA */}
      <section id="experience" className="scroll-mt-16 border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 py-24 lg:grid-cols-[1.4fr_1fr]">
          <div id="career" className="scroll-mt-24">
            <SectionHeading eyebrow="Doświadczenie" title="Ścieżka zawodowa" />
            <Timeline items={experience} />
          </div>
          <div id="education" className="scroll-mt-24">
            <SectionHeading eyebrow="Edukacja" title="Wykształcenie" />
            <Timeline items={education} />
          </div>
        </div>
      </section>

      {/* UMIEJĘTNOŚCI */}
      <section id="skills" className="scroll-mt-16 mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Umiejętności" title="Z czym pracuję" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <div key={group.title} className="rounded-2xl border border-line bg-card p-6">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-2 font-semibold tracking-tight">{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJEKTY */}
      <section id="projects" className="scroll-mt-16 border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Projekty"
              title="Wybrane realizacje"
              lead="Projekty, które zaprojektowałem i zbudowałem — od konstrukcji mechanicznej po oprogramowanie sterujące."
              className="mb-0"
            />
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium hover:text-accent"
            >
              Pełne portfolio
              <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Projekt flagowy */}
          <Link
            href={`/portfolio/${flagship.slug}`}
            className="group mt-10 grid overflow-hidden rounded-2xl border border-line bg-background transition-all hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60 md:grid-cols-2"
          >
            <div className={`relative aspect-square md:aspect-auto md:min-h-[460px] ${flagship.cover ? "bg-black" : "bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#eef0f3_55%,#dfe3e8_100%)]"}`}
        style={flagship.cover?.bg ? { background: flagship.cover.bg } : undefined}>
              {flagship.cover && (
                <Image
                  src={flagship.cover.src}
                  alt={flagship.cover.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-contain p-8 transition-transform duration-700 group-hover:scale-[1.03]"
                />
              )}
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Projekt flagowy · {flagship.status}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">{flagship.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{flagship.summary}</p>
              {flagship.highlights && (
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
                  {flagship.highlights.map((h) => (
                    <div key={h.label}>
                      <dt className="text-xl font-semibold tracking-tight">{h.value}</dt>
                      <dd className="text-sm text-muted">{h.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="mt-8 flex flex-wrap gap-1.5">
                {flagship.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium group-hover:text-accent">
                Szczegóły projektu <FiArrowUpRight />
              </span>
            </div>
          </Link>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {otherProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CERTYFIKATY */}
      <section id="certificates" className="scroll-mt-16 mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Certyfikaty"
            title="Kwalifikacje i uprawnienia"
            className="mb-0"
          />
          <Link
            href="/certyfikaty"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium hover:text-accent"
          >
            Wszystkie certyfikaty
            <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listedCerts.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/certyfikaty/${c.slug}`}
                className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-lg text-accent">
                  <FiAward />
                </span>
                <span>
                  <span className="block font-semibold tracking-tight">{c.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{c.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

    </main>
  );
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative space-y-10 border-l border-line pl-8">
      {items.map((item, i) => (
        <li key={`${item.org}-${item.period}`} className="relative">
          <span
            className={`absolute -left-[37px] top-1.5 h-[9px] w-[9px] rounded-full ring-4 ring-card ${
              i === 0 ? "bg-accent" : "bg-slate-300"
            }`}
          />
          <p className="font-mono text-xs text-subtle">
            {item.period}
            {item.duration && ` · ${item.duration}`}
          </p>
          <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{item.role}</h3>
          <p className="text-sm font-medium text-muted">{item.org}</p>
          <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
