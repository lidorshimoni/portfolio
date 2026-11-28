import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { SITE } from "../../data/site";

const TITLE = "Diagnosing Toyota Auris Hybrid P0B47-123: Healthy Cells, Corroded BSU Pin";
const REPO = "https://github.com/lidorshimoni/toyota-auris-p0b47-fix";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE.name}`,
  alternates: { canonical: "/projects/auris-p0b47/" },
};

// The write-up text is the repo README, unchanged. Only image paths are rewritten
// so they point at the copies under /assets/projects/auris-p0b47/.
function renderReadme(): string {
  const md = readFileSync(join(process.cwd(), "content", "auris-p0b47.md"), "utf8");
  const html = marked.parse(md, { gfm: true, async: false }) as string;
  return html.replaceAll('src="assets/', 'src="/assets/projects/auris-p0b47/');
}

export default function AurisWriteup() {
  return (
    <div className="project-page">
      <header className="project-nav">
        <a href="/" className="project-brand">LIDOR<span>.</span></a>
        <nav aria-label="Site"><a href="/projects/">Projects</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav>
      </header>
      <main id="project-content" className="project-container">
        <a className="project-back" href="/projects/">← All projects</a>
        <article className="writeup" dangerouslySetInnerHTML={{ __html: renderReadme() }} />
        <p className="writeup-source"><a href={REPO} target="_blank" rel="noopener noreferrer">Source repository and original README ↗</a></p>
      </main>
    </div>
  );
}
