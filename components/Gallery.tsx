"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import type { GalleryImage } from "../data/projects";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (d: number) =>
      setActive((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((img, i) => (
          <figure key={img.src} className={i === 0 ? "sm:col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group relative block w-full overflow-hidden rounded-xl border border-line bg-[#14161b]"
              aria-label={`Powiększ: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes={i === 0 ? "(min-width: 1024px) 896px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                className={`w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                  i === 0 ? "h-auto" : "aspect-[4/3] object-contain"
                }`}
              />
            </button>
            {img.caption && (
              <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            aria-label="Zamknij"
          >
            <FiX />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
                aria-label="Poprzednie zdjęcie"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
                aria-label="Następne zdjęcie"
              >
                <FiChevronRight />
              </button>
            </>
          )}
          <figure className="max-h-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[active].src}
              alt={images[active].alt}
              width={images[active].width}
              height={images[active].height}
              sizes="100vw"
              className="max-h-[82vh] w-auto rounded-lg object-contain"
            />
            {images[active].caption && (
              <figcaption className="mt-3 text-center text-sm text-slate-300">
                {images[active].caption}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </>
  );
}
