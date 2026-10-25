"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Hero model rotator - approved behavior from the facelift demo (HeroRotator,
 * spec File gen 20 shown Oct 25): auto-advance every 5s, pause on hover /
 * touch / focus (resume after 12s idle), Prev/Next + per-model buttons,
 * per-model credit line, no auto-switch for reduced motion.
 *
 * Visuals are pre-rendered turntable loops of real 3D models. The SO-101 is
 * rendered from the official open-source CAD (Apache-2.0); the rest are
 * CC BY 4.0 stand-ins, credited per model and never presented as Lidor's
 * builds. Approvals: drone (jbabs) Oct 25 00:43; Ender 3 Pro + V8 candidates
 * Oct 25 01:45; telescope/Tesla/CRT/HackRF added per his "look at all my
 * projects" request and shown in the demo Oct 25 08:35.
 */
type Slide = {
  id: string;
  exe: string;
  label: string;
  src: string;
  credit: string;
  href: string;
  alt: string;
};

const SLIDES: Slide[] = [
  {
    id: "arm", exe: "SO101_ARM.EXE", label: "SO-101 ARM",
    src: "/assets/models/so101-loop.webp",
    credit: "OFFICIAL OPEN-SOURCE CAD (THEROBOTSTUDIO, APACHE-2.0)",
    href: "https://github.com/TheRobotStudio/SO-ARM100",
    alt: "SO-101 robot arm pick and place loop",
  },
  {
    id: "plane", exe: "SPITFIRE.EXE", label: "RC PLANE (SPITFIRE)",
    src: "/assets/models/plane-loop.webp",
    credit: "STAND-IN BY MANILOV.AP, CC BY 4.0 - NOT LIDOR'S BUILD",
    href: "https://sketchfab.com/3d-models/spitfire-3e20bf74f3d448d8ae53616a2f15c8d8",
    alt: "Spitfire fighter turntable",
  },
  {
    id: "printer", exe: "ENDER3PRO.EXE", label: "3D PRINTER",
    src: "/assets/models/printer-loop.webp",
    credit: "ENDER 3 PRO STAND-IN BY AARIN1304, CC BY 4.0",
    href: "https://sketchfab.com/3d-models/01-main-asm-ender-3-pro-25accd3c8aeb47f68f49dae693f049e0",
    alt: "Creality Ender 3 Pro 3D printer turntable",
  },
  {
    id: "engine", exe: "V8_ENGINE.EXE", label: "V8 ENGINE",
    src: "/assets/models/engine-loop.webp",
    credit: "ANIMATED ENGINE V8 BY MEEWW, CC BY 4.0",
    href: "https://sketchfab.com/3d-models/animated-engine-v8-b0dbf778b81e4afba4edf11336e2a099",
    alt: "V8 engine with moving parts, turntable",
  },
  {
    id: "scope", exe: "TELESCOPE.EXE", label: "TELESCOPE",
    src: "/assets/models/scope-loop.webp",
    credit: "REFLECTOR STAND-IN BY GHINKO, CC BY 4.0 - NOT LIDOR'S BUILD",
    href: "https://sketchfab.com/3d-models/reflector-telescope-62549e8c60d24ee5adb2a01a2c226a03",
    alt: "Reflector telescope on a tripod turntable",
  },
  {
    id: "tesla", exe: "TESLA_COIL.EXE", label: "TESLA COIL",
    src: "/assets/models/tesla-loop.webp",
    credit: "STAND-IN BY PRETEND LABS, CC BY 4.0 - ARCS ARE ILLUSTRATION",
    href: "https://sketchfab.com/3d-models/tesla-coil-ebf82bbb494e43388fee954d8359011e",
    alt: "Tesla coil with animated arcs turntable",
  },
  {
    id: "crt", exe: "CRT_SCOPE.EXE", label: "CRT VECTOR SCOPE",
    src: "/assets/models/crt-loop.webp",
    credit: "STAND-IN BY MEIPAL, CC BY 4.0 - SCREEN TRACE IS ILLUSTRATION",
    href: "https://sketchfab.com/3d-models/retro-crt-tv-6bc462b233ce4c78904dfcadf5123e29",
    alt: "CRT TV showing a green vector trace turntable",
  },
  {
    id: "hackrf", exe: "HACKRF.EXE", label: "HACKRF + HELICAL",
    src: "/assets/models/hackrf-loop.webp",
    credit: "STAND-IN BY ALEKSANDER BUZLAEV, CC BY 4.0 - ANTENNA IS ILLUSTRATION",
    href: "https://sketchfab.com/3d-models/hack-rf-c6eafb5edd4040eaad2330a59294f859",
    alt: "HackRF One with a helical antenna turntable",
  },
  {
    id: "drone", exe: "FPV_DRONE.EXE", label: "FPV DRONE",
    src: "/assets/models/drone-loop.webp",
    credit: "STAND-IN BY JBABS, CC BY 4.0 - NOT LIDOR'S BUILD",
    href: "https://sketchfab.com/3d-models/fpv-racing-drone-22f2ba667d6a4b7eaebd05539cb9ffb9",
    alt: "FPV racing drone turntable",
  },
];

const ADVANCE_MS = 5000;
const RESUME_MS = 12000;

export function HeroRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState(SLIDES[0].id);
  const hover = useRef(false);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useRef(false);

  const interact = useCallback(() => {
    setPaused(true);
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => { if (!hover.current) setPaused(false); }, RESUME_MS);
  }, []);

  // Preload the next loop so switches are instant; the rest load on idle.
  useEffect(() => {
    const next = SLIDES[(i + 1) % SLIDES.length];
    const im = new Image();
    im.src = next.src;
  }, [i]);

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
  const prev = SLIDES.find((x) => x.id === shown);

  return (
    <div
      onMouseEnter={() => { hover.current = true; if (resume.current) clearTimeout(resume.current); setPaused(true); }}
      onMouseLeave={() => { hover.current = false; setPaused(false); }}
      onTouchStart={interact}
      onFocus={interact}
    >
      <div className="px-3 py-2 bg-[#fff6e0] text-[#1a0f33] font-[family-name:var(--font-pixel)] text-[11px] tracking-widest flex justify-between gap-2">
        <span className="truncate">{s.exe}</span>
        <span className="hidden sm:inline">{paused ? "PAUSED" : "AUTO 5S"}</span>
      </div>

      <div className="relative h-[320px] sm:h-[420px] lg:h-[560px] bg-[#1a0b3a] overflow-hidden">
        {shown !== s.id && prev ? (
          <img src={prev.src} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-contain" />
        ) : null}
        <img
          key={s.id}
          src={s.src}
          alt={s.alt}
          onLoad={() => setShown(s.id)}
          className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300"
          style={{ opacity: shown === s.id ? 1 : 0 }}
        />
      </div>

      <div className="border-t-4 border-[#fff6e0] px-3 py-2">
        <div className="font-[family-name:var(--font-pixel)] text-[11px] tracking-widest text-white/85">
          {s.label}{" "}
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent3)] hover:text-[var(--accent)] underline decoration-dotted underline-offset-4"
          >
            {s.credit}
          </a>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-label="Previous model"
            onClick={() => { interact(); setI((i + SLIDES.length - 1) % SLIDES.length); }}
            className="px-3 py-1.5 border border-white/40 hover:border-[var(--accent)] hover:text-[var(--accent)] font-[family-name:var(--font-pixel)] text-[10px] tracking-widest transition-colors"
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
              className={`px-2 py-1.5 font-[family-name:var(--font-pixel)] text-[10px] tracking-widest border transition-colors ${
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
            className="px-3 py-1.5 border border-white/40 hover:border-[var(--accent)] hover:text-[var(--accent)] font-[family-name:var(--font-pixel)] text-[10px] tracking-widest transition-colors"
          >
            NEXT ▶
          </button>
          <span className="font-sans text-[11px] text-white/50 ml-auto">
            {paused ? "Paused while you interact" : "Switches every 5 s"}
          </span>
        </div>
      </div>
    </div>
  );
}
