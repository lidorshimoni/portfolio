"use client";
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "../data/projects";
import { SchematicGraphic } from "./SchematicGraphic";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div key="project-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-black border border-white/20 flex flex-col shadow-2xl overflow-hidden font-mono"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/15 bg-neutral-950/80">
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-white/50 tracking-widest">{project.id}</span>
              <span className="text-white/20">|</span>
              <span className="text-[10px] uppercase tracking-wider text-white/60">
                {project.category}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 border border-white/20 text-[10px] tracking-wider text-white/80">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                {project.status}
              </span>
            </div>

            <button
              onClick={onClose}
              className="px-3 py-1 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors text-[10px] tracking-widest uppercase flex items-center gap-1.5"
              aria-label="Close modal"
            >
              <span>CLOSE</span>
              <span className="text-xs">✕</span>
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="flex-1 overflow-y-auto divide-y divide-white/10">
            {/* Visual Schematic Header */}
            <div className="relative aspect-[21/9] sm:aspect-[24/9] md:h-64 bg-neutral-950/60 overflow-hidden border-b border-white/10">
              {project.images && project.images.length > 0 ? (
                <img
                  src={project.images[0].src}
                  alt={project.images[0].caption}
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-90"
                />
              ) : (
                <SchematicGraphic type={project.schematicType} />
              )}
              
              <div className="absolute top-3 right-3 text-[10px] text-white/40 border border-white/10 px-2 py-0.5 bg-black/60">
                YEAR: {project.year}
              </div>
            </div>

            {/* Title & Overview */}
            <div className="p-6 md:p-8 space-y-4">
              <div>
                <h2 id="modal-title" className="text-2xl sm:text-3xl md:text-4xl heading-bold italic tracking-tighter text-white">
                  {project.title}
                </h2>
                <div className="text-xs md:text-sm text-white/50 tracking-widest uppercase mt-1">
                  {project.subtitle}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] border border-white/20 px-2 py-0.5 uppercase tracking-wider text-white/80 bg-white/[0.02]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Short summary callout */}
              <p className="text-sm md:text-base text-white/90 leading-relaxed font-light border-l-2 border-white/40 pl-4 py-1 italic bg-white/[0.01]">
                {project.shortDescription}
              </p>
            </div>

            {/* Technical Specifications Matrix */}
            <div className="p-6 md:p-8 space-y-4 bg-neutral-950/30">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-meta text-[10px] tracking-widest text-white/70">// HARDWARE & ARCHITECTURE SPECIFICATIONS</span>
                <span className="text-[10px] text-white/30">TELEMETRY_REF_01</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-2">
                {project.technicalSpecs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col border-b border-white/5 pb-2 text-xs"
                  >
                    <span className="text-[10px] tracking-wider uppercase text-white/40 font-mono">
                      {spec.label}
                    </span>
                    <span className="text-[11px] md:text-xs text-white/90 font-mono mt-0.5">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deep Technical Rationale */}
            <div className="p-6 md:p-8 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-meta text-[10px] tracking-widest text-white/70">// ENGINEERING_NOTES & IMPLEMENTATION</span>
                <span className="text-[10px] text-white/30">CANONICAL_LOG</span>
              </div>

              <div className="text-xs md:text-sm text-white/75 leading-relaxed font-sans font-light whitespace-pre-line pt-2">
                {project.detailedDescription}
              </div>
            </div>

            {/* Highlights & Innovations */}
            <div className="p-6 md:p-8 space-y-3 bg-neutral-950/30">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-meta text-[10px] tracking-widest text-white/70">// KEY_INNOVATIONS & BENCHMARKS</span>
                <span className="text-[10px] text-white/30">VERIFIED_METRICS</span>
              </div>

              <ul className="space-y-2.5 pt-2">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-white/80">
                    <span className="text-white/40 mt-0.5 select-none">›</span>
                    <span className="leading-snug">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Action Links Bar */}
          <div className="p-4 sm:p-5 border-t border-white/15 bg-neutral-950 flex flex-wrap items-center justify-between gap-3">
            <div className="text-[10px] text-white/40 uppercase tracking-widest">
              SYSTEM_STATUS: ARCHIVED_IN_REGISTRY
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`/projects/${project.id.toLowerCase()}/`}
                className="px-4 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-200 text-[10px] tracking-widest uppercase inline-flex items-center gap-1.5"
              >
                <span>SHARE_PAGE</span>
                <span className="text-xs">↗</span>
              </a>
              {project.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-200 text-[10px] tracking-widest uppercase inline-flex items-center gap-1.5"
                >
                  <span>{link.label}</span>
                  <span className="text-xs">↗</span>
                </a>
              ))}
              <button
                onClick={onClose}
                className="px-4 py-2 border border-white/10 hover:border-white/40 text-[10px] tracking-widest uppercase text-white/60 hover:text-white transition-colors"
              >
                RETURN
              </button>
            </div>
          </div>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
}
