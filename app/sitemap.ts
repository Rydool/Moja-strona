import type { MetadataRoute } from "next";
import { certificates } from "../data/certificates";
import { projects } from "../data/projects";
import { localePath } from "../lib/i18n";
import { siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const one = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: { pl: `${siteUrl}${path}`, en: `${siteUrl}${localePath(path, "en")}` },
    },
  });
  // Każda strona w obu wersjach językowych.
  const page = (path: string, priority: number): MetadataRoute.Sitemap => [
    one(path, priority),
    { ...one(path, priority), url: `${siteUrl}${localePath(path, "en")}` },
  ];
  return [
    ...page("/", 1),
    ...page("/portfolio", 0.9),
    ...projects.flatMap((p) => page(`/portfolio/${p.slug}`, 0.8)),
    ...page("/aktualnosci", 0.6),
    ...page("/certyfikaty", 0.5),
    ...certificates.filter((c) => !c.placeholder).flatMap((c) => page(`/certyfikaty/${c.slug}`, 0.4)),
  ];
}
