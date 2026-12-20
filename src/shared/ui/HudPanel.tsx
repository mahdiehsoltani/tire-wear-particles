import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type HudTone = "cyan" | "emerald" | "amber" | "rose" | "slate";

interface HudPanelProps {
  title?: string;
  badge?: string;
  tone?: HudTone;
  children: ReactNode;
  className?: string;
}

const toneAccents: Record<HudTone, { border: string; title: string; badge: string }> = {
  cyan: {
    border: "border-sky-500/25",
    title: "text-sky-700",
    badge: "border-sky-500/30 bg-sky-500/10 text-sky-700",
  },
  emerald: {
    border: "border-emerald-500/25",
    title: "text-emerald-700",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
  },
  amber: {
    border: "border-amber-500/25",
    title: "text-amber-700",
    badge: "border-amber-500/30 bg-amber-500/10 text-amber-700",
  },
  rose: {
    border: "border-rose-500/25",
    title: "text-rose-700",
    badge: "border-rose-500/30 bg-rose-500/10 text-rose-700",
  },
  slate: {
    border: "border-slate-200",
    title: "text-slate-700",
    badge: "border-slate-300 bg-slate-100 text-slate-700",
  },
};

export function HudPanel({
  title,
  badge,
  tone = "slate",
  children,
  className,
}: HudPanelProps) {
  const active = toneAccents[tone];

  return (
    <div
      className={cn(
        "glass-panel relative rounded-2xl border p-3.5 sm:p-4 shadow-md shadow-slate-900/5",
        active.border,
        className
      )}
    >
      {(title || badge) && (
        <div className="mb-2.5 flex items-center justify-between gap-2">
          {title ? (
            <span
              className={cn(
                "font-mono text-[11px] font-semibold uppercase tracking-widest",
                active.title
              )}
            >
              {title}
            </span>
          ) : (
            <span />
          )}
          {badge && (
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider",
                active.badge
              )}
            >
              {badge}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}