"use client";

import { motion } from "framer-motion";
import { Dna, Atom } from "lucide-react";

export function FloatingBioGraphic() {
  return (
    <div className="relative w-full h-[380px] flex items-center justify-center">
      {/* Background Neon Glow Rings */}
      <div className="absolute w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute w-44 h-44 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />

      {/* Main Glassmorphism Floating Card */}
      <motion.div
        animate={{
          y: [0, -14, 0],
          rotateX: [0, 5, 0],
          rotateY: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 w-72 h-80 rounded-3xl bg-slate-900/60 border border-slate-700/80 p-6 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col items-center justify-between overflow-hidden group hover:border-emerald-500/50 transition-colors"
      >
        {/* Inner Glowing Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-cyan-500/10 opacity-50 pointer-events-none" />

        {/* Top Badge */}
        <div className="w-full flex justify-between items-center z-10">
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
            LIVE_NODE_3D
          </span>
          <Atom className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: "12s" }} />
        </div>

        {/* Center Floating Rotating DNA Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="relative z-10 p-6 rounded-2xl bg-slate-950/80 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)] flex items-center justify-center my-auto"
        >
          <Dna className="w-20 h-20 text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
        </motion.div>

        {/* Bottom Simulated Data Stream */}
        <div className="w-full z-10 bg-slate-950/90 border border-slate-800 rounded-xl p-3 font-mono text-[11px] space-y-1">
          <div className="flex justify-between text-slate-500">
            <span>HELIX_STATUS</span>
            <span className="text-emerald-400 font-bold">SYNCHRONIZED</span>
          </div>
          <div className="text-slate-300 tracking-widest text-center text-xs">
            0101-ATCG-99.9%
          </div>
        </div>
      </motion.div>
    </div>
  );
}