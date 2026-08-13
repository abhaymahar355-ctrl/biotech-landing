"use type"; // ya "use client"; agar animations hain
import { ReactNode } from "react";

interface BiotechCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  badge: string;
}

export function BiotechCard({ title, description, icon, badge }: BiotechCardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-4 hover:border-emerald-500/40 transition-all group backdrop-blur-sm">
      <div className="flex justify-between items-center">
        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className="text-[10px] font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full uppercase">
          {badge}
        </span>
      </div>
      <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}