"use client";

import { useEffect, useState } from "react";

/**
 * Approved hero headline behavior (facelift spec, preview v2 shown Oct 24):
 * alternate between the two approved phrases with a short glitch transition.
 * 2000ms readable hold, 500ms glitch window, text swaps mid-glitch.
 * Reduced-motion users keep the first phrase, static.
 */
const PHRASES: { lines: [string, string]; last: string }[] = [
  { lines: ["Build what", "doesn't exist"], last: "yet." },
  { lines: ["Make things", "that change"], last: "things." },
];

const HOLD_MS = 2000;
const GLITCH_MS = 500;

type Phase = "hold" | "glitch-pre" | "glitch-post";

export function HeadlineRotator() {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("hold");

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return; // static first phrase for reduced motion
    }
    if (phase === "hold") {
      const t = setTimeout(() => setPhase("glitch-pre"), HOLD_MS);
      return () => clearTimeout(t);
    }
    if (phase === "glitch-pre") {
      const t = setTimeout(() => {
        setIdx((n) => (n + 1) % PHRASES.length);
        setPhase("glitch-post");
      }, GLITCH_MS / 2);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase("hold"), GLITCH_MS / 2);
    return () => clearTimeout(t);
  }, [phase]);

  const glitching = phase !== "hold";
  return (
    <h1 className="hero-title font-[family-name:var(--font-pixel)] text-[clamp(2.8rem,6.4vw,5.5rem)] leading-[1.02] mb-8 grid">
      {PHRASES.map((p, k) => (
        <span
          key={k}
          aria-hidden={k !== idx}
          className={`col-start-1 row-start-1 block ${k === idx ? "visible" : "invisible"}${k === idx && glitching ? " glitching" : ""}`}
        >
          {p.lines[0]}
          <br />
          {p.lines[1]}
          <br />
          <span className="hero-yet">{p.last}</span>
        </span>
      ))}
    </h1>
  );
}
