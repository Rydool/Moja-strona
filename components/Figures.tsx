"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import type { GalleryImage } from "../data/projects";
import { dict, type Locale } from "../lib/i18n";

/** Duże zdjęcia wkomponowane w opis sekcji; kliknięcie powiększa. */
export default function Figures({ images, lang = "pl" }: { images: GalleryImage[]; lang?: Locale }) {
  const t = dict[lang].figures;
  const [active, setActive] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <>
      <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
        {images.map((img) => (
          <figure key={img.src} className={img.wide ? "md:col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setActive(img)}
              className="group block w-full overflow-hidden rounded-2xl border border-line bg-[#14161b]"
              aria-label={`${t.zoom}: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes={img.wide ? "(min-width: 1536px) 1000px, (min-width: 1024px) 70vw, 100vw" : "(min-width: 1024px) 35vw, 100vw"}
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </button>
            {(img.caption || img.href) && (
              <figcaption className="mt-3 text-[15px] leading-relaxed text-muted">
                {img.caption}
                {img.href && (
                  <Link
                    href={img.href}
                    className="ml-1 inline-flex items-center gap-1 font-medium text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                  >
                    {img.hrefLabel ?? t.more} <FiArrowUpRight />
                  </Link>
                )}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label={t.close}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-xl text-white hover:bg-white/20"
          >
            <FiX />
          </button>
          <Image
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            sizes="100vw"
            className="max-h-[90vh] w-auto max-w-[96vw] rounded-lg object-contain"
          />
        </div>
      )}
    </>
  );
}
