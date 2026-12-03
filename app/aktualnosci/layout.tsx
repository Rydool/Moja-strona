import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aktualności",
  description: "Zawody, postępy w projektach i inne wydarzenia.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
