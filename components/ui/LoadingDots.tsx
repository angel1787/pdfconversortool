export default function LoadingDots({ label = "Procesando" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10">
      <div className="loading-dots text-blue-500 flex items-center gap-1"><span /><span /><span /></div>
      <p className="text-sm text-slate-500 dark:text-slate-400 animate-pulse">{label}…</p>
    </div>
  );
}
