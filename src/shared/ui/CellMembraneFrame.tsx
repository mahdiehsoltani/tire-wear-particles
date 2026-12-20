import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type MembraneTone = "cyan" | "emerald" | "amber" | "rose";

interface CellMembraneFrameProps {
  children: ReactNode;
  className?: string;
  label?: string;
  tone?: MembraneTone;
}

const toneStyles: Record<MembraneTone, { badge: string; dot: string; ring: string }> = {
  cyan: {
    badge: "text-sky-700 border-sky-500/30 bg-sky-500/10",
    dot: "bg-sky-600",
    ring: "border-sky-500/25",
  },
  emerald: {
    badge: "text-emerald-700 border-emerald-500/30 bg-emerald-500/10",
    dot: "bg-emerald-600",
    ring: "border-emerald-500/25",
  },
  amber: {
    badge: "text-amber-700 border-amber-500/30 bg-amber-500/10",
    dot: "bg-amber-600",
    ring: "border-amber-500/25",
  },
  rose: {
    badge: "text-rose-700 border-rose-500/30 bg-rose-500/10",
    dot: "bg-rose-600",
    ring: "border-rose-500/25",
  },
};

export function CellMembraneFrame({
  children,
  className,
  label,
  tone = "cyan",
}: CellMembraneFrameProps) {
  const activeTone = toneStyles[tone];

  return (
    <div
      className={cn(
        "bio-membrane-shell relative rounded-[2rem] border p-5 sm:p-6",
        activeTone.ring,
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-[1.65rem] border border-dashed border-slate-300/70"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 left-10 flex items-center gap-2"
      >
        <span className={cn("h-2.5 w-2.5 rounded-full", activeTone.dot)} />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
      </div>

      {label && (
        <div className="relative z-10 mb-4 flex items-center justify-between">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest",
              activeTone.badge
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", activeTone.dot)} />
            {label}
          </span>
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}