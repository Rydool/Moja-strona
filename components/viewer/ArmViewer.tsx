"use client";

import { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay, FiRotateCw } from "react-icons/fi";
import { dict, type Locale } from "../../lib/i18n";
import { ArmScene, type ViewName, type ViewerStatus } from "./armScene";

const VIEW_IDS: ViewName[] = ["main", "top", "close"];

const btn =
  "inline-flex h-8 items-center gap-1.5 rounded-md border border-white/15 bg-slate-900/70 px-2.5 text-xs font-medium text-slate-100 backdrop-blur transition-colors hover:border-orange-400 hover:text-white";
const btnOn = "!border-orange-400 !bg-orange-500/20";

function webglSupported() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function ArmViewer({ fallbackSrc, lang = "pl" }: { fallbackSrc: string; lang?: Locale }) {
  const t = dict[lang].viewer;
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<ArmScene | null>(null);
  const [status, setStatus] = useState<ViewerStatus | null>(null);
  const [failed] = useState(() => !webglSupported());
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [auto, setAuto] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [view, setView] = useState<ViewName>("main");

  useEffect(() => {
    const host = hostRef.current;
    if (!host || failed) return;
    const scene = new ArmScene(host);
    scene.onStatus = setStatus;
    sceneRef.current = scene;
    if (process.env.NODE_ENV !== "production") (window as unknown as { __arm?: ArmScene }).__arm = scene;
    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, [failed]);

  if (failed) {
    return (
      <div className="grid h-full place-items-center bg-slate-900 p-6 text-center text-sm text-slate-300">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fallbackSrc} alt={t.fallbackAlt} className="mx-auto mb-4 h-48 object-contain" />
          {t.noWebgl}
        </div>
      </div>
    );
  }

  const phase =
    status === null
      ? t.starting
      : `${status.mode === "load" ? t.load : t.unload} · ${t.block} ${status.n}/${status.total}`;

  return (
    <div className="relative h-full w-full select-none">
      <div ref={hostRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />

      {/* Stan programu */}
      <div className="pointer-events-none absolute left-3 top-3 rounded-lg border border-white/10 bg-slate-950/70 px-3 py-2 backdrop-blur">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">{t.program}</p>
        <p className="mt-0.5 text-sm font-medium text-white">{phase}</p>
        <p className="font-mono text-[11px] text-slate-400">
          {t.cycles}: {status?.cycles ?? 0} · {t.gripper}: {status ? (status.grip === "otwarty" ? t.open : t.closed) : "—"}
        </p>
      </div>

      {/* Sterowanie widokiem */}
      <div className="absolute right-3 top-3 flex flex-wrap justify-end gap-1.5">
        <button
          type="button"
          className={btn}
          aria-label={playing ? t.pauseLabel : t.resumeLabel}
          onClick={() => {
            const v = !playing;
            setPlaying(v);
            sceneRef.current?.setPlaying(v);
          }}
        >
          {playing ? <FiPause /> : <FiPlay />}
          {playing ? t.pause : t.start}
        </button>
        {[1, 2, 4].map((s) => (
          <button
            key={s}
            type="button"
            className={`${btn} ${speed === s ? btnOn : ""}`}
            aria-pressed={speed === s}
            onClick={() => {
              setSpeed(s);
              sceneRef.current?.setSpeed(s);
            }}
          >
            {s}×
          </button>
        ))}
        <button
          type="button"
          className={`${btn} ${auto ? btnOn : ""}`}
          aria-pressed={auto}
          onClick={() => {
            const v = !auto;
            setAuto(v);
            sceneRef.current?.setAutoRotate(v);
          }}
        >
          <FiRotateCw /> {t.autoRotate}
        </button>
      </div>

      {/* Widoki + odczyt przegubów */}
      <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2">
        <div className="flex gap-1.5">
          {VIEW_IDS.map((id) => ({ id, label: t.views[id] })).map((v) => (
            <button
              key={v.id}
              type="button"
              className={`${btn} ${view === v.id ? btnOn : ""}`}
              onClick={() => {
                setView(v.id);
                setAuto(false);
                sceneRef.current?.setView(v.id);
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div className="pointer-events-none hidden rounded-lg border border-white/10 bg-slate-950/70 px-3 py-2 font-mono text-[11px] text-slate-300 backdrop-blur sm:block">
          {(status?.q ?? [0, 0, -90, 0, 0, 0]).map((v, i) => (
            <span key={i} className="mr-3 last:mr-0">
              <span className="text-slate-500">A{i + 1}</span> {v.toFixed(1).padStart(6, " ")}°
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
