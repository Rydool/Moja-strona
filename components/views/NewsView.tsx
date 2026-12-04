"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { NewsPost } from "../../data/posts";
import { dict, localePath, type Locale } from "../../lib/i18n";
import { BackLink, SectionHeading } from "../ui";
import VideoPlayer from "../videoplayer";

type SortMode = "newest" | "oldest";

export default function NewsView({ lang, posts: rawPosts }: { lang: Locale; posts: NewsPost[] }) {
  const t = dict[lang].news;
  const [activeId, setActiveId] = useState<number | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("newest");

  const posts = useMemo(
    () =>
      [...rawPosts].sort((a, b) => {
        const d = new Date(b.date).getTime() - new Date(a.date).getTime();
        return sortMode === "newest" ? d : -d;
      }),
    [sortMode, rawPosts]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(Number(entry.target.id));
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    posts.forEach((post) => {
      const el = document.getElementById(String(post.id));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [posts]);

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-28">
      <BackLink href={localePath("/", lang)} label={t.back} />
      <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          lead={t.description}
          className="mb-0"
        />
        {posts.length > 0 && (
        <div className="inline-flex rounded-lg border border-line bg-card p-1 text-sm">
          {(["newest", "oldest"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setSortMode(m)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                sortMode === m ? "bg-foreground text-white" : "text-muted hover:text-foreground"
              }`}
            >
              {m === "newest" ? t.newest : t.oldest}
            </button>
          ))}
        </div>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-card p-10 text-center">
          <p className="text-lg font-medium">{t.empty}</p>
          <p className="mt-2 text-muted">{t.emptyLead}</p>
        </div>
      ) : (
      <div className="mt-12 grid gap-12 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">{t.toc}</p>
            <ul className="mt-4 space-y-1 border-l border-line">
              {posts.map((post) => (
                <li key={post.id}>
                  <a
                    href={`#${post.id}`}
                    className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                      activeId === post.id
                        ? "border-accent font-medium text-foreground"
                        : "border-transparent text-muted hover:text-foreground"
                    }`}
                  >
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-10">
          {posts.map((post) => (
            <NewsArticle key={post.id} post={post} lang={lang} />
          ))}
        </div>
      </div>
      )}
    </main>
  );
}

function NewsArticle({ post, lang }: { post: NewsPost; lang: Locale }) {
  const t = dict[lang].news;
  return (
    <article
      id={String(post.id)}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-card"
    >
      {post.images && post.images.length > 0 && (
        <ImageGallery images={post.images} title={post.title} lang={lang} />
      )}
      <div className="p-6 md:p-10">
        <p className="font-mono text-xs text-subtle">
          {new Date(post.date).toLocaleDateString(t.dateLocale, {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{post.title}</h2>
        <div
          className="post-content mt-5 whitespace-pre-line text-lg leading-relaxed text-muted"
          dangerouslySetInnerHTML={{ __html: post.content.trim() }}
        />
        {post.video && (
          <div className="mt-6">
            <VideoPlayer url={post.video} />
          </div>
        )}
      </div>
    </article>
  );
}

function ImageGallery({ images, title, lang }: { images: string[]; title: string; lang: Locale }) {
  const t = dict[lang].news;
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="relative bg-slate-950">
      <div className="relative aspect-[16/10]">
        <Image
          src={images[index]}
          alt={`${title} — ${t.photo} ${index + 1}`}
          fill
          sizes="(min-width: 1024px) 860px, 100vw"
          className="object-contain"
        />
      </div>
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label={t.prevPhoto}
            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-foreground shadow hover:bg-white"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={t.nextPhoto}
            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-foreground shadow hover:bg-white"
          >
            <FiChevronRight />
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t.photo} ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
