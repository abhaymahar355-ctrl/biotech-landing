"use client";

import { useState, useEffect } from "react";
import { Activity, Cpu, Zap, Radio } from "lucide-react";

export function LiveTelemetry() {
  const [gpuLoad, setGpuLoad] = useState(88);
  const [seqSpeed, setSeqSpeed] = useState(4.2);
  const [dnaStream, setDnaStream] = useState("ATCGGCTA... ACTG");

  useEffect(() => {
    const interval = setInterval(() => {
      setGpuLoad(Math.floor(Math.random() * (95 - 80 + 1)) + 80);
      setSeqSpeed(+(Math.random() * (4.8 - 3.9) + 3.9).toFixed(2));
      const bases = ["A", "T", "C", "G"];
      let randomSeq = Array.from({ length: 12 }, () => bases[Math.floor(Math.random() * bases.length)]).join("");
      setDnaStream(randomSeq + "...");
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900/80 border border-emerald-500/30 p-6 rounded-2xl backdrop-blur-md space-y-4 font-mono shadow-[0_0_20px_rgba(16,185,129,0.1)] w-full">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Radio className="w-4 h-4 animate-pulse text-emerald-400" />
          <span>Live Telemetry Stream</span>
        </div>
        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-sans font-semibold">
          ACTIVE NODE
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>CUDA Core Load</span>
          </div>
          <div className="text-xl font-bold text-white">{gpuLoad}%</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Seq. Velocity</span>
          </div>
          <div className="text-xl font-bold text-emerald-400">{seqSpeed} GB/s</div>
        </div>
      </div>

      <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 text-xs space-y-1.5">
        <div className="text-slate-500 text-[10px] flex items-center justify-between">
          <span>NUCLEOTIDE_BUFFER_STREAM</span>
          <Activity className="w-3 h-3 text-emerald-400 animate-spin" />
        </div>
        <div className="text-emerald-400 tracking-widest font-bold text-sm overflow-hidden text-ellipsis">
          {dnaStream}
        </div>
      </div>
    </div>
  );
}