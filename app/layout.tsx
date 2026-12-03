import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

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
    images: ["/projekty/ramie-robotyczne/render.jpg"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
