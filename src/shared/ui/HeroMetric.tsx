import { cn } from "@/shared/lib/cn";

type MetricTone = "cyan" | "emerald" | "amber" | "rose";

interface HeroMetricProps {
  eyebrow: string;
  label: string;
  value: string;
  unit?: string;
  status?: string;
  tone?: MetricTone;
  className?: string;
}

const toneClasses: Record<MetricTone, { status: string; bar: string }> = {
  cyan: { status: "text-sky-700", bar: "bg-sky-600" },
  emerald: { status: "text-emerald-700", bar: "bg-emerald-600" },
  amber: { status: "text-amber-700", bar: "bg-amber-600" },
  rose: { status: "text-rose-700", bar: "bg-rose-600" },
};

export function HeroMetric({
  eyebrow,
  label,
  value,
  unit,
  status,
  tone = "cyan",
  className,
}: HeroMetricProps) {
  const active = toneClasses[tone];

  return (
    <div
      className={cn(
        "glass-panel relative rounded-2xl border border-slate-200 p-3.5 sm:p-4",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className={cn("h-3 w-1 rounded-full", active.bar)} />
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
          {eyebrow}
        </span>
      </div>

      <p className="mt-1.5 text-xs font-medium text-slate-700">{label}</p>

      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="font-mono text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {value}
        </span>
        {unit && (
          <span className="font-mono text-xs text-slate-500">{unit}</span>
        )}
      </div>

      {status && (
        <p
          className={cn(
            "mt-1 font-mono text-[10px] font-semibold uppercase tracking-widest",
            active.status
          )}
        >
          {status}
        </p>
      )}
    </div>
  );
}