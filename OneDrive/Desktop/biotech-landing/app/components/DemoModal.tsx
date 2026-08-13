"use client";

import React, { useState } from "react";
import { X, CheckCircle, ArrowRight } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export const DemoModal = ({ isOpen, onClose, title }: DemoModalProps) => {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl space-y-6">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="text-xs font-mono text-emerald-400 font-semibold uppercase">Platform Access</div>
          <h3 className="text-xl font-bold text-white">{title || "Enterprise Sandbox Access"}</h3>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
            <div className="text-sm font-semibold text-white">Access Key Generated</div>
            <p className="text-xs text-slate-400">Environment credentials transmitted to enterprise queue.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">ENTERPRISE EMAIL</label>
              <input
                type="email"
                required
                placeholder="researcher@institution.org"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">PRIMARY USE CASE</label>
              <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500">
                <option>Therapeutic Discovery Pipeline</option>
                <option>Microfluidic Target Synthesis</option>
                <option>Bio-Neural Model Benchmarking</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Initialize Environment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};