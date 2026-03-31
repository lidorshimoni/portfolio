"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  
  return (
    <div className="flex min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-6 left-6 z-50 lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
        aria-label="Toggle menu"
      >
        <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>

      {/* Sidebar Nav */}
      <AnimatePresence>
        {(mobileMenuOpen || true) && (
          <motion.nav
            initial={{ x: -280 }}
            animate={{ x: mobileMenuOpen ? 0 : 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`w-64 border-r border-white/10 p-8 flex flex-col justify-between fixed h-full bg-black z-40 
              ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
              transition-transform duration-300 ease-out lg:translate-x-0`}
          >
            <div className="space-y-12">
              <div className="text-xl heading-bold tracking-tighter">LIDOR SHIMONI</div>
              <div className="flex flex-col space-y-4 text-meta">
                <a 
                  href="#home" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-2 flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-white/40"></span>
                  / HOME
                </a>
                <a 
                  href="#projects" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-2 flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-white/40"></span>
                  / PROJECTS
                </a>
                <a 
                  href="#capabilities" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors cursor-pointer py-2 flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-white/40"></span>
                  / CAPABILITIES
                </a>
              </div>
            </div>
            
            <div className="text-meta space-y-1">
              <div>LOC: KIRYAT_GAT_IL</div>
              <div>TZ: IST_UTC+2</div>
              <div>STATUS: SYS_OPERATIONAL</div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 technical-grid relative">
        
        {/* Inverted Funnel Depth Indicator */}
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
          <div className="flex items-center gap-3 group">
            <span className="text-meta text-[8px] opacity-0 group-hover:opacity-100 transition-opacity">01_HOME</span>
            <div className="w-12 h-[1px] bg-white/20"></div>
          </div>
          <div className="flex items-center gap-3 group">
            <span className="text-meta text-[8px] opacity-0 group-hover:opacity-100 transition-opacity">02_PROJECTS</span>
            <div className="w-8 h-[1px] bg-white/30"></div>
          </div>
          <div className="flex items-center gap-3 group">
            <span className="text-meta text-[8px] opacity-0 group-hover:opacity-100 transition-opacity">03_CAPABILITIES</span>
            <div className="w-4 h-[1px] bg-white/40"></div>
          </div>
        </div>
        {/* Hero Section */}
        <section id="home" className="min-h-screen border-b border-white/10 p-6 md:p-12 flex flex-col justify-center relative overflow-hidden">
          {/* Depth Indicator - Widest */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div 
              className="text-meta mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              SYSTEMS_ARCHITECT // R&D_LEAD
            </motion.div>
            <h1 className="text-[clamp(3rem,15vw,14rem)] leading-[0.85] mb-8 md:mb-12 tracking-tighter">
              BEYOND<br/>CODE
            </h1>
            <motion.p 
              className="max-w-md text-sm md:text-base opacity-60 uppercase font-mono leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Engineering high-fidelity agentic systems and R&D pipelines with a focus on autonomous execution and scalable architecture.
            </motion.p>
            
            {/* Scroll indicator */}
            <motion.div 
              className="mt-12 md:mt-16 flex items-center gap-4 text-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <div className="w-8 h-[1px] bg-white/40"></div>
              <span className="text-[8px]">SCROLL_TO_EXPLORE</span>
            </motion.div>
          </motion.div>
        </section>

        {/* Projects Grid */}
        <section id="projects" className="p-6 md:p-12 space-y-16 md:space-y-24 relative">
          {/* Depth Indicator - Medium */}
          <div className="absolute top-0 left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          
          <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 gap-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-4xl italic">SELECTED_WORKS</h2>
              <span className="text-meta text-[8px] opacity-40">// FOCUS_LAYER</span>
            </div>
            <span className="text-meta">INDEX/02</span>
          </div>

          <div className="grid grid-cols-1 gap-16 md:gap-32">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="group relative border border-white/5 bg-white/[0.01] p-1 border-technical hover:bg-white/[0.03] hover:border-white/20 transition-all duration-500"
              >
                <div className="aspect-[21/9] md:aspect-[21/9] bg-neutral-950 border-b border-white/10 overflow-hidden relative">
                   {/* Technical Overlay */}
                   <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 technical-grid"></div>
                      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white"></div>
                      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white"></div>
                   </div>
                   <div className="absolute bottom-4 right-4 text-[8px] font-mono opacity-30">
                      IMG_ASSET_{project.id} // RESOLUTION: 4K_RAW
                   </div>
                </div>
                <div className="p-6 md:p-12 space-y-6 md:space-y-8">
                  <div className="flex flex-col md:flex-row justify-between md:items-start gap-6">
                    <div>
                      <div className="text-meta mb-4">{project.id}</div>
                      <h3 className="text-4xl md:text-6xl lg:text-8xl mb-2 tracking-tighter italic">{project.title}</h3>
                      <div className="text-xs md:text-sm opacity-40 font-mono tracking-widest">{project.subtitle}</div>
                    </div>
                    <div className="text-left md:text-right">
                       <button className="px-6 md:px-8 py-3 md:py-4 border border-white/10 hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-meta text-xs md:text-[10px] min-h-[44px] group/btn">
                         <span className="inline-block group-hover/btn:translate-x-1 transition-transform duration-300">
                           ENTER_CASE_STUDY →
                         </span>
                       </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] md:text-[10px] border border-white/20 px-2 md:px-3 py-1 font-mono uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="max-w-2xl text-base md:text-lg opacity-80 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience / Telemetry */}
        <section id="capabilities" className="p-6 md:p-12 border-t border-white/10 bg-black relative">
           {/* Depth Indicator - Narrowest (most focused) */}
           <div className="absolute top-0 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
           
           <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-4 mb-8 md:mb-12 gap-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-4xl italic">CAPABILITIES</h2>
              <span className="text-meta text-[8px] opacity-40">// DETAIL_LAYER</span>
            </div>
            <span className="text-meta">CORE_STACK</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
            <div className="space-y-4">
              <div className="text-meta">ARCH // 01</div>
              <h4 className="text-lg md:text-xl">AGENTIC_SYSTEMS</h4>
              <p className="text-xs opacity-50 uppercase leading-relaxed">Autonomous workflows, RAG, tool-use agents, multi-model orchestration.</p>
            </div>
            <div className="space-y-4">
              <div className="text-meta">DEV // 02</div>
              <h4 className="text-lg md:text-xl">R&D_LEADERSHIP</h4>
              <p className="text-xs opacity-50 uppercase leading-relaxed">Team scaling, CI/CD, architectural oversight, MVP strategy.</p>
            </div>
            <div className="space-y-4">
              <div className="text-meta">DESIGN // 03</div>
              <h4 className="text-lg md:text-xl">PHYSICAL_DIGITAL</h4>
              <p className="text-xs opacity-50 uppercase leading-relaxed">ZBrush rendering, 3D print pipelines, high-fidelity UI/UX.</p>
            </div>
          </div>

          <div className="space-y-px bg-white/10 border border-white/10">
            {[
              { role: "AI ADOPTION LEAD", org: "IDF UNIT", period: "2024 - PRES" },
              { role: "R&D TEAM LEADER", org: "TEAM SAKURA", period: "2022 - 2024" },
              { role: "FOUNDER", org: "SHELFIE", period: "2024 - PRES" }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col md:flex-row justify-between p-6 md:p-8 bg-black hover:bg-neutral-900 transition-all duration-300 group cursor-default gap-4"
              >
                <div className="flex items-start md:items-center space-x-6 md:space-x-12">
                  <span className="text-meta opacity-20 group-hover:opacity-100 min-w-[20px]">0{i+1}</span>
                  <span className="text-xl md:text-2xl heading-bold italic">{item.role}</span>
                </div>
                <div className="flex flex-col md:flex-row md:space-x-8 lg:space-x-16 md:items-center gap-2 md:gap-0">
                  <span className="text-xs md:text-sm opacity-40 font-mono uppercase tracking-widest">{item.org}</span>
                  <span className="text-meta md:w-32">{item.period}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <footer className="p-6 md:p-12 border-t border-white/10 flex flex-col md:flex-row justify-between md:items-center text-meta bg-black gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[9px] md:text-[10px]">LAST_UPDATE: {new Date().toISOString().split('T')[0]}</span>
          </div>
          <div className="flex flex-wrap gap-6 md:gap-12">
             <a className="hover:text-white transition-colors cursor-pointer min-h-[44px] flex items-center">LINKEDIN</a>
             <a className="hover:text-white transition-colors cursor-pointer min-h-[44px] flex items-center">GITHUB</a>
             <a className="hover:text-white transition-colors cursor-pointer font-bold min-h-[44px] flex items-center">CONTACT_INIT</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
