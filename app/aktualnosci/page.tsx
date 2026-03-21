"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { posts as rawPosts, NewsPost } from "../../data/posts";
import VideoPlayer from "../../components/videoplayer";

/* ----------------------------- */
/*   CUSTOM DROPDOWN SORTOWANIA  */
/* ----------------------------- */

function SortDropdown({
  sortMode,
  setSortMode,
}: {
  sortMode: "newest" | "oldest";
  setSortMode: (v: "newest" | "oldest") => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  return (
    <div
      className="relative inline-block text-left"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-800 hover:bg-gray-50 flex items-center gap-2"
      >
        {sortMode === "newest" ? "Najnowsze" : "Najstarsze"}
        <span className="text-gray-500">▼</span>
      </button>

      {open && (
        <div className="absolute mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 animate-fadeIn">
          <button
            onClick={() => {
              setSortMode("newest");
              setOpen(false);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-800"
          >
            Najnowsze
          </button>

          <button
            onClick={() => {
              setSortMode("oldest");
              setOpen(false);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-800"
          >
            Najstarsze
          </button>
        </div>
      )}
    </div>
  );
}

/* ----------------------------- */
/*   STRONA GŁÓWNA AKTUALNOŚCI   */
/* ----------------------------- */

export default function AktualnosciPage() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const [sortMode, setSortMode] = useState<"newest" | "oldest">("newest");

  const posts = [...rawPosts].sort((a, b) => {
    if (sortMode === "newest") {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(Number(entry.target.id));
        });
      },
      { threshold: 0.5 }
    );

    posts.forEach((post) => {
      const el = document.getElementById(String(post.id));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [posts]);

  return (
    <>
      <Navbar />

      <main className="pt-24 max-w-6xl mx-auto p-4 flex gap-10 justify-center">

        {/* LEWY SPIS TREŚCI */}
        <aside
          className="
            hidden lg:block
            fixed left-0 top-24
            w-64
            h-fit
            bg-white p-4 rounded-r-xl shadow
            z-40
          "
        >
          <h3 className="text-xl font-bold mb-4 text-gray-900">Spis treści</h3>

          <ul className="space-y-3">
            {posts.map((post) => (
              <li key={post.id}>
                <a
                  href={`#${post.id}`}
                  className={`block transition ${
                    activeId === post.id
                      ? "text-gray-900 font-bold"
                      : "text-gray-700 hover:text-gray-800"
                  }`}
                >
                  {post.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* GŁÓWNA ZAWARTOŚĆ */}
        <div className="flex-1 max-w-3xl mx-auto space-y-16">

          <h1 className="text-4xl font-bold text-gray-800 text-center mb-6">
            Aktualności
          </h1>

          <div className="flex justify-center mb-6">
            <SortDropdown sortMode={sortMode} setSortMode={setSortMode} />
          </div>

          {posts.map((post) => (
            <div key={post.id} className="w-full text-left">
              <NewsArticle post={post} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

/* ----------------------------- */
/*   KOMPONENT POJEDYNCZEGO POSTA */
/* ----------------------------- */

function NewsArticle({ post }: { post: NewsPost }) {
  return (
    <article
      id={String(post.id)}
      className="bg-white shadow-md rounded-xl p-8 space-y-4 border border-gray-200 scroll-mt-24 max-w-4xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-gray-800 text-center">
        {post.title}
      </h2>

      <p className="text-sm text-gray-500 text-center">
        {new Date(post.date).toLocaleDateString("pl-PL")}
      </p>

      <div
        className="text-gray-700 leading-relaxed text-center whitespace-pre-line"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {post.images && post.images.length > 0 && (
        <ImageGallery images={post.images} />
      )}

      {post.video && (
        <div className="mt-4">
          <VideoPlayer url={post.video} />
        </div>
      )}
    </article>
  );
}

/* ----------------------------- */
/*   GALERIA ZDJĘĆ (SLIDER)      */
/* ----------------------------- */

function ImageGallery({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="relative w-full mt-2">

      <img
        src={images[index]}
        className="rounded-lg shadow w-full mx-auto max-h-[80vh] object-contain"
        alt="Galeria zdjęć"
      />

      {/* STRZAŁKI ZAWSZE WIDOCZNE */}
      <button
        onClick={prev}
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 hover:bg-white text-black px-3 py-1 rounded-full shadow"
      >
        ‹
      </button>

      <button
        onClick={next}
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 hover:bg-white text-black px-3 py-1 rounded-full shadow"
      >
        ›
      </button>

      <div className="flex justify-center gap-2 mt-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-gray-900" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
