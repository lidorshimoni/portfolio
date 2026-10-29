import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, Project } from "../../data/projects";
import { SITE } from "../../data/site";
import { ProjectGallery } from "../../components/ProjectGallery";
import { ProjectVisual, projectCover } from "../../components/ProjectVisual";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id.toLowerCase() }));
}
function findProject(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id.toLowerCase() === id.toLowerCase());
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = findProject(id);
  if (!project) return {};
  const cover = projectCover(project);
  return {
    title: `${project.title} | ${SITE.name}`,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.id.toLowerCase()}/` },
    openGraph: { title: `${project.title} | ${SITE.name}`, description: project.shortDescription, ...(cover ? {images: [{url:cover.src, alt:cover.caption}]} : {}) },
    twitter: { card: "summary_large_image", title: `${project.title} | ${SITE.name}`, description: project.shortDescription, ...(cover ? {images: [cover.src]} : {}) },
  };
}
export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = findProject(id);
  if (!project) notFound();
  const index = PROJECTS.findIndex(p => p.id === project.id);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const previous = PROJECTS[(index + PROJECTS.length - 1) % PROJECTS.length];
  return <div className="project-page">
    <a href="#project-content" className="project-skip">Skip to project</a>
    <header className="project-nav">
      <a href="/" className="project-brand">LIDOR<span>.</span></a>
      <nav aria-label="Site"><a href="/projects/" aria-current="page">Projects</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav>
    </header>
    <main id="project-content" className="project-container">
      <a className="project-back" href="/projects/">← All projects</a>
      <article>
        <section className={`project-hero ${projectCover(project) ? "" : "project-hero-text-only"}`} aria-labelledby="project-title">
          <div className="project-hero-copy">
            <div className="project-eyebrow">{project.category}</div>
            <h1 id="project-title">{project.title.split(" ").slice(0,-1).join(" ")} <span>{project.title.split(" ").at(-1)}</span></h1>
            <p className="project-intro">{project.shortDescription}</p>
            <div className="project-status">{project.status.replace(/_/g, " ").toLowerCase()}</div>
            <dl className="project-quick-facts">
              {project.year !== "—" && project.year !== "N/A" && <div><dt>Year</dt><dd>{project.year}</dd></div>}
              {project.technicalSpecs.slice(0,1).map(spec=><div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
            </dl>
            <div className="project-hero-actions"><a className="project-primary" href="#build-story">Explore the build ↓</a>{project.links[0] && <a className="project-text-link" href={project.links[0].url} target="_blank" rel="noopener noreferrer">{project.links[0].label.replace(/_/g," ").toLowerCase()} ↗</a>}</div>
          </div>
          {projectCover(project) && <div className="project-hero-media"><ProjectVisual project={project} hero /><p className="project-photo-caption">{projectCover(project)?.caption}</p></div>}
        </section>
        <div className="project-summary-band"><p>{project.subtitle}</p><div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
        <section className="project-section project-story" id="build-story" aria-labelledby="story-title"><div><div className="project-eyebrow">01 / The build</div><h2 id="story-title">Behind the project.</h2></div><div className="project-prose">{project.detailedDescription.split(/\n\s*\n/).map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div></section>
        {project.images && project.images.length > 0 && <section className="project-section project-media-section" aria-labelledby="media-title"><div className="project-section-heading"><div><div className="project-eyebrow">02 / In the workshop</div><h2 id="media-title">Project media.</h2></div><p>{project.images.length} photos & media · Tap to expand</p></div><ProjectGallery images={project.images} projectId={project.id}/></section>}
        <section className="project-section project-spec-section" aria-labelledby="spec-title"><div><div className="project-eyebrow">Technical details</div><h2 id="spec-title">Under the hood.</h2></div><dl className="project-specs">{project.technicalSpecs.map((spec,i)=><div key={i}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl></section>
        {project.highlights.length > 0 && <section className="project-section project-highlight-section" aria-labelledby="highlights-title"><div><div className="project-eyebrow">Notes & outcomes</div><h2 id="highlights-title">What came out of it.</h2></div><ul>{project.highlights.map((h,i)=><li key={i}>{h}</li>)}</ul></section>}
        {project.links.length > 0 && <section className="project-section project-resource-section" aria-labelledby="resources-title"><div><div className="project-eyebrow">Keep exploring</div><h2 id="resources-title">Code & resources.</h2></div><div className="project-resources">{project.links.map((link,i)=><a key={i} href={link.url} target="_blank" rel="noopener noreferrer">{link.label.replace(/_/g," ")} <span>↗</span></a>)}</div></section>}
      </article>
      <footer className="project-footer"><a href={`/projects/${previous.id.toLowerCase()}/`}>← Previous project<span>{previous.title}</span></a><a href="/projects/">All projects ↑</a><a href={`/projects/${next.id.toLowerCase()}/`}>Next project →<span>{next.title}</span></a></footer>
    </main>
  </div>;
}
