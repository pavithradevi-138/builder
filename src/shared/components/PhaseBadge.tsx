type PhaseBadgeProps = {
  readonly label: string;
  readonly status: string;
};

export function PhaseBadge({ label, status }: PhaseBadgeProps) {
  return (
    <p className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
      <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
      <span>{label}</span>
      <span className="text-slate-400">/</span>
      <span>{status}</span>
    </p>
  );
}
