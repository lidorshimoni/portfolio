"use client";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    id: "PROJECT_01",
    title: "SHELFIE",
    subtitle: "3D GENERATIVE RECONSTRUCTION",
    tags: ["ZBRUSH", "REACT", "AWS"],
    description: "Custom 3D-printed figurines generated from multi-photo analysis. Modular packaging and high-fidelity rendering pipeline."
  },
  {
    id: "PROJECT_02",
    title: "AI ADOPTION",
    subtitle: "UNIT-WIDE AGENTIC SYSTEMS",
    tags: ["LLM", "RAG", "PYTHON"],
    description: "Leading AI implementation across IDF units. Scaling coding assistance and automated code review agentic systems."
  }
];

export default function Home() {
  return (
    <div className="flex min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Sidebar Nav */}
      <nav className="w-64 border-r border-white/10 p-8 flex flex-col justify-between fixed h-full bg-black z-20">
        <div className="space-y-12">
          <div className="text-xl heading-bold tracking-tighter">LIDOR SHIMONI</div>
          <div className="flex flex-col space-y-4 text-meta">
            <a href="#projects" className="hover:text-white transition-colors cursor-pointer">/ PROJECTS</a>
            <a href="#capabilities" className="hover:text-white transition-colors cursor-pointer">/ CAPABILITIES</a>
            <a href="#profile" className="hover:text-white transition-colors cursor-pointer">/ PROFILE</a>
            <a href="#contact" className="hover:text-white transition-colors cursor-pointer">/ INQUIRY</a>
          </div>
        </div>
        
        <div className="text-meta space-y-1">
          <div>LOC: KIRYAT_GAT_IL</div>
          <div>TZ: IST_UTC+2</div>
          <div>STATUS: SYS_OPERATIONAL</div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 ml-64 technical-grid">
        {/* Hero Section */}
        <section className="h-[70vh] border-b border-white/10 p-12 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-[12rem] leading-[0.8] mb-8">SYSTEMS<br/>ARCHITECT</h1>
            <p className="max-w-md text-sm opacity-60 uppercase font-mono">
              Engineering high-fidelity agentic systems and R&D pipelines with a focus on autonomous execution and scalable architecture.
            </p>
          </motion.div>
        </section>

        {/* Projects Grid */}
        <section id="projects" className="p-12 space-y-24">
          <div className="flex justify-between items-end border-b border-white/10 pb-4">
            <h2 className="text-4xl">SELECTED_WORKS</h2>
            <span className="text-meta">INDEX/02</span>
          </div>

          <div className="grid grid-cols-1 gap-24">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative border border-white/5 bg-white/[0.02] p-1 border-technical"
              >
                <div className="aspect-video bg-neutral-900 border-b border-white/10 overflow-hidden relative">
                   {/* Placeholder for technical visualization */}
                   <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <div className="w-full h-[1px] bg-white rotate-45"></div>
                      <div className="w-full h-[1px] bg-white -rotate-45"></div>
                   </div>
                </div>
                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-meta mb-2">{project.id}</div>
                      <h3 className="text-6xl mb-1">{project.title}</h3>
                      <div className="text-sm opacity-40 font-mono italic">{project.subtitle}</div>
                    </div>
                    <div className="text-right">
                       <button className="px-6 py-3 border border-white/20 hover:bg-white hover:text-black transition-all text-meta">
                         VIEW PROJECT / 0{index + 1}
                       </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] border border-white/10 px-2 py-0.5 rounded-full font-mono opacity-50">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="max-w-xl text-sm opacity-70 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience / Telemetry */}
        <section id="capabilities" className="p-12 border-t border-white/10 bg-neutral-950">
           <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-12">
            <h2 className="text-4xl">TELEMETRY</h2>
            <span className="text-meta">CORE_LOGS</span>
          </div>
          
          <div className="space-y-1">
            {[
              { role: "AI ADOPTION LEAD", org: "IDF UNIT", period: "2024 - PRES" },
              { role: "R&D TEAM LEADER", org: "TEAM SAKURA", period: "2022 - 2024" },
              { role: "FOUNDER", org: "SHELFIE", period: "2024 - PRES" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between p-6 border border-white/5 hover:bg-white/5 transition-colors group cursor-default border-technical">
                <div className="flex items-center space-x-8">
                  <span className="text-meta opacity-20 group-hover:opacity-100">0{i+1}</span>
                  <span className="text-xl heading-bold">{item.role}</span>
                </div>
                <div className="text-right flex space-x-12 items-center">
                  <span className="text-sm opacity-40 font-mono uppercase">{item.org}</span>
                  <span className="text-meta w-32">{item.period}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="p-12 border-t border-white/10 flex justify-between items-center text-meta">
          <div>SYSTEM_VERSION: 2026.3.30</div>
          <div className="flex space-x-8">
             <a className="hover:text-white transition-colors cursor-pointer">LINKEDIN</a>
             <a className="hover:text-white transition-colors cursor-pointer">CONTACT_INIT</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
