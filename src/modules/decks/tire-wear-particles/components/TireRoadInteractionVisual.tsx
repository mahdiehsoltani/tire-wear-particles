"use client";

import { Maximize2, Minimize2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { Stage01TireInteraction } from "./Stage01TireInteraction";
import {
  Stage02ContactDetachment,
  type Stage02Phase,
} from "./Stage02ContactDetachment";
import {
  Stage03CompositeParticle,
  type Stage03Phase,
} from "./Stage03CompositeParticle";

export type Slide02Stage = 1 | 2 | 3;

interface TireRoadInteractionVisualProps {
  stage: Slide02Stage;
  onSelectStage: (stage: Slide02Stage) => void;
  stage2Phase: Stage02Phase;
  onStage2PhaseChange: (phase: Stage02Phase) => void;
  stage3Phase: Stage03Phase;
  onStage3PhaseChange: (phase: Stage03Phase) => void;
  isActive: boolean;
  isTheaterOpen: boolean;
  onToggleTheater: () => void;
  onCloseTheater: () => void;
  onAdvance: () => void;
}

const STAGE_LABELS: Record<Slide02Stage, string> = {
  1: "01 · Interaction",
  2: "02 · Detachment",
  3: "03 · Composite TRWP",
};

export function TireRoadInteractionVisual({
  stage,
  onSelectStage,
  stage2Phase,
  onStage2PhaseChange,
  stage3Phase,
  onStage3PhaseChange,
  isActive,
  isTheaterOpen,
  onToggleTheater,
  onCloseTheater,
  onAdvance,
}: TireRoadInteractionVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  const viewKey =
    stage === 1
      ? "stage-01-interaction"
      : stage === 2
        ? "stage-02-detachment"
        : "stage-03-composite";

  return (
    <div
      onClick={(event) => {
        if (isTheaterOpen && event.target === event.currentTarget) {
          onCloseTheater();
        }
      }}
      className={cn(
        isTheaterOpen
          ? "fixed inset-0 z-[45] flex flex-col items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md sm:p-6"
          : "relative w-full"
      )}
    >
      <div
        onClick={(event) => {
          event.stopPropagation();
          onAdvance();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onAdvance();
          }
        }}
        aria-label={`Interactive tire and road wear visualization, stage ${stage} of 3. Click to advance.`}
        className={cn(
          "glass-panel group relative cursor-pointer overflow-hidden rounded-2xl border bg-white/95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          isTheaterOpen
            ? "w-full max-w-[min(94vw,calc(82dvh*1.6))] border-amber-500/40 p-3.5 shadow-2xl sm:p-5"
            : "w-full border-slate-200 p-3 hover:border-slate-300 sm:p-4"
        )}
      >
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {isTheaterOpen ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                {([1, 2, 3] as const).map((item) => {
                  const selected = item === stage;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.currentTarget.blur();
                        onSelectStage(item);
                      }}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        selected
                          ? "bg-amber-600 text-white"
                          : "text-slate-600 hover:bg-white hover:text-slate-900"
                      )}
                    >
                      {STAGE_LABELS[item]}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="font-semibold text-slate-700">
                {stage === 1 && "TIRE–ASPHALT INTERFACE"}
                {stage === 2 && "CONTACT PATCH ABRASION & DETACHMENT"}
                {stage === 3 && "COMPOSITE PARTICLE FORMATION (TRWP)"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden text-slate-500 sm:inline">
              Stage 0{stage} / 03 ·{" "}
              {isTheaterOpen ? "Space / ← → to step" : "Click to advance"}
            </span>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                event.currentTarget.blur();
                onToggleTheater();
              }}
              title={isTheaterOpen ? "Exit Theater Mode" : "Expand Theater Mode"}
              aria-label={
                isTheaterOpen ? "Exit Theater Mode" : "Open Theater Mode"
              }
              aria-pressed={isTheaterOpen}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isTheaterOpen
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-800 hover:bg-amber-500/25"
                  : "border-slate-200 bg-slate-100 text-slate-700 hover:border-amber-500/50 hover:text-amber-700"
              )}
            >
              {isTheaterOpen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>Exit Theater</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Theater Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
          <AnimatePresence mode="wait">
            {viewKey === "stage-01-interaction" && (
              <motion.div
                key="stage-01-interaction"
                className="h-full w-full"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.35 }
                }
              >
                <Stage01TireInteraction isActive={isActive} />
              </motion.div>
            )}

            {viewKey === "stage-02-detachment" && (
              <motion.div
                key="stage-02-detachment"
                className="h-full w-full"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.35 }
                }
              >
                <Stage02ContactDetachment
                  isActive={isActive}
                  phase={stage2Phase}
                  onPhaseChange={onStage2PhaseChange}
                />
              </motion.div>
            )}

            {viewKey === "stage-03-composite" && (
              <motion.div
                key="stage-03-composite"
                className="h-full w-full"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.35 }
                }
              >
                <Stage03CompositeParticle
                  isActive={isActive}
                  phase={stage3Phase}
                  onPhaseChange={onStage3PhaseChange}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}