import type { Project } from "../data/projects";

/** Prefer verified project media. Do not replace missing media with a fictitious build. */
export function projectCover(project: Project) {
  return project.images?.find(image => !/architecture|schematic|diagram|model summary|layers/i.test(image.caption));
}

export function ProjectVisual({ project, hero = false }: { project: Project; hero?: boolean }) {
  const cover = projectCover(project);
  if (!cover) return <div className="project-type-cover" aria-hidden="true"><span>{project.category}</span><strong>{project.title}</strong><span className="project-type-arrow">↗</span></div>;
  return <figure className={`project-visual ${hero ? "project-visual-hero" : ""}`}>
    <img src={cover.src} alt={cover.caption} loading={hero ? "eager" : "lazy"} />
  </figure>;
}
