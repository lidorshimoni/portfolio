"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Hero model rotator - approved behavior from the facelift demo (HeroRotator,
 * spec File gen 20 shown Oct 25): auto-advance every 5s, pause on hover /
 * touch / focus (resume after 12s idle), Prev/Next + per-model buttons,
 * per-model link to Lidor's related project, no auto-switch for reduced
 * motion.
 *
 * Visuals are pre-rendered turntable loops of third-party 3D models used as
 * stand-ins. Per Lidor (Oct 25): no detailed creator caption under the
 * render - each slide just links to his related project. Full attribution
 * (creator, source, license, stand-in notes) lives on /credits/, linked from
 * the footer, satisfying CC BY 4.0 / Apache-2.0 notice requirements.
 */
type Slide = {
  id: string;
  exe: string;
  label: string;
  src: string;
  poster: string;
  projectHref: string;
  projectLinkLabel: string;
  alt: string;
};

const SLIDES: Slide[] = [
  {
    id: "arm", exe: "SO101_ARM.EXE", label: "SO-101 ARM",
    src: "/assets/models/so101-loop.webp",
    poster: "/assets/models/posters/so101.webp",
    projectHref: "/projects/sys_39/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "SO-101 robot arm pick and place loop",
  },
  {
    id: "plane", exe: "SPITFIRE.EXE", label: "RC PLANE (SPITFIRE)",
    src: "/assets/models/plane-loop.webp",
    poster: "/assets/models/posters/plane.webp",
    projectHref: "/projects/sys_48/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "Spitfire fighter turntable",
  },
  {
    id: "printer", exe: "ENDER3PRO.EXE", label: "3D PRINTER",
    src: "/assets/models/printer-loop.webp",
    poster: "/assets/models/posters/printer.webp",
    projectHref: "/projects/sys_10/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "Creality Ender 3 Pro 3D printer turntable",
  },
  {
    id: "engine", exe: "V8_ENGINE.EXE", label: "V8 ENGINE",
    src: "/assets/models/engine-loop.webp",
    poster: "/assets/models/posters/engine.webp",
    projectHref: "/projects/",
    projectLinkLabel: "VIEW_ALL_PROJECTS",
    alt: "V8 engine with moving parts, turntable",
  },
  {
    id: "scope", exe: "TELESCOPE.EXE", label: "TELESCOPE",
    src: "/assets/models/scope-loop.webp",
    poster: "/assets/models/posters/scope.webp",
    projectHref: "/projects/sys_06/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "Reflector telescope on a tripod turntable",
  },
  {
    id: "tesla", exe: "TESLA_COIL.EXE", label: "TESLA COIL",
    src: "/assets/models/tesla-loop.webp",
    poster: "/assets/models/posters/tesla.webp",
    projectHref: "/projects/sys_24/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "Tesla coil with animated arcs turntable",
  },
  {
    id: "crt", exe: "CRT_SCOPE.EXE", label: "CRT VECTOR SCOPE",
    src: "/assets/models/crt-loop.webp",
    poster: "/assets/models/posters/crt.webp",
    projectHref: "/projects/sys_27/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "CRT TV showing a green vector trace turntable",
  },
  {
    id: "hackrf", exe: "HACKRF.EXE", label: "HACKRF + HELICAL",
    src: "/assets/models/hackrf-loop.webp",
    poster: "/assets/models/posters/hackrf.webp",
    projectHref: "/projects/sys_07/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "HackRF One with a helical antenna turntable",
  },
  {
    id: "drone", exe: "FPV_DRONE.EXE", label: "FPV DRONE",
    src: "/assets/models/drone-loop.webp",
    poster: "/assets/models/posters/drone.webp",
    projectHref: "/projects/sys_17/",
    projectLinkLabel: "VIEW_PROJECT",
    alt: "FPV racing drone turntable",
  },
];

const ADVANCE_MS = 5000;
const RESUME_MS = 12000;

export function HeroRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState(SLIDES[0].id);
  // Multi-MB animated loops wait for window load; the tiny static poster
  // (first frame, ~30KB) paints immediately and is the LCP candidate.
  const [animReady, setAnimReady] = useState(false);
  const hover = useRef(false);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useRef(false);

  const interact = useCallback(() => {
    setPaused(true);
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => { if (!hover.current) setPaused(false); }, RESUME_MS);
  }, []);

  useEffect(() => {
    const done = () => setAnimReady(true);
    if (document.readyState === "complete") { done(); return; }
    window.addEventListener("load", done, { once: true });
    const fallback = setTimeout(done, 4000); // never hold the animation hostage
    return () => { window.removeEventListener("load", done); clearTimeout(fallback); };
  }, []);

  // Preload the next loop so switches are instant - but only once the current
  // slide's animation is already showing, and only when the browser is idle,
  // so preload never competes with the LCP paint.
  useEffect(() => {
    if (!animReady || shown !== SLIDES[i].id) return;
    const next = SLIDES[(i + 1) % SLIDES.length];
    const load = () => { const im = new Image(); im.src = next.src; };
    const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback && w.cancelIdleCallback) {
      const id = w.requestIdleCallback(load, { timeout: 3000 });
      return () => w.cancelIdleCallback!(id);
    }
    const t = setTimeout(load, 1500);
    return () => clearTimeout(t);
  }, [i, shown, animReady]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reduced.current = true;
      return;
    }
    if (paused || shown !== SLIDES[i].id) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [i, paused, shown]);

  const s = SLIDES[i];

  return (
    <div
      onMouseEnter={() => { hover.current = true; if (resume.current) clearTimeout(resume.current); setPaused(true); }}
      onMouseLeave={() => { hover.current = false; setPaused(false); }}
      onTouchStart={interact}
      onFocus={interact}
    >
      <div className="px-3 py-2 bg-[#fff6e0] text-[#1a0f33] font-[family-name:var(--font-pixel)] text-xs sm:text-[11px] tracking-widest flex justify-between gap-2">
        <span className="truncate">{s.exe}</span>
        <span className="hidden sm:inline">{paused ? "PAUSED" : "AUTO 5S"}</span>
      </div>

      <div className="relative h-[320px] sm:h-[420px] lg:h-[560px] bg-[#1a0b3a] overflow-hidden">
        <img
          key={`poster-${s.id}`}
          src={s.poster}
          alt={s.alt}
          fetchPriority={i === 0 ? "high" : "low"}
          decoding="async"
          className="absolute inset-0 w-full h-full object-contain"
        />
        {animReady ? (
          <img
            key={s.id}
            src={s.src}
            alt=""
            aria-hidden="true"
            onLoad={() => setShown(s.id)}
            className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300"
            style={{ opacity: shown === s.id ? 1 : 0 }}
          />
        ) : null}
      </div>

      <div className="border-t-4 border-[#fff6e0] px-3 py-2">
        <div className="font-[family-name:var(--font-pixel)] text-xs sm:text-[11px] tracking-widest text-white/85 flex flex-wrap items-center gap-x-2">
          <span>{s.label}</span>
          <a
            href={s.projectHref}
            className="inline-flex items-center min-h-[44px] sm:min-h-0 text-[var(--accent3)] hover:text-[var(--accent)] underline decoration-dotted underline-offset-4"
          >
            {s.projectLinkLabel} →
          </a>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-label="Previous model"
            onClick={() => { interact(); setI((i + SLIDES.length - 1) % SLIDES.length); }}
            className="min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 border border-white/40 hover:border-[var(--accent)] hover:text-[var(--accent)] font-[family-name:var(--font-pixel)] text-xs sm:text-[10px] tracking-widest transition-colors"
          >
            ◀ PREV
          </button>
          {SLIDES.map((x, k) => (
            <button
              key={x.id}
              type="button"
              aria-label={`Show ${x.label}`}
              aria-current={k === i}
              onClick={() => { interact(); setI(k); }}
              className={`min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-2 py-2 sm:py-1.5 font-[family-name:var(--font-pixel)] text-xs sm:text-[10px] tracking-widest border transition-colors ${
                k === i
                  ? "bg-[var(--accent)] text-[#1a0f33] border-[var(--accent)]"
                  : "border-white/30 text-white/60 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {String(k + 1).padStart(2, "0")}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next model"
            onClick={() => { interact(); setI((i + 1) % SLIDES.length); }}
            className="min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 border border-white/40 hover:border-[var(--accent)] hover:text-[var(--accent)] font-[family-name:var(--font-pixel)] text-xs sm:text-[10px] tracking-widest transition-colors"
          >
            NEXT ▶
          </button>
          <span className="font-sans text-xs sm:text-[11px] text-white/50 ml-auto">
            {paused ? "Paused while you interact" : "Switches every 5 s"}
          </span>
        </div>
      </div>
    </div>
  );
}
