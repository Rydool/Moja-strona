"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { localeFromPath } from "../lib/i18n";

/** Ustawia <html lang> zgodnie z wersją językową strony (polska pod „/”, angielska pod „/en”). */
export default function HtmlLang() {
  const lang = localeFromPath(usePathname() ?? "/");
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
