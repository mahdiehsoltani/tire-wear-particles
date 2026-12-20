import { Building2, GraduationCap, Users } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import type {
  PresentationMeta,
  PresentationTheme,
} from "@/shared/types/presentation";

interface AcademicMetaStripProps {
  meta: PresentationMeta;
  theme?: PresentationTheme;
  variant?: "compact" | "full";
  className?: string;
}

export function AcademicMetaStrip({
  meta,
  theme = "bio-cellular",
  variant = "compact",
  className,
}: AcademicMetaStripProps) {
  const presentersText =
    meta.presenters.length > 0
      ? meta.presenters.join(" · ")
      : "Presenter Name Placeholder";

  const isEco = theme === "eco-particulate";

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3",
        variant === "full" ? "sm:grid-cols-3" : "sm:grid-cols-2",
        className
      )}
    >
      {/* Presenters */}
      <div className="glass-panel flex items-start gap-3 rounded-2xl px-4 py-3">
        <span
          className={cn(
            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
            isEco
              ? "border-amber-500/30 bg-amber-500/10 text-amber-700"
              : "border-sky-500/30 bg-sky-500/10 text-sky-700"
          )}
        >
          <Users className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Presented By
          </p>
          <p
            dir="auto"
            className="whitespace-normal break-words text-sm font-semibold leading-snug text-slate-900 sm:text-base"
          >
            {presentersText}
          </p>
        </div>
      </div>

      {/* Instructor */}
      <div className="glass-panel flex items-start gap-3 rounded-2xl px-4 py-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700">
          <GraduationCap className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Instructor
          </p>
          <p
            dir="auto"
            className="whitespace-normal break-words text-sm font-semibold leading-snug text-slate-900 sm:text-base"
          >
            {meta.instructor}
          </p>
        </div>
      </div>

      {/* Department / Institution */}
      {variant === "full" && (
        <div className="glass-panel flex items-start gap-3 rounded-2xl px-4 py-3">
          <span
            className={cn(
              "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
              isEco
                ? "border-sky-500/30 bg-sky-500/10 text-sky-700"
                : "border-amber-500/30 bg-amber-500/10 text-amber-700"
            )}
          >
            <Building2 className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Affiliation
            </p>
            <p
              dir="auto"
              className="whitespace-normal break-words text-sm font-semibold leading-snug text-slate-900 sm:text-base"
            >
              {meta.department}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
