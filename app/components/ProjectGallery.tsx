"use client";

import { useState, useEffect, useCallback } from "react";
import type { ProjectImage } from "../data/projects";

export function ProjectGallery({ images, projectId }: { images: ProjectImage[]; projectId: string }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) => {
      setActive((cur) => (cur === null ? null : (cur + dir + images.length) % images.length));
    },
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, step]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className="group relative border border-white/10 hover:border-white/50 bg-neutral-950/60 overflow-hidden text-left transition-colors focus:outline-none focus:border-white"
            aria-label={`Open image: ${img.caption}`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden flex items-center justify-center">
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
            <div className="px-2 py-1.5 border-t border-white/10 text-[9px] md:text-[10px] tracking-wider text-white/50 group-hover:text-white/80 uppercase truncate transition-colors">
              {img.caption}
            </div>
            {img.video && (
              <div className="absolute bottom-8 left-1.5 text-[9px] text-white/80 border border-white/20 bg-black/60 px-1.5 py-0.5 tracking-widest">▶ VIDEO</div>
            )}
            <div className="absolute top-1.5 right-1.5 text-[9px] text-white/40 border border-white/10 bg-black/60 px-1.5 py-0.5">
              {projectId}.{String(idx + 1).padStart(2, "0")}
            </div>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={images[active].caption}
        >
          <div className="absolute top-4 left-4 text-[10px] tracking-widest text-white/50 uppercase">
            {projectId} // MEDIA_{String(active + 1).padStart(2, "0")}_OF_{String(images.length).padStart(2, "0")}
          </div>
          <button
            onClick={close}
            className="absolute top-4 right-4 px-3 py-1.5 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors text-[10px] tracking-widest uppercase"
            aria-label="Close"
          >
            CLOSE ✕
          </button>
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 px-3 py-3 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors text-sm"
                aria-label="Previous image"
              >
                ←
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 px-3 py-3 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-colors text-sm"
                aria-label="Next image"
              >
                →
              </button>
            </>
          )}
          {images[active].video ? (
            <video
              key={images[active].video}
              src={images[active].video}
              poster={images[active].src}
              controls
              playsInline
              preload="metadata"
              className="max-w-full max-h-[80vh] border border-white/15"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              src={images[active].src}
              alt={images[active].caption}
              className="max-w-full max-h-[80vh] object-contain border border-white/15"
              onClick={(e) => e.stopPropagation()}
            />
          )}
          <div className="mt-3 text-[10px] md:text-xs tracking-widest text-white/60 uppercase text-center">
            {images[active].caption}
          </div>
        </div>
      )}
    </>
  );
}
