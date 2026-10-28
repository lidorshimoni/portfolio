import type { Project } from "../data/projects";

/** Real project media always wins. Never present generated artwork as a build photo. */
export function projectCover(project: Project) {
  const media = project.images?.find(image => !/architecture|schematic|telemetry|training|runpod|model summary|layers|diagram/i.test(image.caption));
  if (media) return { ...media, illustrative: false };
  const art = project.category === "SOFTWARE & SYSTEMS" ? "software" : project.category === "RF, EMBEDDED & SECURITY" ? "electronics" : project.category === "ROBOTICS & AEROSPACE" ? "robotics" : "fabrication";
  return { src: `/assets/project-covers/${art}.jpg`, caption: "AI-generated category illustration, not a photograph of this project", illustrative: true };
}

export function ProjectVisual({ project, hero = false }: { project: Project; hero?: boolean }) {
  const cover = projectCover(project);
  return <figure className={`project-visual ${hero ? "project-visual-hero" : ""}`}>
    <img src={cover.src} alt={cover.caption} loading={hero ? "eager" : "lazy"} />
    {cover.illustrative && <figcaption className="project-art-label">Illustrative cover · AI generated</figcaption>}
  </figure>;
}
