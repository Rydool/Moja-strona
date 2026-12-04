"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { dict, localeFromPath } from "../lib/i18n";

export default function BackToTop() {
  const label = dict[localeFromPath(usePathname() ?? "/")].nav.toTop;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-foreground shadow-lg shadow-slate-300/50 transition-all hover:border-accent hover:text-accent ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <FiArrowUp />
    </button>
  );
}
