'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-red-400 p-4">
      <h2 className="text-xl font-bold mb-2">Sequence Error Detected</h2>
      <p className="text-slate-400 text-sm mb-6 text-center max-w-md">
        An anomaly occurred while processing the genomic pipeline.
      </p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-cyan-500 text-slate-950 font-semibold rounded-md hover:bg-cyan-400 transition"
      >
        Re-run Sequence
      </button>
    </div>
  );
}