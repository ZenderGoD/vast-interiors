"use client";

import { motion } from "framer-motion";
import { Upload, ArrowRight, Shield } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <nav className="absolute top-0 w-full flex justify-between items-center p-8 max-w-7xl">
        <div className="flex items-center gap-2 tracking-[0.2em] font-light text-white text-sm">
          <Shield size={16} strokeWidth={1} />
          <span>VAST</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] font-light hidden sm:block">
          Autonomous Digital Vision
        </div>
      </nav>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-extralight tracking-tight text-white mb-6">
          Architectural <span className="text-red-950/40 italic">Essence.</span>
        </h1>
        <p className="text-sm md:text-base font-light tracking-[0.1em] max-w-md mx-auto mb-12 leading-relaxed">
          Upload your void. Receive your vision. <br/>
          Artificial intelligence for the modern minimalist.
        </p>

        <div className="group relative cursor-pointer mx-auto w-full max-w-sm">
          <div className="border border-white/5 bg-white/[0.02] p-16 flex flex-col items-center gap-4 hover:border-red-900/30 transition-all duration-700">
            <Upload size={32} strokeWidth={0.5} className="group-hover:text-red-900 transition-colors duration-700" />
            <span className="text-[10px] uppercase tracking-[0.4em] font-light">Initialize Scan</span>
          </div>
        </div>
      </motion.div>

      <footer className="absolute bottom-12 w-full flex justify-center overflow-hidden h-4 italic">
         <div className="text-[8px] uppercase tracking-[1em] text-white/5 whitespace-nowrap animate-pulse">
            SHIELD-ZIYA / CORE / ARCHITECTURE / B2C
         </div>
      </footer>
    </main>
  );
}
