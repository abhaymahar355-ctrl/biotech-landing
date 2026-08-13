export interface TechPipeline {
  id: string;
  title: string;
  subtitle: string;
  metrics: { label: string; val: string }[];
  features: string[];
}

export const TECH_PIPELINES: TechPipeline[] = [
  {
    id: "crispr",
    title: "Precision Base Editing Engine",
    subtitle: "Sub-nanometer accuracy nucleotide conversion without collateral double-strand DNA breaks.",
    metrics: [
      { label: "Off-Target Rate", val: "<0.001%" },
      { label: "On-Target Efficiency", val: "99.4%" },
      { label: "Processing Speed", val: "12ms/kb" }
    ],
    features: [
      "Zero-collateral double-strand break suppression",
      "AI-guided gRNA sequence design",
      "Multi-locus multiplexing capability"
    ]
  },
  {
    id: "ai-struct",
    title: "Bio-Neural Molecular Simulator",
    subtitle: "Transformer architectures predicting tertiary protein folding dynamics in real-time.",
    metrics: [
      { label: "Prediction Speed", val: "100x Faster" },
      { label: "pLDDT Score", val: "94.8" },
      { label: "Simulated Mutants", val: "1.2B+" }
    ],
    features: [
      "Real-time ligand binding docking simulation",
      "Electrostatic potential surface mapping",
      "De novo binder generation"
    ]
  },
  {
    id: "foundry",
    title: "High-Throughput Bio-Foundry",
    subtitle: "Robotic microfluidic arrays processing gigabase-scale genomic sequences daily.",
    metrics: [
      { label: "Daily Output", val: "2.4 GBases" },
      { label: "Purity Index", val: "99.98%" },
      { label: "Unit Cost", val: "-65%" }
    ],
    features: [
      "Microfluidic high-density synthesis arrays",
      "Closed-loop automated error correction",
      "ISO-13485 certified biomanufacturing"
    ]
  }
];

export const WORKFLOW_STAGES = [
  { step: "01", title: "Target Discovery", desc: "Multi-omics screening & binding pocket identification." },
  { step: "02", title: "In-Silico Design", desc: "De novo sequence optimization & toxicity prediction." },
  { step: "03", title: "Array Synthesis", desc: "Microfluidic high-throughput DNA manufacturing." },
  { step: "04", title: "Assay Validation", desc: "Cellular validation and off-target safety screening." }
];