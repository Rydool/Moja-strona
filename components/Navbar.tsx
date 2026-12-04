"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dict, localeFromPath, localePath, switchPath } from "../lib/i18n";

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const lang = localeFromPath(pathname);
  const t = dict[lang].nav;
  const lp = (p: string) => localePath(p, lang);
  const links = [
    { href: lp("/#about"), label: t.about },
    { href: lp("/#experience"), label: t.experience },
    { href: lp("/#skills"), label: t.skills },
    { href: lp("/#projects"), label: t.projects },
    { href: lp("/#certificates"), label: t.certificates },
    { href: lp("/aktualnosci"), label: t.news },
  ];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langSwitch = (
    <Link
      href={switchPath(pathname)}
      hrefLang={lang === "pl" ? "en" : "pl"}
      aria-label={t.switchLabel}
      title={t.switchLabel}
      onClick={() => setOpen(false)}
      className="rounded-md border border-line px-2.5 py-1.5 font-mono text-xs font-medium text-muted transition-colors hover:border-foreground hover:text-foreground"
    >
      {t.switchTo}
    </Link>
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? "border-b border-line bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link
          href={lp("/")}
          className="flex items-center gap-2 font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground font-mono text-xs text-white">
            KZ
          </span>
          <span>Kacper Zboch</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-black/5 hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={lp("/#contact")}
            className="ml-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent"
          >
            {t.contact}
          </Link>
          <span className="ml-2">{langSwitch}</span>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
        {langSwitch}

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md hover:bg-black/5 lg:hidden"
          aria-label={open ? t.closeMenu : t.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-foreground transition-transform ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-foreground transition-transform ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-background px-5 pb-6 pt-2 lg:hidden">
          {[...links, { href: lp("/#contact"), label: t.contact }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-base text-foreground last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
