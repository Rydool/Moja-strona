"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Sekcje i elementy z [data-reveal] pojawiają się płynnie, gdy wjeżdżają na ekran. */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main section:not(.no-reveal), [data-reveal]"),
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
