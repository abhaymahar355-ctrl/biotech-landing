"use client";

import { motion } from "framer-motion";
import { Play, Pause, RefreshCw, Dna, Activity, Cpu } from "lucide-react";
import { useSequencer } from "../hooks/useSequencer";

export const InteractiveSequencer = () => {
  const {
    sequence,
    isRunning,
    setIsRunning,
    fidelity,
    activeIdx,
    handleManualMutate,
    handleCellClick,
  } = useSequencer();

  const getBaseStyle = (base: string) => {
    switch (base) {
      case "A":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
      case "T":
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/40";
      case "C":
        return "bg-teal-500/20 text-teal-300 border-teal-500/40";
      case "G":
        return "bg-emerald-400/20 text-emerald-300 border-emerald-400/40";
      default:
        return "bg-slate-800 text-slate-400 border-slate-700";
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl backdrop-blur-xl relative overflow-hidden font-mono">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <Dna className="w-4 h-4 text-emerald-400 animate-spin" />
          <span className="text-xs font-bold text-slate-200 tracking-wider">
            GENOME_SEQUENCER_v4.2
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                isRunning ? "bg-emerald-400" : "bg-amber-400"
              } opacity-75`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isRunning ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
          </span>
          <span className="text-[10px] text-slate-400 font-semibold uppercase">
            {isRunning ? "Live Stream" : "Paused"}
          </span>
        </div>
      </div>

      <div className="py-6 space-y-4">
        <div className="grid grid-cols-7 gap-1.5">
          {sequence.map((base, idx) => {
            const isClicked = activeIdx === idx;
            return (
              <motion.div
                key={idx}
                layout
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleCellClick(idx)}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`h-9 rounded-lg border flex items-center justify-center text-xs font-bold cursor-pointer transition-colors ${getBaseStyle(
                  base
                )} ${
                  isClicked
                    ? "ring-2 ring-white shadow-[0_0_20px_rgba(16,185,129,0.8)] scale-105 bg-emerald-400 text-slate-950"
                    : ""
                }`}
              >
                {base}
              </motion.div>
            );
          })}
        </div>

        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/90 space-y-2">
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" /> Sequencing Fidelity
            </span>
            <span className="text-emerald-400 font-bold">{fidelity}%</span>
          </div>
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full"
              animate={{ width: `${fidelity}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs transition flex items-center gap-1.5 cursor-pointer"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? "Pause" : "Resume"}</span>
          </button>
          <button
            onClick={handleManualMutate}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs transition flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Mutate</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
          <Cpu className="w-3.5 h-3.5 text-slate-400" />
          <span>CUDA Latency: 1.2ms</span>
        </div>
      </div>
    </div>
  );
};