import Image from "next/image";
import Link from "next/link";
import type { GalleryImage } from "../data/projects";
import { FiArrowLeft } from "react-icons/fi";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className = "",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={`mb-10 max-w-2xl ${className}`}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
    >
      <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
      {label}
    </Link>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}) {
  const cls =
    variant === "primary"
      ? "bg-foreground text-white hover:bg-accent"
      : "border border-line bg-card text-foreground hover:border-foreground";
  const className = `inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors ${cls}`;

  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Zaślepka dla projektów, które nie mają jeszcze zdjęć. */
export function CoverPlaceholder({ title, label = "Zdjęcia wkrótce" }: { title: string; label?: string }) {
  return (
    <div className="bg-grid relative flex h-full w-full items-center justify-center bg-slate-100">
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          {label}
        </p>
        <p className="mt-2 text-lg font-semibold text-slate-400">{title}</p>
      </div>
    </div>
  );
}

/**
 * Okładka projektu w jednolitej ciemnej ramce: zdjęcia pełnoformatowe wypełniają
 * wnętrze, rendery na własnym tle są wyśrodkowane na tym tle.
 */
export function CoverMedia({
  cover,
  title,
  sizes,
  className = "",
  placeholderLabel,
  priority,
  children,
}: {
  cover?: GalleryImage;
  title: string;
  sizes: string;
  className?: string;
  placeholderLabel?: string;
  priority?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`bg-grid-dark relative overflow-hidden ${className}`}>
      <div
        className="absolute inset-3 overflow-hidden rounded-xl ring-1 ring-white/10 md:inset-4"
        style={{ background: cover?.wide ? undefined : cover?.bg ?? (cover ? "#000" : undefined) }}
      >
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority={priority}
            sizes={sizes}
            className={`transition-transform duration-700 group-hover:scale-[1.03] ${
              cover.wide ? "object-cover" : "object-contain p-4 md:p-6"
            }`}
          />
        ) : (
          <CoverPlaceholder title={title} label={placeholderLabel} />
        )}
      </div>
      {children}
    </div>
  );
}
