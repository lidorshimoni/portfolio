"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-start justify-center p-24 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h1 className="text-8xl mb-4 leading-none">Lidor Shimoni</h1>
        <p className="text-xl font-mono opacity-60 mb-12">AI ADOPTION LEAD • FOUNDER • SYSTEMS ARCHITECT</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full mt-12">
        <section id="projects">
          <h2 className="text-2xl mb-6 border-b border-black/10 dark:border-white/10 pb-2">Selected Impact</h2>
          <div className="space-y-4">
            <div className="p-6 border border-black/10 dark:border-white/10 glass">
              <h3 className="text-lg mb-2">Shelfie</h3>
              <p className="text-sm opacity-80">Custom 3D-printed figurines from photos. Modular packaging & ZBrush pipelines.</p>
            </div>
            <div className="p-6 border border-black/10 dark:border-white/10 glass">
              <h3 className="text-lg mb-2">IDF AI Adoption</h3>
              <p className="text-sm opacity-80">Scaling agentic systems and RAG architectures across unit-wide unit-wide R&D teams.</p>
            </div>
          </div>
        </section>

        <section id="experience">
          <h2 className="text-2xl mb-6 border-b border-black/10 dark:border-white/10 pb-2">Telemetry</h2>
          <div className="space-y-4 font-mono text-sm">
            <div className="flex justify-between items-center opacity-80 hover:opacity-100 transition-opacity">
              <span>R&D TEAM LEADER</span>
              <span>2022 — PRES</span>
            </div>
            <div className="flex justify-between items-center opacity-40">
              <span>FOUNDER @ SHELFIE</span>
              <span>2024 — PRES</span>
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-24 w-full flex justify-between items-center font-mono text-xs opacity-40">
        <div>© 2026 SYSTEMS CORE</div>
        <div className="space-x-4">
          <a href="#" className="hover:text-black dark:hover:text-white transition-colors">LINKEDIN</a>
          <a href="#" className="hover:text-black dark:hover:text-white transition-colors">BOOK_HANDSHAKE</a>
        </div>
      </footer>
    </main>
  );
}
