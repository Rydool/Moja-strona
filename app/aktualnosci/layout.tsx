import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aktualności",
  description: "Zawody, postępy w projektach i inne wydarzenia.",
  openGraph: {
    title: "Aktualności · Kacper Zboch",
    description: "Zawody, postępy w projektach i inne wydarzenia.",
    locale: "pl_PL",
    type: "website",
    images: ["/news/japan1.jpg"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
