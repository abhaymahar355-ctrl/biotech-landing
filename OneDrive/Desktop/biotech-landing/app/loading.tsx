export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-cyan-400">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-400 mb-4"></div>
      <p className="text-sm font-mono tracking-widest uppercase">Initializing Bio-Sequence Stream...</p>
    </div>
  );
}