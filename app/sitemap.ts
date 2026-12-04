import type { MetadataRoute } from "next";
import { certificates } from "../data/certificates";
import { projects } from "../data/projects";
import { siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("/", 1),
    page("/portfolio", 0.9),
    ...projects.map((p) => page(`/portfolio/${p.slug}`, 0.8)),
    page("/aktualnosci", 0.6),
    page("/certyfikaty", 0.5),
    ...certificates.filter((c) => !c.placeholder).map((c) => page(`/certyfikaty/${c.slug}`, 0.4)),
  ];
}
