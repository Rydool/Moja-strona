/** Treści w wybranym języku: polskie dane + angielskie teksty z data/en.ts, linki wewnętrzne przepisane na /en. */
import { certificates, type Certificate } from "../data/certificates";
import {
  certificatesEn,
  educationEn,
  experienceEn,
  postsEn,
  projectsEn,
  skillsEn,
} from "../data/en";
import { posts, type NewsPost } from "../data/posts";
import { education, experience, skills } from "../data/profile";
import { projects, type Project } from "../data/projects";
import { localePath, type Locale } from "./i18n";

function localizeProject(p: Project, lang: Locale): Project {
  if (lang === "pl") return p;
  const t = projectsEn[p.slug] ?? {};
  return {
    ...p,
    title: t.title ?? p.title,
    summary: t.summary ?? p.summary,
    status: t.status ?? p.status,
    tags: t.tags ?? p.tags,
    cover: p.cover && { ...p.cover, alt: t.coverAlt ?? p.cover.alt },
    highlights: t.highlights ?? p.highlights,
    specs: t.specs ?? p.specs,
    pillars: t.pillars ?? p.pillars,
    sections: p.sections?.map((s, i) => {
      const st = t.sections?.[i] ?? {};
      return {
        ...s,
        title: st.title ?? s.title,
        paragraphs: st.paragraphs ?? s.paragraphs,
        bullets: st.bullets ?? s.bullets,
        figures: s.figures?.map((f, j) => {
          const ft = st.figures?.[j] ?? {};
          return {
            ...f,
            alt: ft.alt ?? f.alt,
            caption: ft.caption ?? f.caption,
            hrefLabel: ft.hrefLabel ?? f.hrefLabel,
            href: f.href && localePath(f.href, lang),
          };
        }),
      };
    }),
    links: p.links?.map((l, i) => ({
      ...l,
      label: t.links?.[i]?.label ?? l.label,
      href: l.external ? l.href : localePath(l.href, lang),
    })),
  };
}

export function getProjects(lang: Locale): Project[] {
  return projects.map((p) => localizeProject(p, lang));
}

export function getProject(slug: string, lang: Locale): Project | undefined {
  const p = projects.find((x) => x.slug === slug);
  return p && localizeProject(p, lang);
}

export function getPosts(lang: Locale): NewsPost[] {
  if (lang === "pl") return posts;
  return posts.map((p) => ({ ...p, ...(postsEn[p.id] ?? {}) }));
}

function localizeCert(c: Certificate, lang: Locale): Certificate {
  return lang === "pl" ? c : { ...c, ...(certificatesEn[c.slug] ?? {}) };
}

export function getCertificates(lang: Locale): Certificate[] {
  return certificates.map((c) => localizeCert(c, lang));
}

export function getCertificate(slug: string, lang: Locale): Certificate | undefined {
  const c = certificates.find((x) => x.slug === slug);
  return c && localizeCert(c, lang);
}

export function getProfile(lang: Locale) {
  if (lang === "pl") return { experience, education, skills };
  return {
    experience: experience.map((e, i) => ({ ...e, ...(experienceEn[i] ?? {}) })),
    education: educationEn,
    skills: skillsEn,
  };
}
