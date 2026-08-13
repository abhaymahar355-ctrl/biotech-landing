import { useState, useEffect } from "react";

const BASES = ["A", "T", "C", "G"];

// Yeh 'export' hona zaroori hai!
export const useSequencer = () => {
  const [isRunning, setIsRunning] = useState(true);
  const [sequence, setSequence] = useState<string[]>([]);
  const [fidelity, setFidelity] = useState(99.82);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const initialSeq = Array.from({ length: 28 }, () =>
      BASES[Math.floor(Math.random() * BASES.length)]
    );
    setSequence(initialSeq);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSequence((prev) => {
        const next = [...prev];
        const replaceIdx = Math.floor(Math.random() * next.length);
        next[replaceIdx] = BASES[Math.floor(Math.random() * BASES.length)];
        return next;
      });

      setFidelity((prev) => {
        const delta = (Math.random() - 0.48) * 0.04;
        return Number(Math.min(99.99, Math.max(99.1, prev + delta)).toFixed(2));
      });
    }, 180);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleManualMutate = () => {
    setSequence(
      Array.from({ length: 28 }, () => BASES[Math.floor(Math.random() * BASES.length)])
    );
  };

  const handleCellClick = (idx: number) => {
    setActiveIdx(idx);
    setSequence((prev) => {
      const updated = [...prev];
      const currentIndex = BASES.indexOf(updated[idx]);
      updated[idx] = BASES[(currentIndex + 1) % BASES.length];
      return updated;
    });
    setTimeout(() => setActiveIdx(null), 300);
  };

  return {
    sequence,
    isRunning,
    setIsRunning,
    fidelity,
    activeIdx,
    handleManualMutate,
    handleCellClick,
  };
};