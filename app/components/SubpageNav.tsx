/**
 * Compact nav for subpages: quick access to home sections (About, Contact)
 * without walking back through pages. Added per Lidor's design-fix round
 * (Oct 25, item 3).
 */
export function SubpageNav({ current }: { current?: "projects" | "credits" | "achievements" | "sources" }) {
  const link =
    "inline-flex items-center min-h-[44px] px-3 py-1.5 border transition-colors text-[11px] sm:text-xs tracking-widest";
  const idle = "border-white/20 text-white/70 hover:border-white hover:text-white";
  const active = "border-white text-white";
  return (
    <nav aria-label="Site" className="flex flex-wrap items-center gap-2 font-mono">
      <a href="/" className={`${link} ${idle}`}>
        <span>←</span><span className="ml-2">HOME</span>
      </a>
      <a href="/projects/" className={`${link} ${current === "projects" ? active : idle}`}>PROJECTS</a>
      <a href="/#about" className={`${link} ${idle}`}>ABOUT</a>
      <a href="/#contact" className={`${link} ${idle}`}>CONTACT</a>
    </nav>
  );
}
