"use client";

import { usePathname } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { ButtonLink } from "../components/ui";
import { dict, localeFromPath, localePath } from "../lib/i18n";

export default function NotFound() {
  const lang = localeFromPath(usePathname() ?? "/");
  const t = dict[lang].notFound;
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-5 pb-24 pt-32">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{t.eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{t.title}</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t.lead}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={localePath("/portfolio", lang)}>
          {t.projects} <FiArrowRight />
        </ButtonLink>
        <ButtonLink href={localePath("/", lang)} variant="secondary">
          {t.home}
        </ButtonLink>
      </div>
    </main>
  );
}
