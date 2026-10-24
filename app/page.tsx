"use client";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import { useState, useMemo } from "react";
import { PROJECTS, CATEGORIES, ProjectCategory, Project } from "./data/projects";
import { SITE, BIO, TIMELINE, PRESS } from "./data/site";
import { ContactForm } from "./components/ContactForm";

const HeroScene = dynamic(() => import("./components/HeroScene"), { ssr: false });
import { SchematicGraphic } from "./components/SchematicGraphic";
import { ProjectModal } from "./components/ProjectModal";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  // Spotlight projects: 4 primary anchor systems
  const spotlightProjects = useMemo(() => {
    return PROJECTS.filter((p) => p.featured);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className={`fixed top-6 ${mobileMenuOpen ? "left-[16.75rem]" : "left-6"} z-50 lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 group bg-black border border-white/20 p-2`}
        aria-label="Toggle navigation menu"
      >
        <span
          className={`w-5 h-[2px] bg-white transition-all duration-300 ${
            mobileMenuOpen ? "rotate-45 translate-y-2" : ""
          }`}
        ></span>
        <span
          className={`w-5 h-[2px] bg-white transition-all duration-300 ${
            mobileMenuOpen ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`w-5 h-[2px] bg-white transition-all duration-300 ${
            mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        ></span>
      </button>

      {/* Sidebar Nav */}
      <AnimatePresence>
        {(mobileMenuOpen || true) && (
          <motion.nav
            initial={{ x: -280 }}
            animate={{ x: mobileMenuOpen ? 0 : 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`w-64 border-r border-white/10 p-6 md:p-8 flex flex-col justify-between fixed h-full bg-black z-40 
              ${mobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"}
              transition-transform duration-300 ease-out lg:translate-x-0`}
          >
            <div className="space-y-8">
              <div>
                <a href="#home" className="text-xl heading-bold tracking-tighter block hover:opacity-80 transition-opacity">
                  LIDOR SHIMONI
                </a>
                <div className="text-[10px] text-meta tracking-widest text-white/50 mt-1">
                  R&D // CYBERSECURITY & AI
                </div>
              </div>

              {/* Main Nav Links */}
              <div className="flex flex-col space-y-3 text-meta">
                <a
                  href="#home"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-1.5 flex items-center gap-3 group"
                >
                  <span className="w-1.5 h-1.5 border border-white/40 group-hover:bg-white transition-colors"></span>
                  <span>/ 01_HOME</span>
                </a>
                <a
                  href="#spotlight"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-1.5 flex items-center gap-3 group"
                >
                  <span className="w-1.5 h-1.5 border border-white/40 group-hover:bg-white transition-colors"></span>
                  <span>/ 02_SPOTLIGHT</span>
                </a>
                <a
                  href="#archive"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-1.5 flex items-center gap-3 group"
                >
                  <span className="w-1.5 h-1.5 border border-white/40 group-hover:bg-white transition-colors"></span>
                  <span>/ 03_REGISTRY ({PROJECTS.length})</span>
                </a>
                <a
                  href="#capabilities"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-1.5 flex items-center gap-3 group"
                >
                  <span className="w-1.5 h-1.5 border border-white/40 group-hover:bg-white transition-colors"></span>
                  <span>/ 04_CAPABILITIES</span>
                </a>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-1.5 flex items-center gap-3 group"
                >
                  <span className="w-1.5 h-1.5 border border-white/40 group-hover:bg-white transition-colors"></span>
                  <span>/ 05_ABOUT</span>
                </a>
                <a
                  href="#press"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-1.5 flex items-center gap-3 group"
                >
                  <span className="w-1.5 h-1.5 border border-white/40 group-hover:bg-white transition-colors"></span>
                  <span>/ 06_PRESS</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-1.5 flex items-center gap-3 group"
                >
                  <span className="w-1.5 h-1.5 border border-white/40 group-hover:bg-white transition-colors"></span>
                  <span>/ 07_CONTACT</span>
                </a>
              </div>

              {/* Quick Filter Jump */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">
                  QUICK_DOMAINS
                </div>
                <div className="flex flex-col space-y-1 text-[10px] font-mono">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setMobileMenuOpen(false);
                        const el = document.getElementById("archive");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`text-left py-1 px-2 border transition-all ${
                        selectedCategory === cat
                          ? "border-white bg-white text-black font-semibold"
                          : "border-transparent text-white/50 hover:text-white hover:border-white/20"
                      }`}
                    >
                      {cat === "ALL" ? "ALL SYSTEMS" : cat} ({categoryCounts[cat] || 0})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Telemetry Footer */}
            <div className="text-meta space-y-1.5 pt-6 border-t border-white/10 text-[10px]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>SYS_OPERATIONAL</span>
              </div>
              <div>LOC: KIRYAT_GAT_IL</div>
              <div>TZ: IST_UTC+2</div>
              <div>REGISTRY: {PROJECTS.length}_REPOS</div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 z-30 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 technical-grid relative min-w-0">
        {/* Depth Scroll Indicator (Desktop) */}
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col gap-5 font-mono">
          <a href="#home" className="flex items-center gap-3 group text-right">
            <span className="text-meta text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              01_HERO
            </span>
            <div className="w-10 h-[1px] bg-white/20 group-hover:bg-white transition-colors"></div>
          </a>
          <a href="#spotlight" className="flex items-center gap-3 group text-right">
            <span className="text-meta text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              02_SPOTLIGHT
            </span>
            <div className="w-7 h-[1px] bg-white/30 group-hover:bg-white transition-colors"></div>
          </a>
          <a href="#archive" className="flex items-center gap-3 group text-right">
            <span className="text-meta text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              03_REGISTRY
            </span>
            <div className="w-5 h-[1px] bg-white/40 group-hover:bg-white transition-colors"></div>
          </a>
          <a href="#capabilities" className="flex items-center gap-3 group text-right">
            <span className="text-meta text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              04_CAPABILITIES
            </span>
            <div className="w-3 h-[1px] bg-white/50 group-hover:bg-white transition-colors"></div>
          </a>
          <a href="#about" className="flex items-center gap-3 group text-right">
            <span className="text-meta text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              05_ABOUT
            </span>
            <div className="w-3 h-[1px] bg-white/50 group-hover:bg-white transition-colors"></div>
          </a>
          <a href="#press" className="flex items-center gap-3 group text-right">
            <span className="text-meta text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              06_PRESS
            </span>
            <div className="w-3 h-[1px] bg-white/50 group-hover:bg-white transition-colors"></div>
          </a>
          <a href="#contact" className="flex items-center gap-3 group text-right">
            <span className="text-meta text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              07_CONTACT
            </span>
            <div className="w-3 h-[1px] bg-white/50 group-hover:bg-white transition-colors"></div>
          </a>
        </div>

        {/* SECTION 1: Hero */}
        <section
          id="home"
          className="min-h-screen border-b border-white/10 p-6 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

          {/* Interactive wireframe robot-arm backdrop */}
          <HeroScene className="absolute inset-y-0 right-0 w-full lg:w-[58%] opacity-30 lg:opacity-60 pointer-events-none select-none" />

          {/* Readability dim over the render (keeps the arm visible, lifts text contrast) */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[58%] max-lg:hidden lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.15)_45%,transparent_78%)] pointer-events-none" aria-hidden="true"></div>

          {/* Slow scanline sweep */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="scanline absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-white/[0.04] to-transparent"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl relative z-10"
          >
            <motion.div
              className="text-meta mb-4 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="px-2 py-0.5 border border-white/30 text-[10px] tracking-widest bg-white/[0.03]">
                {SITE.headline.toUpperCase()}
              </span>
              <span className="text-white/30">//</span>
              <span className="text-white/60">PROJECT LEAD • AI ADOPTION LEAD</span>
            </motion.div>

            <h1 className="text-[clamp(3.2rem,14vw,12.5rem)] leading-[0.85] mb-8 md:mb-12 tracking-tighter">
              BEYOND<br />CODE
            </h1>

            <motion.p
              className="max-w-2xl text-sm md:text-base opacity-90 font-mono leading-relaxed [text-shadow:0_1px_10px_rgba(0,0,0,0.9)] bg-black/45 backdrop-blur-[2px] p-3 -m-3 lg:bg-transparent lg:backdrop-blur-none lg:p-0 lg:m-0"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Documenting the physical and digital engineering works of Lidor Shimoni. From a 95mm humanoid robot and a benchtop CT scanner to cloud-chamber particle tracks and a robot arm trained for autonomous pick-and-place.
            </motion.p>

            {/* Quick Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 md:mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl border-t border-b border-white/10 py-4 font-mono bg-black/40 backdrop-blur-[3px] lg:bg-transparent lg:backdrop-blur-none"
            >
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight">{PROJECTS.length}</div>
                <div className="text-[10px] md:text-[10px] text-white/50 tracking-wider uppercase mt-0.5">
                  PROJECTS
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight">95mm</div>
                <div className="text-[10px] md:text-[10px] text-white/50 tracking-wider uppercase mt-0.5">
                  HUMANOID ROBOT (GWR ATTEMPT)
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight">5,895m</div>
                <div className="text-[10px] md:text-[10px] text-white/50 tracking-wider uppercase mt-0.5">
                  KILIMANJARO SUMMIT
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight">2</div>
                <div className="text-[10px] md:text-[10px] text-white/50 tracking-wider uppercase mt-0.5">
                  PYPI PACKAGES PUBLISHED
                </div>
              </div>
            </motion.div>

            {/* Quick Action Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#spotlight"
                className="px-6 py-3 border border-white bg-white text-black font-mono text-xs tracking-widest uppercase hover:bg-neutral-200 transition-colors flex items-center gap-2"
              >
                <span>EXPLORE_SPOTLIGHT_SYSTEMS</span>
                <span>↓</span>
              </a>
              <a
                href="#archive"
                className="px-6 py-3 border border-white/20 hover:border-white font-mono text-xs tracking-widest uppercase transition-colors flex items-center gap-2"
              >
                <span>VIEW_COMPLETE_REGISTRY ({PROJECTS.length})</span>
                <span>→</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Telemetry marquee */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/60 backdrop-blur-sm overflow-hidden py-2 pointer-events-none" aria-hidden="true">
            <div className="marquee flex whitespace-nowrap font-mono text-[10px] tracking-[0.2em] uppercase text-white/35">
              {[0, 1].map((n) => (
                <span key={n} className="shrink-0 pr-8">
                  SYS.34 MICROARM-35 // GWR APPLICATION FILED OCT 2026 - WORK IN PROGRESS /// SYS.01 TINY TITAN 95MM HUMANOID // ATTEMPT CONCLUDED /// SYS.02 BENCHTOP CT SCANNER /// {PROJECTS.length} SYSTEMS IN REGISTRY /// HACKADAY + HACKSTER.IO COVERAGE /// KILIMANJARO 5895M SUMMITED ///
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: Spotlight Showcase */}
        <section
          id="spotlight"
          className="p-6 md:p-12 lg:p-16 space-y-12 md:space-y-16 relative border-b border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 gap-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-4xl italic">SPOTLIGHT_SYSTEMS</h2>
              <span className="text-meta text-[10px] opacity-40">// PRIMARY_DEEP_RESEARCH</span>
            </div>
            <span className="text-meta">INDEX/01</span>
          </div>

          <div className="grid grid-cols-1 gap-12 md:gap-20">
            {spotlightProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="group border border-white/15 bg-neutral-950/40 p-1 border-technical hover:border-white/40 hover:shadow-[0_0_60px_rgba(255,255,255,0.07)] transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-white/10">
                  {/* Schematic Blueprint Canvas */}
                  <div className="lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[360px] bg-neutral-950 border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden">
                    <SchematicGraphic type={project.schematicType} />
                    <div className="absolute bottom-3 left-3 text-[10px] font-mono text-white/40 bg-black/70 px-2 py-0.5 border border-white/10">
                      SYS_IDENT: {project.id} // {project.category}
                    </div>
                  </div>

                  {/* Specification Quick-Read Sidebar */}
                  <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-6 bg-black/60 font-mono">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-[10px] text-white/50">
                        <span>YEAR: {project.year}</span>
                        <span className="px-2 py-0.5 border border-emerald-500/40 text-emerald-400">
                          {project.status}
                        </span>
                      </div>

                      <div className="text-meta text-[10px] tracking-widest">{project.category}</div>
                      <h3 className="text-2xl md:text-3xl heading-bold italic tracking-tighter">
                        {project.title}
                      </h3>
                      <div className="text-xs text-white/50 tracking-wider">
                        {project.subtitle}
                      </div>

                      {/* Top 3 Technical Specs */}
                      <div className="space-y-2 pt-2 border-t border-white/10">
                        {project.technicalSpecs.slice(0, 3).map((spec, i) => (
                          <div key={i} className="text-xs flex flex-col">
                            <span className="text-[10px] text-white/40 uppercase tracking-widest">
                              {spec.label}
                            </span>
                            <span className="text-[11px] text-white/90">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 px-5 py-3 border border-white bg-white text-black hover:bg-neutral-200 transition-colors text-[10px] tracking-widest uppercase font-bold text-center whitespace-nowrap"
                      >
                        FULL_SPECIFICATION →
                      </button>
                      {project.links.length > 0 && (
                        <a
                          href={project.links[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-3 border border-white/20 hover:border-white transition-colors text-[10px] tracking-widest uppercase text-white/80 text-center flex items-center justify-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <span>{project.links[0].label}</span>
                          <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Lower Detail Band */}
                <div className="p-6 md:p-8 space-y-4 bg-black/40">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] border border-white/15 px-2 py-0.5 font-mono uppercase text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="max-w-4xl text-sm md:text-base opacity-80 leading-relaxed font-light">
                    {project.shortDescription}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 3: Systems Registry Archive (All Canonical Systems) */}
        <section
          id="archive"
          className="p-6 md:p-12 lg:p-16 space-y-8 md:space-y-12 relative border-b border-white/10"
        >
          {/* Header & Counters */}
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 gap-4">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 className="text-2xl sm:text-3xl md:text-4xl italic">SYSTEMS_REGISTRY</h2>
                <span className="text-meta text-[10px] opacity-40">// ARCHIVAL_INVENTORY</span>
              </div>
              <div className="text-meta text-[10px] text-white/50 mt-1">
                ALL {PROJECTS.length} CANONICAL ENGINEERING & RESEARCH PROJECTS
              </div>
            </div>
            <div className="text-meta text-xs">
              SHOWING: <span className="text-white font-bold">{filteredProjects.length}</span> OF {PROJECTS.length}
            </div>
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
          {filteredProjects.length === 0 ? (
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
              {filteredProjects.map((project) => (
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
        </section>

        {/* SECTION 4: Capabilities & Experience */}
        <section
          id="capabilities"
          className="p-6 md:p-12 lg:p-16 border-t border-white/10 bg-black relative"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 mb-8 md:mb-12 gap-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-4xl italic">CAPABILITIES</h2>
              <span className="text-meta text-[10px] opacity-40">// DETAIL_LAYER</span>
            </div>
            <span className="text-meta">CORE_STACK</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
            <div className="space-y-4">
              <div className="text-meta">ARCH // 01</div>
              <h4 className="text-lg md:text-xl font-mono font-bold italic">AGENTIC_SYSTEMS</h4>
              <p className="text-xs opacity-60 uppercase leading-relaxed font-mono">
                Autonomous workflows, LLM orchestration, Model Context Protocol (MCP), reverse engineering agents, code audit systems.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-meta">DEV // 02</div>
              <h4 className="text-lg md:text-xl font-mono font-bold italic">HARDWARE_&_FABRICATION</h4>
              <p className="text-xs opacity-60 uppercase leading-relaxed font-mono">
                High-voltage electronics, microwave transformer rewinding, FEA topology optimization in SolidWorks, vacuum/plasma systems, micro-servo robotics.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-meta">SYSTEMS // 03</div>
              <h4 className="text-lg md:text-xl font-mono font-bold italic">RF_&_EMBEDDED</h4>
              <p className="text-xs opacity-60 uppercase leading-relaxed font-mono">
                Software Defined Radio (HackRF One), satellite telemetry, BLE Nordic UART, ESP32 flight controllers, Ring-0 kernel drivers.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-px bg-white/10 border border-white/10 font-mono">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col md:flex-row justify-between p-6 md:p-8 bg-black hover:bg-neutral-900 transition-all duration-300 group cursor-default gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-start md:items-center space-x-4 md:space-x-8">
                    <span className="text-meta opacity-30 group-hover:opacity-100 min-w-[20px]">
                      0{i + 1}
                    </span>
                    <span className="text-xl md:text-2xl heading-bold italic">{item.role}</span>
                  </div>
                  <div className="text-xs text-white/50 pl-9 md:pl-12 font-sans font-light">
                    {item.desc}
                  </div>
                </div>
                <div className="flex flex-col md:flex-row md:space-x-8 lg:space-x-12 md:items-center gap-2 md:gap-0 pl-9 md:pl-0">
                  <span className="text-xs md:text-sm opacity-50 font-mono uppercase tracking-widest">
                    {item.org}
                  </span>
                  <span className="text-meta md:w-auto md:text-right whitespace-nowrap shrink-0">{item.period}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 5: About */}
        <section
          id="about"
          className="p-6 md:p-12 lg:p-16 border-t border-white/10 bg-black relative"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 mb-8 md:mb-12 gap-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-4xl italic">ABOUT</h2>
              <span className="text-meta text-[10px] opacity-40">// OPERATOR_PROFILE</span>
            </div>
            <span className="text-meta">INDEX/05</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14">
            {/* Portrait card */}
            <div className="lg:col-span-4">
              <div className="border border-white/15 bg-neutral-950/60 p-3 space-y-3">
                <div className="bg-white p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/headshot.jpg"
                    alt="Portrait of Lidor Shimoni"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-white/40 tracking-widest uppercase px-1 pb-1">
                  <span>OPERATOR: LIDOR_SHIMONI</span>
                  <span>LOC: {SITE.location.toUpperCase()}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 font-mono">
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-2.5 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors text-[10px] tracking-widest uppercase"
                >
                  LINKEDIN ↗
                </a>
                <a
                  href="/achievements/"
                  className="flex-1 text-center px-4 py-2.5 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors text-[10px] tracking-widest uppercase"
                >
                  ACHIEVEMENTS →
                </a>
              </div>
            </div>

            {/* Bio + skills */}
            <div className="lg:col-span-8 space-y-6">
              <div className="text-meta">{SITE.roles.join(" // ")}</div>
              {BIO.long.map((para, i) => (
                <p key={i} className="text-sm md:text-base text-white/75 leading-relaxed font-sans font-light">
                  {para}
                </p>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pt-4 border-t border-white/10 font-mono">
                {BIO.skills.map((skill) => (
                  <div key={skill} className="flex items-start gap-2 text-[11px] text-white/70 uppercase tracking-wide">
                    <span className="text-white/40 select-none">›</span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
              <div className="text-[10px] font-mono text-white/40 tracking-widest uppercase pt-2">
                LANGUAGES: {SITE.languages.join(" / ").toUpperCase()}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: Press */}
        <section
          id="press"
          className="p-6 md:p-12 lg:p-16 border-t border-white/10 bg-black relative"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 mb-8 md:mb-12 gap-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-4xl italic">PRESS</h2>
              <span className="text-meta text-[10px] opacity-40">// EXTERNAL_COVERAGE</span>
            </div>
            <span className="text-meta">INDEX/06</span>
          </div>

          <div className="space-y-px bg-white/10 border border-white/10 font-mono">
            {PRESS.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col md:flex-row justify-between p-6 md:p-8 bg-black hover:bg-neutral-900 transition-all duration-300 group gap-3"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-4">
                    <span className="text-meta opacity-30 group-hover:opacity-100 min-w-[20px]">
                      0{i + 1}
                    </span>
                    <span className="text-base md:text-lg heading-bold italic tracking-tight group-hover:text-white">
                      {item.title}
                    </span>
                  </div>
                  <div className="text-xs text-white/50 pl-9 font-sans font-light">
                    {item.note}
                  </div>
                </div>
                <div className="flex flex-row md:flex-col md:items-end justify-between gap-1 pl-9 md:pl-0 shrink-0">
                  <span className="text-xs md:text-sm opacity-60 font-mono uppercase tracking-widest">
                    {item.outlet}
                  </span>
                  <span className="text-meta">{item.date} ↗</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 7: Contact */}
        <section
          id="contact"
          className="p-6 md:p-12 lg:p-16 border-t border-white/10 bg-black relative"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 mb-8 md:mb-12 gap-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-4xl italic">CONTACT</h2>
              <span className="text-meta text-[10px] opacity-40">// OPEN_CHANNEL</span>
            </div>
            <span className="text-meta">INDEX/07</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14">
            <div className="space-y-3 font-mono">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center justify-between border border-white/15 hover:border-white px-5 py-4 transition-colors group"
              >
                <span className="text-[10px] tracking-widest text-white/60 group-hover:text-white">EMAIL</span>
                <span className="text-xs text-white/90">{SITE.email} ✉</span>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/15 hover:border-white px-5 py-4 transition-colors group"
              >
                <span className="text-[10px] tracking-widest text-white/60 group-hover:text-white">WHATSAPP</span>
                <span className="text-xs text-white/90">MESSAGE_ME ↗</span>
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/15 hover:border-white px-5 py-4 transition-colors group"
              >
                <span className="text-[10px] tracking-widest text-white/60 group-hover:text-white">LINKEDIN</span>
                <span className="text-xs text-white/90">/in/lidorshimoni ↗</span>
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/15 hover:border-white px-5 py-4 transition-colors group"
              >
                <span className="text-[10px] tracking-widest text-white/60 group-hover:text-white">GITHUB</span>
                <span className="text-xs text-white/90">@lidorshimoni ↗</span>
              </a>
            </div>
            <ContactForm />
          </div>
        </section>

        {/* SECTION 8: Footer */}
        <footer
          id="contact"
          className="p-6 md:p-12 border-t border-white/10 flex flex-col md:flex-row justify-between md:items-center text-meta bg-black gap-6 font-mono"
        >
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-[10px] md:text-[10px]">
              REGISTRY_STATUS: ACTIVE // LAST_VERIFIED: {new Date().toISOString().split("T")[0]}
            </span>
          </div>

          <div className="flex flex-wrap gap-6 md:gap-10">
            <a
              href="https://github.com/lidorshimoni"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors cursor-pointer min-h-[44px] flex items-center gap-1"
            >
              <span>GITHUB</span>
              <span className="text-xs">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/lidorshimoni/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors cursor-pointer min-h-[44px] flex items-center gap-1"
            >
              <span>LINKEDIN</span>
              <span className="text-xs">↗</span>
            </a>
            <a
              href="https://wa.me/972556622076"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors cursor-pointer min-h-[44px] flex items-center gap-1"
            >
              <span>WHATSAPP</span>
              <span className="text-xs">↗</span>
            </a>
            <a
              href="/achievements/"
              className="hover:text-white transition-colors cursor-pointer min-h-[44px] flex items-center gap-1"
            >
              <span>ACHIEVEMENTS</span>
              <span className="text-xs">→</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="hover:text-white transition-colors cursor-pointer font-bold min-h-[44px] flex items-center gap-1"
            >
              <span>CONTACT_INIT ({SITE.email})</span>
              <span className="text-xs">✉</span>
            </a>
          </div>
        </footer>
      </main>

      {/* Detail Modal Component */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
    </MotionConfig>
  );
}

