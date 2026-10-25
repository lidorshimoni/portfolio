import type { Metadata } from "next";
import { PROJECTS } from "../data/projects";
import { SITE } from "../data/site";
import { RegistryExplorer } from "../components/RegistryExplorer";

export const metadata: Metadata = {
  title: `Systems Registry | ${SITE.name}`,
  description: `All ${PROJECTS.length} documented engineering and research projects by ${SITE.name}.`,
  alternates: { canonical: "/projects/" },
  openGraph: {
    title: `Systems Registry | ${SITE.name}`,
    description: `All ${PROJECTS.length} documented engineering and research projects by ${SITE.name}.`,
  },
};

export default function ProjectsIndexPage() {
  return (
    <div className="min-h-screen bg-black text-white technical-grid font-mono">
      <main className="max-w-7xl mx-auto p-6 md:p-12 space-y-8 md:space-y-12">
        <header className="space-y-6">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-meta hover:text-white transition-colors border border-white/20 hover:border-white px-3 py-1.5"
          >
            <span>←</span>
            <span>BACK_TO_HOME</span>
          </a>
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 gap-4">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h1 className="text-2xl sm:text-3xl md:text-4xl italic">SYSTEMS_REGISTRY</h1>
                <span className="text-meta text-[10px] opacity-40">// FULL_ARCHIVE</span>
              </div>
              <div className="text-meta text-[10px] text-white/50 mt-1">
                ALL {PROJECTS.length} CANONICAL ENGINEERING & RESEARCH PROJECTS
              </div>
            </div>
          </div>
        </header>

        <RegistryExplorer />
      </main>
    </div>
  );
}
