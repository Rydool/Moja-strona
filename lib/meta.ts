import type { Metadata } from "next";
import { getCertificate, getProject } from "./content";
import { dict, localePath, ogLocale, type Locale } from "./i18n";
import { defaultOgImage } from "./site";

/** Adres kanoniczny i odpowiedniki językowe (hreflang) dla polskiej ścieżki. */
export function alternates(plPath: string, lang: Locale): Metadata["alternates"] {
  return {
    canonical: localePath(plPath, lang),
    languages: { pl: plPath, en: localePath(plPath, "en"), "x-default": plPath },
  };
}

export function pageMetadata(opts: {
  plPath: string;
  lang: Locale;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: alternates(opts.plPath, opts.lang),
    openGraph: {
      title: `${opts.title} · Kacper Zboch`,
      description: opts.description,
      type: opts.type ?? "website",
      locale: ogLocale[opts.lang],
      images: [opts.image ?? defaultOgImage],
    },
  };
}

export function projectMetadata(slug: string, lang: Locale): Metadata {
  const project = getProject(slug, lang);
  if (!project) return {};
  return pageMetadata({
    plPath: `/portfolio/${slug}`,
    lang,
    title: project.title,
    description: project.summary,
    type: "article",
    // Podgląd linku w JPG (LinkedIn i Messenger nie zawsze obsługują WebP).
    image: project.cover ? project.cover.src.replace(/\.webp$/, ".jpg") : undefined,
  });
}

export function certificateMetadata(slug: string, lang: Locale): Metadata {
  const cert = getCertificate(slug, lang);
  if (!cert) return {};
  return pageMetadata({
    plPath: `/certyfikaty/${slug}`,
    lang,
    title: `${dict[lang].certs.certificate} ${cert.title}`,
    description: cert.description,
  });
}
