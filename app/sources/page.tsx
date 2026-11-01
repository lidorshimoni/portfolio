import type { Metadata } from "next";
import { SITE } from "../data/site";
import { SOURCE_CHANNEL_COUNT, SOURCE_STATIONS } from "../data/sources";
import { SubpageNav } from "../components/SubpageNav";
import { SourcesBench } from "./SourcesBench";

export const metadata: Metadata = {
  title: `Sources | ${SITE.name}`,
  description: `The ${SOURCE_CHANNEL_COUNT} YouTube channels Lidor actually watches and recommends, arranged as the stations of his workbench.`,
  alternates: { canonical: "/sources/" },
  openGraph: {
    title: `Sources | ${SITE.name}`,
    description: `The ${SOURCE_CHANNEL_COUNT} YouTube channels Lidor actually watches and recommends, arranged as the stations of his workbench.`,
  },
};

export default function SourcesPage() {
  return (
    <div className="min-h-screen text-white technical-grid font-mono" style={{ background: "#1a0f33" }}>
      <main className="max-w-5xl mx-auto p-6 md:p-12 space-y-8 md:space-y-12">
        <header className="space-y-6">
          <SubpageNav current="sources" />
          <div className="border-b border-white/10 pb-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl italic">THE_WORKBENCH</h1>
              <span className="text-meta text-[10px] opacity-40">// VERIFIED_SOURCES</span>
            </div>
            <p className="font-sans text-sm md:text-base text-white/70 mt-3 leading-relaxed max-w-2xl">
              {SOURCE_CHANNEL_COUNT} channels I actually watch and recommend,
              arranged as the stations of my workbench. Pick a station to open
              its drawer.
            </p>
          </div>
        </header>

        <SourcesBench />

        <footer className="text-meta text-[10px] opacity-40">
          {"// SOURCES // SKATE PALETTE // CHANNELS APPROVED OCT 2026"}
        </footer>
      </main>
    </div>
  );
}
