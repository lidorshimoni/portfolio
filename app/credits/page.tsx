import type { Metadata } from "next";
import { MODEL_CREDITS } from "../data/modelCredits";
import { SITE } from "../data/site";
import { SubpageNav } from "../components/SubpageNav";

export const metadata: Metadata = {
  title: `3D Model Credits | ${SITE.name}`,
  description: `Attribution for the third-party 3D models used as stand-ins in the hero turntable loops on ${SITE.name}.`,
  alternates: { canonical: "/credits/" },
  openGraph: {
    title: `3D Model Credits | ${SITE.name}`,
    description: `Attribution for the third-party 3D models used as stand-ins in the hero turntable loops on ${SITE.name}.`,
  },
};

export default function CreditsPage() {
  return (
    <div className="min-h-screen bg-black text-white technical-grid font-mono">
      <main className="max-w-4xl mx-auto p-6 md:p-12 space-y-8 md:space-y-12">
        <header className="space-y-6">
          <SubpageNav current="credits" />
          <div className="border-b border-white/10 pb-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl italic">3D_MODEL_CREDITS</h1>
              <span className="text-meta text-[10px] opacity-40">// ATTRIBUTION</span>
            </div>
            <p className="font-sans text-sm md:text-base text-white/70 mt-3 leading-relaxed max-w-2xl">
              The turntable loops in the homepage hero are pre-rendered from
              third-party 3D models used as visual stand-ins. They are
              illustrations, not renders of Lidor&apos;s own builds. Each one
              is credited below with its creator, source and license, and
              linked to Lidor&apos;s closest related project.
            </p>
          </div>
        </header>

        <ul className="space-y-6">
          {MODEL_CREDITS.map((m) => (
            <li
              key={m.slideId}
              className="border border-white/15 p-4 md:p-6 space-y-2"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <a
                  href={m.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm md:text-base hover:underline underline-offset-4"
                >
                  {m.modelTitle} ↗
                </a>
                <span className="text-meta text-[10px] text-white/40">
                  STAND-IN RENDER
                </span>
              </div>
              <div className="font-mono text-xs md:text-sm text-white/70">
                BY{" "}
                <a
                  href={m.creatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted underline-offset-4 hover:text-white"
                >
                  {m.creator}
                </a>
                {" // "}
                <a
                  href={m.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted underline-offset-4 hover:text-white"
                >
                  {m.licenseLabel}
                </a>
              </div>
              <div className="font-sans text-xs md:text-sm text-white/55">
                {m.note}
              </div>
              <div className="pt-1">
                <a
                  href={m.projectHref}
                  className="inline-flex items-center min-h-[44px] font-mono text-xs md:text-sm border border-white/25 hover:border-white px-3 py-2 transition-colors"
                >
                  LIDOR&apos;S PROJECT: {m.projectTitle} →
                </a>
              </div>
            </li>
          ))}
        </ul>

        <footer className="border-t border-white/10 pt-8 font-sans text-xs text-white/40">
          LICENSES VERIFIED AGAINST THE SKETCHFAB API AND GITHUB ON 2026-10-25.
        </footer>
      </main>
    </div>
  );
}
