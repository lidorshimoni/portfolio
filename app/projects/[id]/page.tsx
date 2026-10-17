import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, Project } from "../../data/projects";
import { SITE } from "../../data/site";
import { SchematicGraphic } from "../../components/SchematicGraphic";
import { ProjectGallery } from "../../components/ProjectGallery";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id.toLowerCase() }));
}

function findProject(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id.toLowerCase() === id.toLowerCase());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = findProject(id);
  if (!project) return {};
  return {
    title: `${project.title} | ${SITE.name}`,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.id.toLowerCase()}/` },
    openGraph: {
      title: `${project.title} | ${SITE.name}`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = findProject(id);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-black text-white technical-grid font-mono">
      <main className="max-w-4xl mx-auto p-6 md:p-12 space-y-10">
        <header className="space-y-6">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-meta hover:text-white transition-colors border border-white/20 hover:border-white px-3 py-1.5"
          >
            <span>←</span>
            <span>BACK_TO_REGISTRY</span>
          </a>
          <div className="flex items-center gap-3 text-[10px] text-white/50 tracking-widest uppercase">
            <span>{project.id}</span>
            <span className="text-white/20">|</span>
            <span>{project.category}</span>
            <span className="px-2 py-0.5 border border-emerald-500/40 text-emerald-400">{project.status}</span>
            <span>YEAR: {project.year}</span>
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl heading-bold italic tracking-tighter">{project.title}</h1>
            <div className="text-xs md:text-sm text-white/50 tracking-widest uppercase mt-2">{project.subtitle}</div>
          </div>
        </header>

        <div className="relative aspect-[21/9] bg-neutral-950/60 overflow-hidden border border-white/10">
          <SchematicGraphic type={project.schematicType} />
        </div>

        {project.images && project.images.length > 0 && (
          <section className="space-y-4">
            <div className="text-meta text-[10px] tracking-widest text-white/70 border-b border-white/10 pb-2">
              // FIELD_EVIDENCE & MEDIA
            </div>
            <ProjectGallery images={project.images} projectId={project.id} />
          </section>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[10px] border border-white/20 px-2 py-0.5 uppercase tracking-wider text-white/80 bg-white/[0.02]">
              {tag}
            </span>
          ))}
        </div>

        <p className="text-sm md:text-base text-white/90 leading-relaxed font-light border-l-2 border-white/40 pl-4 py-1 italic">
          {project.shortDescription}
        </p>

        <section className="space-y-4">
          <div className="text-meta text-[10px] tracking-widest text-white/70 border-b border-white/10 pb-2">
            // HARDWARE & ARCHITECTURE SPECIFICATIONS
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {project.technicalSpecs.map((spec, idx) => (
              <div key={idx} className="flex flex-col border-b border-white/5 pb-2">
                <span className="text-[10px] tracking-wider uppercase text-white/40">{spec.label}</span>
                <span className="text-xs text-white/90 mt-0.5">{spec.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <div className="text-meta text-[10px] tracking-widest text-white/70 border-b border-white/10 pb-2">
            // ENGINEERING_NOTES & IMPLEMENTATION
          </div>
          <div className="text-xs md:text-sm text-white/75 leading-relaxed font-sans font-light whitespace-pre-line">
            {project.detailedDescription}
          </div>
        </section>

        <section className="space-y-3">
          <div className="text-meta text-[10px] tracking-widest text-white/70 border-b border-white/10 pb-2">
            // KEY_INNOVATIONS & BENCHMARKS
          </div>
          <ul className="space-y-2.5">
            {project.highlights.map((h, idx) => (
              <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-white/80">
                <span className="text-white/40 mt-0.5 select-none">›</span>
                <span className="leading-snug">{h}</span>
              </li>
            ))}
          </ul>
        </section>

        {project.links.length > 0 && (
          <section className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
            {project.links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all text-[10px] tracking-widest uppercase inline-flex items-center gap-1.5"
              >
                <span>{link.label}</span>
                <span className="text-xs">↗</span>
              </a>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
