"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Monogram from "./Monogram";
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

  const isHome = pathname === "/" || pathname === "/en";
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = ["about", "experience", "skills", "projects", "certificates"];
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (!isHome) return setActive(null);
      let cur: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      }
      const contact = document.getElementById("contact");
      if (contact && contact.getBoundingClientRect().top < window.innerHeight * 0.6) cur = null;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const isActive = (href: string) => {
    if (href.includes("#")) return isHome && active === href.split("#")[1];
    return pathname === href || pathname.startsWith(href + "/");
  };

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
          <Monogram />
          <span>Kacper Zboch</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "true" : undefined}
              className={`relative rounded-md px-3 py-2 text-sm transition-colors hover:bg-black/5 hover:text-foreground ${
                isActive(l.href) ? "text-foreground" : "text-muted"
              }`}
            >
              {l.label}
              <span
                className={`absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent transition-transform duration-300 ${
                  isActive(l.href) ? "scale-x-100" : "scale-x-0"
                }`}
              />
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
