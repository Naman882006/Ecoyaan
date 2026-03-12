'use client';

export function Loader({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
      <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-slate-100" />
      <p className="mt-6 text-sm text-slate-500">{label}</p>
    </div>
  );
}
