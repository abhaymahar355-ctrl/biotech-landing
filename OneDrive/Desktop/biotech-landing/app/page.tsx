"use client";

import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Zap,
  CheckCircle2,
  Send,
  Sparkles,
  Dna,
  Cpu,
  Microscope,
  Terminal,
  ShieldCheck,
  Activity,
  ChevronRight,
  Lock
} from "lucide-react";
import { Navbar } from "./components/Navbar";
import { InteractiveSequencer } from "./components/InteractiveSequencer";
import { BiotechCard } from "./components/BiotechCard";
import { DemoModal } from "./components/DemoModal";
import { FloatingBioGraphic } from "./components/FloatingBioGraphic";
import { LiveTelemetry } from "./components/LiveTelemetry";
import { DnaHelixViewer } from "./components/DnaHelixViewer";
import { TECH_PIPELINES, WORKFLOW_STAGES } from "./constants/data";

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedGene, setSelectedGene] = useState("BRCA1");
  const [terminalLog, setTerminalLog] = useState<string[]>([
    "INIT_NEURAL_ENGINE v4.2...",
    "ANALYZING_TARGET_GENE: BRCA1_EXON_11",
    "CRISPR_OFF_TARGET_SCORE: 0.0021 (PASS)",
    "ALIGNING_BASE_PAIRS: 99.98% MATCH"
  ]);

  const [modalState, setModalState] = useState<{ open: boolean; title: string }>({
    open: false,
    title: ""
  });

  const handleOpenModal = (title: string) => {
    setModalState({ open: true, title });
  };

  const handleContact = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  useEffect(() => {
    const logs = [
      `TARGET_UPDATED: ${selectedGene}_MUTATION_MAP`,
      "COMPUTING_FOLDING_ENERGY: -14.2 kcal/mol",
      "CAS9_BINDING_AFFINITY: OPTIMAL",
      "CUDA_ACCELERATION: 1024 CORES ACTIVE"
    ];
    let i = 0;
    const interval = setInterval(() => {
      setTerminalLog((prev) => [...prev.slice(1), logs[i % logs.length]]);
      i++;
    }, 2500);
    return () => clearInterval(interval);
  }, [selectedGene]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5 } 
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden relative">
      
      {/* Background Image & Effects */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen scale-105"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2000&auto=format&fit=crop')` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/80 via-[#030712]/60 to-[#030712]/90" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-500/30 to-teal-500/10 blur-[140px] rounded-full"
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 blur-[160px] rounded-full"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 px-6 lg:px-12 max-w-7xl mx-auto min-h-[90vh] flex items-center">
        <div className="grid lg:grid-cols-12 gap-12 w-full items-start">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-mono tracking-wider uppercase shadow-[0_0_15px_rgba(16,185,129,0.15)] backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>CRISPR-Cas9 & AI Genomics Pipeline v4.2</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Engineering The Future Of <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                Precision Therapeutics
              </span>
            </h1>

            <p className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed font-sans">
              Accelerating drug discovery and genomic synthesis through high-throughput neural networks and real-time interactive molecular sequencing.
            </p>

            {/* Target Selector */}
            <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl backdrop-blur-md space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <Activity className="w-3.5 h-3.5" /> ACTIVE GENOMIC TARGET
                </span>
                <span>SELECT TARGET STRAIN</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {["BRCA1", "TP53", "EGFR", "CFTR"].map((gene) => (
                  <button
                    key={gene}
                    onClick={() => setSelectedGene(gene)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                      selectedGene === gene
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                    }`}
                  >
                    {gene}
                  </button>
                ))}
              </div>
            </div>

            {/* Terminal */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 font-mono text-xs shadow-2xl relative overflow-hidden backdrop-blur-md">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800/80 text-slate-500 text-[11px]">
                <span className="flex items-center gap-2 text-slate-300">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" /> NEURAL_PIPELINE_CONSOLE
                </span>
                <span className="flex items-center gap-1 text-emerald-400 text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> LIVE REASONING
                </span>
              </div>
              <div className="space-y-1.5 text-slate-300">
                {terminalLog.map((log, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <ChevronRight className="w-3 h-3 text-emerald-500 shrink-0" />
                    <span className={idx === terminalLog.length - 1 ? "text-emerald-400 font-semibold" : "text-slate-400"}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => handleOpenModal("Explore Platform Access")}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-7 py-3.5 rounded-xl font-bold text-xs font-mono tracking-wider uppercase flex items-center gap-2 shadow-[0_0_30px_-5px_rgba(16,185,129,0.4)] transition-all active:scale-95 cursor-pointer"
              >
                <Dna className="w-4 h-4" />
                <span>Launch Sequencer</span>
              </button>
              
              <a 
                href="#pipeline" 
                className="border border-slate-800 bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 px-7 py-3.5 rounded-xl font-bold text-xs font-mono tracking-wider uppercase transition-all flex items-center gap-2 backdrop-blur-md"
              >
                <span>Explore Research</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </a>
            </div>

            {/* Stats */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg font-mono">
              <div>
                <div className="text-2xl font-bold text-emerald-400">99.98%</div>
                <div className="text-xs text-slate-500 font-medium">Sequencing Fidelity</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-cyan-400">1.2ms</div>
                <div className="text-xs text-slate-500 font-medium">CUDA Latency Speed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">ISO-13485</div>
                <div className="text-xs text-slate-500 font-medium">GMP Certified</div>
              </div>
            </div>

            {/* Compliance & Security Trust Banner */}
            <div className="bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-slate-950/80 border border-slate-800/80 rounded-2xl p-4 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-slate-200 tracking-wide">ENTERPRISE BIOPRIVACY & SECURITY</div>
                  <div className="text-[11px] text-slate-400 font-sans">HIPAA Compliant • Zero-Knowledge Genomic Encrypted Storage</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-xl shrink-0">
                <Lock className="w-3.5 h-3.5" />
                <span>256-BIT SECURE</span>
              </div>
            </div>

          </motion.div>

          {/* Right Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 w-full flex flex-col gap-6 items-center"
          >
            <DnaHelixViewer />
            <FloatingBioGraphic />
            <LiveTelemetry />
            <InteractiveSequencer />
          </motion.div>

        </div>
      </section>

      {/* Platform Architecture */}
      <section id="platform" className="py-24 px-6 lg:px-12 bg-slate-950/80 border-y border-slate-800/60 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-emerald-400 text-xs font-extrabold tracking-widest uppercase">Platform Architecture</h2>
            <p className="text-3xl md:text-4xl font-bold tracking-tight">Full-Stack Genomic Engineering</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div onClick={() => handleOpenModal("Inquire: CRISPR Helix Synthesis")} className="cursor-pointer">
              <BiotechCard title="CRISPR Helix Synthesis" description="Advanced molecular modeling for high-fidelity gene editing and targeted nucleotide transitions." icon={<Dna className="w-6 h-6" />} badge="GENOMICS" />
            </div>
            <div onClick={() => handleOpenModal("Inquire: Neural Protein Folding")} className="cursor-pointer">
              <BiotechCard title="Neural Protein Folding" description="Sub-second 3D structure predictions powered by heavy-duty bio-transformers." icon={<Cpu className="w-6 h-6" />} badge="AI CORE" />
            </div>
            <div onClick={() => handleOpenModal("Inquire: Microfluidic Diagnostics")} className="cursor-pointer">
              <BiotechCard title="Microfluidic Diagnostics" description="Real-time optical tracking of cellular reactions in automated lab-on-a-chip channels." icon={<Microscope className="w-6 h-6" />} badge="HARDWARE" />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="technology" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-emerald-400 text-xs font-extrabold tracking-widest uppercase">Deep Tech Stack</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Proprietary Research Engine</h3>
          </div>
          <div className="flex bg-slate-900/90 p-1.5 rounded-xl border border-slate-800 backdrop-blur-md">
            {TECH_PIPELINES.map((tab, idx) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === idx ? "bg-emerald-500 text-slate-950 shadow-md font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.id.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-8 md:p-12 rounded-3xl relative overflow-hidden backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/20">
                  <Zap className="w-3.5 h-3.5" /> MODULE 0{activeTab + 1} ONLINE
                </div>
                <h4 className="text-2xl md:text-3xl font-extrabold">{TECH_PIPELINES[activeTab].title}</h4>
                <p className="text-slate-400 leading-relaxed text-sm md:text-base">{TECH_PIPELINES[activeTab].subtitle}</p>
                <div className="space-y-3 pt-2">
                  {TECH_PIPELINES[activeTab].features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800/80">
                {TECH_PIPELINES[activeTab].metrics.map((m, i) => (
                  <div key={i} className="space-y-1 text-center sm:text-left">
                    <div className="text-[11px] text-slate-500 font-mono">{m.label}</div>
                    <div className="text-xl md:text-2xl font-bold text-emerald-400 font-mono">{m.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Pipeline */}
      <section id="pipeline" className="py-24 px-6 lg:px-12 bg-slate-950/80 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-emerald-400 text-xs font-extrabold tracking-widest uppercase">Pipeline Workflow</h2>
            <p className="text-3xl md:text-4xl font-bold">End-To-End Development Stages</p>
          </div>
          <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid md:grid-cols-4 gap-6">
            {WORKFLOW_STAGES.map((p, i) => (
              <motion.div key={i} variants={itemVariants} whileHover={{ scale: 1.03, y: -5 }} onClick={() => handleOpenModal(`Stage ${p.step}: ${p.title}`)} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 relative group hover:border-emerald-500/40 transition-colors cursor-pointer">
                <div className="text-3xl font-extrabold text-slate-700 group-hover:text-emerald-400 font-mono transition-colors">{p.step}</div>
                <h4 className="text-base font-bold text-white">{p.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="py-20 px-6 lg:px-12 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[{ stat: "10M+", label: "Genes Sequenced" }, { stat: "99.9%", label: "Editing Precision" }, { stat: "50+", label: "Patents Filed" }, { stat: "10x", label: "Faster Discovery" }].map((item, i) => (
            <div key={i} className="space-y-1">
              <div className="text-3xl lg:text-5xl font-extrabold text-emerald-400 font-mono">{item.stat}</div>
              <div className="text-slate-400 text-xs font-medium">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-emerald-400 text-xs font-extrabold tracking-widest uppercase">Trusted by Industry Leaders</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Validated by Top Biotech Labs</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[{ quote: "This platform cut our target identification timeline by nearly 70%. The transformer-based structure prediction is revolutionary.", author: "Dr. Elena Vance", role: "Head of Computational Genomics", lab: "Apex Therapeutics" }, { quote: "The microfluidic automation integration allowed our lab to scale synthesis past 10M base pairs with unprecedented precision.", author: "Marcus Chen", role: "VP of Bio-Foundry Operations", lab: "HelixBio Labs" }, { quote: "An indispensable tool for modern precision therapeutics. It bridges the gap between AI modeling and wet-lab execution seamlessly.", author: "Dr. Sarah Al-Farsi", role: "Chief Scientific Officer", lab: "Synthetix Bio" }].map((item, idx) => (
            <div key={idx} className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl space-y-6 hover:border-emerald-500/40 transition-all backdrop-blur-sm flex flex-col justify-between">
              <p className="text-slate-300 text-sm leading-relaxed italic">"{item.quote}"</p>
              <div className="border-t border-slate-800/80 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white">{item.author}</div>
                  <div className="text-xs text-slate-400">{item.role}</div>
                </div>
                <span className="text-[10px] font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full">{item.lab}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 lg:px-12 max-w-4xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-3xl space-y-8 relative overflow-hidden">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-4xl font-extrabold">Schedule Technical Demo</h2>
            <p className="text-slate-400 text-xs md:text-sm">Connect with our computational genomics engineering team.</p>
          </div>
          {formSubmitted ? (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center text-emerald-400 font-mono text-sm">
              ✓ Consultation request transmitted successfully.
            </div>
          ) : (
            <form onSubmit={handleContact} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" required placeholder="Full Name" className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
                <input type="email" required placeholder="Work Email" className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
              </div>
              <textarea required rows={4} placeholder="Briefly describe your project requirements..." className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
              <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl text-sm transition flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-emerald-500/20 cursor-pointer">
                <span>Submit Technical Inquiry</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>

      <DemoModal isOpen={modalState.open} onClose={() => setModalState({ open: false, title: "" })} title={modalState.title} />

      <footer className="border-t border-slate-800/80 py-8 px-6 text-center text-slate-500 text-xs max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>© 2026 SYNTH-GEN Biotechnology Inc. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-400">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400">Security Specs</a>
        </div>
      </footer>
    </main>
  );
}