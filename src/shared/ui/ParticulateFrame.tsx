import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type FrameTone = "amber" | "emerald" | "rose" | "slate";

interface ParticulateFrameProps {
  children: ReactNode;
  className?: string;
  label?: string;
  tone?: FrameTone;
}

const toneClasses: Record<FrameTone, { border: string; badge: string; dot: string }> = {
  amber: {
    border: "border-amber-500/30",
    badge: "border-amber-500/30 bg-amber-500/10 text-amber-800",
    dot: "bg-amber-600",
  },
  emerald: {
    border: "border-emerald-500/30",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-800",
    dot: "bg-emerald-600",
  },
  rose: {
    border: "border-rose-500/30",
    badge: "border-rose-500/30 bg-rose-500/10 text-rose-800",
    dot: "bg-rose-600",
  },
  slate: {
    border: "border-slate-300",
    badge: "border-slate-300 bg-slate-100 text-slate-700",
    dot: "bg-slate-600",
  },
};

export function ParticulateFrame({
  children,
  className,
  label,
  tone = "amber",
}: ParticulateFrameProps) {
  const active = toneClasses[tone];

  return (
    <div
      className={cn(
        "glass-panel relative rounded-2xl border p-5 sm:p-6 shadow-lg shadow-slate-900/5",
        active.border,
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-slate-300"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-slate-300"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-slate-300"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-slate-300"
      />

      {label && (
        <div className="mb-3 flex items-center justify-between">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest",
              active.badge
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-sm", active.dot)} />
            {label}
          </span>
        </div>
      )}

      <div>{children}</div>
    </div>
  );
}