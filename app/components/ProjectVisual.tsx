import type { Project } from "../data/projects";
import { PROJECT_ILLUSTRATIONS } from "../data/project-illustrations";

/** Documentary media leads; editorial concepts remain separate from the source gallery. */
export function projectCover(project: Project) {
  const source = project.images?.find(image => !/architecture|schematic|diagram|model summary|layers/i.test(image.caption));
  return source ? { ...source, illustration: false } : PROJECT_ILLUSTRATIONS[project.id];
}

export function ProjectVisual({ project, hero = false }: { project: Project; hero?: boolean }) {
  const cover = projectCover(project);
  if (!cover) return <div className="project-type-cover" aria-hidden="true"><span>{project.category}</span><strong>{project.title}</strong><span className="project-type-arrow">↗</span></div>;
  return <figure className={`project-visual ${hero ? "project-visual-hero" : ""} ${cover.illustration ? "project-visual-illustration" : ""}`}>
    <img src={cover.src} alt={cover.caption} loading={hero ? "eager" : "lazy"} />
    {cover.illustration && !hero && <figcaption className="project-concept-caption">Concept illustration</figcaption>}
  </figure>;
}
