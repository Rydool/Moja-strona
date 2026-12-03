"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ArmViewer = dynamic(() => import("./ArmViewer"), {
  ssr: false,
  loading: () => <Placeholder text="Ładowanie sceny 3D…" />,
});

function Placeholder({ text }: { text: string }) {
  return (
    <div className="bg-grid grid h-full w-full place-items-center bg-slate-900 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
      {text}
    </div>
  );
}

/** Ładuje scenę 3D (three.js) dopiero, gdy sekcja zbliża się do widoku. */
export default function ArmViewerLoader({ fallbackSrc }: { fallbackSrc: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative h-[460px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl shadow-slate-300/40 sm:h-[560px] lg:h-[620px]"
    >
      {near ? <ArmViewer fallbackSrc={fallbackSrc} /> : <Placeholder text="Podgląd 3D" />}
    </div>
  );
}
