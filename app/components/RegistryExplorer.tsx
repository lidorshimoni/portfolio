"use client";
import { useEffect, useMemo, useState } from "react";
import { PROJECTS, CATEGORIES, ProjectCategory, Project } from "../data/projects";
import { SchematicGraphic } from "./SchematicGraphic";
import { ProjectModal } from "./ProjectModal";

interface RegistryExplorerProps {
  /**
   * When set, the default (unfiltered) view shows at most this many cards and
   * a VIEW ALL link to the full archive page. Filtering or searching always
   * searches the complete registry and shows every match.
   */
  previewLimit?: number;
  /** Target of the VIEW ALL button (full archive page). */
  viewAllHref?: string;
}

export function RegistryExplorer({
  previewLimit,
  viewAllHref = "/projects/",
}: RegistryExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Category counts computation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: PROJECTS.length };
    PROJECTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered projects computation
  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "ALL" || project.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!query) return true;

      const titleMatch = project.title.toLowerCase().includes(query);
      const subtitleMatch = project.subtitle.toLowerCase().includes(query);
      const shortDescMatch = project.shortDescription.toLowerCase().includes(query);
      const detailedDescMatch = project.detailedDescription.toLowerCase().includes(query);
      const tagsMatch = project.tags.some((tag) => tag.toLowerCase().includes(query));
      const specsMatch = project.technicalSpecs.some(
        (s) =>
          s.label.toLowerCase().includes(query) ||
          s.value.toLowerCase().includes(query)
      );

      return (
        titleMatch ||
        subtitleMatch ||
        shortDescMatch ||
        detailedDescMatch ||
        tagsMatch ||
        specsMatch
      );
    });
  }, [selectedCategory, searchQuery]);

  // External category selection (homepage sidebar quick-domains jump)
  useEffect(() => {
    const handler = (e: Event) => {
      const cat = (e as CustomEvent<ProjectCategory>).detail;
      if (cat) setSelectedCategory(cat);
    };
    window.addEventListener("registry-filter", handler);
    return () => window.removeEventListener("registry-filter", handler);
  }, []);

  const isFiltering = selectedCategory !== "ALL" || searchQuery.trim() !== "";

  // Default preview: first registry entries not already showcased in the
  // homepage spotlight section, so the two sections never duplicate a card.
  const previewProjects = useMemo(() => {
    return PROJECTS.filter((p) => !p.featured).slice(0, previewLimit ?? PROJECTS.length);
  }, [previewLimit]);

  const visibleProjects =
    previewLimit && !isFiltering ? previewProjects : filteredProjects;

  return (
    <div className="space-y-8 md:space-y-12">
      {/* Counter */}
      <div className="text-meta text-xs font-mono md:text-right">
        SHOWING: <span className="text-white font-bold">{visibleProjects.length}</span> OF {PROJECTS.length}
      </div>

      {/* Controls Bar: Category Filters & Search */}
      <div className="space-y-4 font-mono">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const count = categoryCounts[category] || 0;
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-[10px] tracking-wider uppercase border transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? "border-white bg-white text-black font-bold shadow-sm"
                    : "border-white/15 text-white/60 hover:text-white hover:border-white/40 bg-white/[0.02]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-xs ${
                    isSelected ? "bg-black text-white" : "bg-white/10 text-white/50"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input Filter */}
        <div className="flex items-center gap-3 border border-white/20 bg-neutral-950/60 px-4 py-2.5">
          <span className="hidden sm:inline text-[10px] text-white/40 tracking-widest select-none">
            SEARCH_TELEMETRY:
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by keyword (e.g. BLE, ROS)"
            aria-label="Filter projects by keyword"
            className="min-w-0 bg-transparent text-xs text-white placeholder-white/30 focus:outline-none flex-1 font-mono"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-[10px] text-white/50 hover:text-white px-2 py-0.5 border border-white/20 uppercase"
            >
              CLEAR [✕]
            </button>
          )}
        </div>
      </div>

      {/* Project Cards Grid */}
      {visibleProjects.length === 0 ? (
        <div className="p-12 border border-white/10 text-center font-mono space-y-3">
          <div className="text-white/40 text-xs tracking-widest">
            NO_MATCHING_SYSTEMS_FOUND
          </div>
          <p className="text-xs text-white/30">
            No telemetry matches query &quot;{searchQuery}&quot; in category {selectedCategory}.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("ALL");
              setSearchQuery("");
            }}
            className="px-4 py-2 border border-white/30 text-xs hover:border-white uppercase"
          >
            RESET_ALL_FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="group border border-white/10 bg-neutral-950/50 hover:border-white/30 transition-all duration-300 flex flex-col justify-between font-mono relative"
            >
              <div>
                {/* Card Top Metadata Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-[10px] text-white/50 bg-black/60">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white/80">{project.id}</span>
                    <span className="text-white/20">|</span>
                    <span>{project.year}</span>
                  </div>
                  <span className="text-[10px] border border-white/15 px-1.5 py-0.5 uppercase tracking-wider text-white/70">
                    {project.status.replace(/_/g, " ")}
                  </span>
                </div>

                {/* Schematic Mini-Viewport */}
                <div className="h-44 bg-neutral-950 border-b border-white/10 relative overflow-hidden group-hover:bg-neutral-900/60 transition-colors">
                  <SchematicGraphic type={project.schematicType} />
                  <div className="absolute top-2 left-2 text-[7px] text-white/30 uppercase tracking-widest">
                    {project.category}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-xl heading-bold italic tracking-tighter text-white group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <div className="text-[10px] text-white/50 tracking-wider uppercase mt-0.5 line-clamp-1">
                      {project.subtitle}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] border border-white/10 px-1.5 py-0.5 uppercase text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[10px] text-white/30 py-0.5">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Short Description */}
                  <p className="text-xs text-white/70 leading-relaxed font-sans font-light line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {/* Quick Specs Snippet */}
                  <div className="pt-2 border-t border-white/5 space-y-1 text-[10px]">
                    {project.technicalSpecs.slice(0, 2).map((spec, i) => (
                      <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-2">
                        <span className="text-white/40 uppercase text-[10px] break-words">
                          {spec.label}:
                        </span>
                        <span className="text-white/80 break-words sm:text-right text-[10px]">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-3.5 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors text-[10px] tracking-widest uppercase flex items-center gap-1.5 font-semibold"
                >
                  <span>SYSTEM_SPEC</span>
                  <span>→</span>
                </button>

                {project.links.length > 0 && (
                  <a
                    href={project.links[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-white/50 hover:text-white border-b border-transparent hover:border-white transition-colors uppercase tracking-wider flex items-center gap-1"
                    title={project.links[0].label}
                  >
                    <span>{project.links[0].type || "LINK"}</span>
                    <span className="text-[10px]">↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW ALL link to the full archive (preview mode only) */}
      {previewLimit && !isFiltering && (
        <div className="flex justify-center pt-2">
          <a
            href={viewAllHref}
            className="w-full sm:w-auto px-8 py-4 border border-white/25 hover:border-white hover:bg-white hover:text-black transition-colors text-xs tracking-widest uppercase font-mono font-semibold text-center flex items-center justify-center gap-3"
          >
            <span>VIEW ALL {PROJECTS.length} SYSTEMS</span>
            <span>→</span>
          </a>
        </div>
      )}

      {/* Detail Modal Component */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
