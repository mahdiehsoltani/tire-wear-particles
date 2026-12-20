"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useSlideStageRegistration } from "@/modules/presentation";
import { cn } from "@/shared/lib/cn";
import type { SceneComponentProps } from "@/shared/types/presentation";
import {
  EnvironmentalFateExplorer,
  type FateStage,
} from "./components/EnvironmentalFateExplorer";

interface FateStageMeta {
  stage: FateStage;
  title: string;
  message: string;
}

const FATE_STAGES: FateStageMeta[] = [
  {
    stage: 1,
    title: "Atmospheric Transport",
    message:
      "Fine particles can be resuspended by vehicle-induced turbulence and wind, allowing atmospheric transport and subsequent deposition.",
  },
  {
    stage: 2,
    title: "Runoff & Chemical Aging",
    message:
      "Rainfall mobilizes road-deposited particles, while environmental aging can alter particle surfaces and promote the release of associated chemicals.",
  },
  {
    stage: 3,
    title: "Aquatic Transport & Sedimentation",
    message:
      "TRWP distribution in aquatic systems depends on particle size, effective density, aggregation, and hydrodynamic conditions.",
  },
];

export function Scene03({ isActive }: SceneComponentProps) {
  const [stage, setStage] = useState<FateStage>(1);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);

  useEffect(() => {
    if (!isActive && isTheaterOpen) {
      setIsTheaterOpen(false);
    }
  }, [isActive, isTheaterOpen]);

  const handleForward = useCallback(() => {
    if (stage < 3) {
      setStage((prev) => (prev < 3 ? ((prev + 1) as FateStage) : prev));
      return true;
    }
    return false;
  }, [stage]);

  const handleBackward = useCallback(() => {
    if (stage > 1) {
      setStage((prev) => (prev > 1 ? ((prev - 1) as FateStage) : prev));
      return true;
    }
    return false;
  }, [stage]);

  useSlideStageRegistration(isActive, handleForward, handleBackward);

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
      <motion.div
        className="space-y-4 lg:col-span-4"
        initial={{ opacity: 0, y: 12 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 8 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700">
            03 — ENVIRONMENTAL FATE &amp; TRANSPORT
          </span>
          <h2 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            From Road Surfaces to Environmental Compartments
          </h2>
        </div>

        <div className="space-y-2 border-l-2 border-slate-200 pl-4">
          {FATE_STAGES.map((item) => {
            const isCurrent = item.stage === stage;
            const isPast = item.stage < stage;

            return (
              <button
                key={item.stage}
                type="button"
                onClick={() => setStage(item.stage)}
                className={cn(
                  "block w-full rounded-xl px-3 py-2 -ml-2 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isCurrent
                    ? "bg-white shadow-sm border border-slate-200"
                    : "opacity-65 hover:opacity-95"
                )}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "font-mono text-xs font-bold",
                      isCurrent
                        ? "text-sky-700"
                        : isPast
                          ? "text-teal-600"
                          : "text-slate-400"
                    )}
                  >
                    0{item.stage}
                  </span>
                  <span
                    className={cn(
                      "text-base font-bold",
                      isCurrent ? "text-slate-900" : "text-slate-600"
                    )}
                  >
                    {item.title}
                  </span>
                </div>

                {isCurrent && (
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {item.message}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        <div
          className={cn(
            "rounded-xl border px-4 py-3 transition-all duration-300",
            stage === 3
              ? "border-sky-500/45 bg-sky-500/10"
              : "border-slate-200 bg-white opacity-80"
          )}
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-800">
            Reported density range for TRWPs
          </p>
          <p className="mt-0.5 font-mono text-2xl font-extrabold text-slate-900">
            1.5–2.2 g/cm³
          </p>
          <p className="mt-0.5 text-xs leading-snug text-slate-600">
            Varies across particles by tire-to-road ratio; not a universal value.
          </p>
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleBackward}
              disabled={stage === 1}
              aria-label="Previous fate stage"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:text-slate-950 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleForward}
              disabled={stage === 3}
              aria-label="Next fate stage"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:text-slate-950 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <span className="font-mono text-xs text-slate-500">
            Space / ← → to step
          </span>
        </div>
      </motion.div>

      <motion.div
        className="space-y-2 lg:col-span-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0.4 }}
        transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
      >
        <EnvironmentalFateExplorer
          stage={stage}
          onSelectStage={setStage}
          isActive={isActive}
          isTheaterOpen={isTheaterOpen}
          onToggleTheater={() => setIsTheaterOpen((prev) => !prev)}
          onCloseTheater={() => setIsTheaterOpen(false)}
          onAdvance={() => {
            handleForward();
          }}
        />
        <p className="px-1 text-xs font-medium leading-snug text-slate-600">
          TRWPs do not simply disappear after leaving the road. Their
          environmental fate is shaped by atmospheric transport, rainfall-driven
          runoff, chemical aging, and aquatic sedimentation.
        </p>
      </motion.div>
    </div>
  );
}