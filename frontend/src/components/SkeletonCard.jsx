export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-800 bg-slate-900/60 p-5">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-slate-800" />
        <div className="flex-1 space-y-3">
          <div className="h-4 w-3/4 rounded bg-slate-800" />
          <div className="h-3 w-1/2 rounded bg-slate-800" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 rounded bg-slate-800" />
        <div className="h-2 rounded-full bg-slate-800" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-9 flex-1 rounded-lg bg-slate-800" />
        <div className="h-9 w-24 rounded-lg bg-slate-800" />
      </div>
    </div>
  );
}