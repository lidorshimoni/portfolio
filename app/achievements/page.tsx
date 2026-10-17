import type { Metadata } from "next";
import {
  SITE,
  ACHIEVEMENTS,
  VOLUNTEERING,
  EDUCATION,
  CERTIFICATES,
  RECOMMENDATION,
  Achievement,
} from "../data/site";

export const metadata: Metadata = {
  title: `Achievements & Recommendations | ${SITE.name}`,
  description:
    "Achievements, recommendations, education, and certificates of Lidor Shimoni - including the RoboTiCan recommendation letter and the MicroArm-35 Guinness World Record application.",
  alternates: { canonical: "/achievements/" },
};

function Block({ heading, tag, items }: { heading: string; tag: string; items: Achievement[] }) {
  return (
    <section className="border-t border-white/10 pt-8">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-2xl md:text-3xl italic">{heading}</h2>
        <span className="text-meta text-[10px] opacity-40">// {tag}</span>
      </div>
      <div className="space-y-px bg-white/10 border border-white/10 font-mono">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row justify-between p-5 md:p-6 bg-black hover:bg-neutral-900 transition-colors gap-2"
          >
            <div className="space-y-1 max-w-3xl">
              <div className="text-sm md:text-base heading-bold italic tracking-tight">{item.title}</div>
              <div className="text-xs text-white/50 font-sans font-light leading-relaxed">{item.desc}</div>
            </div>
            <span className="text-meta md:w-28 md:text-right shrink-0">{item.date}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-black text-white technical-grid">
      <main className="max-w-5xl mx-auto p-6 md:p-12 lg:p-16 space-y-14">
        {/* Header */}
        <header className="space-y-6">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-meta hover:text-white transition-colors border border-white/20 hover:border-white px-3 py-1.5"
          >
            <span>←</span>
            <span>BACK_TO_REGISTRY</span>
          </a>
          <div>
            <div className="text-meta mb-2">PERSONAL_RECORD // VERIFIED_SOURCES</div>
            <h1 className="text-4xl md:text-6xl italic tracking-tighter">ACHIEVEMENTS & RECOMMENDATIONS</h1>
          </div>
        </header>

        {/* Recommendation letter */}
        <section className="border border-white/15 bg-neutral-950/40">
          <div className="p-6 md:p-8 space-y-4 border-b border-white/10">
            <div className="text-meta">RECOMMENDATION // 01</div>
            <blockquote className="text-base md:text-lg font-light leading-relaxed border-l-2 border-white/40 pl-4 italic text-white/90">
              &ldquo;{RECOMMENDATION.quote}&rdquo;
            </blockquote>
            <div className="font-mono text-xs text-white/60 space-y-1">
              <div className="text-white font-bold tracking-widest uppercase">
                {RECOMMENDATION.author}
              </div>
              <div>{RECOMMENDATION.role}</div>
              <div className="text-white/40">{RECOMMENDATION.date}</div>
            </div>
            <p className="text-xs text-white/50 font-sans font-light leading-relaxed">
              {RECOMMENDATION.context}
            </p>
            <a
              href={RECOMMENDATION.scanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors font-mono text-[10px] tracking-widest uppercase"
            >
              <span>VIEW_SIGNED_LETTER (PDF, HEBREW)</span>
              <span>↗</span>
            </a>
          </div>
          <div className="aspect-[3/4] sm:aspect-[4/3] w-full bg-neutral-950">
            <iframe
              src={RECOMMENDATION.scanUrl}
              title="Signed recommendation letter from RoboTiCan (Hebrew)"
              className="w-full h-full"
            />
          </div>
        </section>

        <Block heading="ACHIEVEMENTS" tag="MILESTONES" items={ACHIEVEMENTS} />
        <Block heading="VOLUNTEERING" tag="COMMUNITY" items={VOLUNTEERING} />
        <Block heading="EDUCATION" tag="FORMAL" items={EDUCATION} />
        <Block heading="CERTIFICATES" tag="PROGRAMS" items={CERTIFICATES} />

        {/* Footer */}
        <footer className="border-t border-white/10 pt-8 flex flex-wrap gap-6 font-mono text-meta">
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors min-h-[44px] flex items-center gap-1">
            <span>GITHUB</span><span className="text-xs">↗</span>
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors min-h-[44px] flex items-center gap-1">
            <span>LINKEDIN</span><span className="text-xs">↗</span>
          </a>
          <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors min-h-[44px] flex items-center gap-1 font-bold">
            <span>{SITE.email.toUpperCase()}</span><span className="text-xs">✉</span>
          </a>
        </footer>
      </main>
    </div>
  );
}
