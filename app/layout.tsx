import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import ScrollReveal from "../components/ScrollReveal";
import BackToTop from "../components/BackToTop";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HtmlLang from "../components/HtmlLang";
import "./globals.css";
import { defaultOgImage, siteUrl } from "../lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});
const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kacper Zboch — Automatyka i Robotyka",
    template: "%s · Kacper Zboch",
  },
  description:
    "Portfolio Kacpra Zbocha — student Automatyki i Robotyki na Politechnice Rzeszowskiej. Projekty z robotyki i mechatroniki, doświadczenie w prefabrykacji szaf sterowniczych.",
  openGraph: {
    title: "Kacper Zboch — Automatyka i Robotyka",
    description:
      "Projekty z robotyki i mechatroniki, doświadczenie zawodowe i certyfikaty.",
    locale: "pl_PL",
    type: "website",
    images: [defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <HtmlLang />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollReveal />
        <BackToTop />
      </body>
    </html>
  );
}
