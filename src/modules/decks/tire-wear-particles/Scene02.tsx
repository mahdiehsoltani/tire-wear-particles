"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useSlideStageRegistration } from "@/modules/presentation";
import { cn } from "@/shared/lib/cn";
import type { SceneComponentProps } from "@/shared/types/presentation";
import type { Stage02Phase } from "./components/Stage02ContactDetachment";
import type { Stage03Phase } from "./components/Stage03CompositeParticle";
import {
  TireRoadInteractionVisual,
  type Slide02Stage,
} from "./components/TireRoadInteractionVisual";

interface StageStep {
  stage: Slide02Stage;
  title: string;
  summary: string;
}

const STAGE_STEPS: StageStep[] = [
  {
    stage: 1,
    title: "Tire–Road Interaction",
    summary:
      "Vertical load and tangential friction compress and shear the tire tread against rough asphalt.",
  },
  {
    stage: 2,
    title: "Contact Patch Detachment",
    summary:
      "Cyclic abrasion detaches separate elastomer shreds from the tire and mineral grains from the road.",
  },
  {
    stage: 3,
    title: "Composite Particle Formation",
    summary:
      "Wear materials incorporate into heterogeneous TRWPs (~50% tire-derived, ~50% road-derived on average).",
  },
];

export function Scene02({ isActive }: SceneComponentProps) {
  const [stage, setStage] = useState<Slide02Stage>(1);
  const [stage2Phase, setStage2Phase] = useState<Stage02Phase>(1);
  const [stage3Phase, setStage3Phase] = useState<Stage03Phase>(1);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);

  useEffect(() => {
    if (!isActive && isTheaterOpen) {
      setIsTheaterOpen(false);
    }
  }, [isActive, isTheaterOpen]);

  const selectStage = useCallback(
    (targetStage: Slide02Stage) => {
      if (targetStage === 2 && stage !== 2) setStage2Phase(1);
      if (targetStage === 3 && stage !== 3) setStage3Phase(1);
      setStage(targetStage);
    },
    [stage]
  );

  const handleForward = useCallback(() => {
    if (stage === 2 && stage2Phase < 4) {
      setStage2Phase((prev) => (prev < 4 ? ((prev + 1) as Stage02Phase) : prev));
      return true;
    }
    if (stage === 3 && stage3Phase < 4) {
      setStage3Phase((prev) => (prev < 4 ? ((prev + 1) as Stage03Phase) : prev));
      return true;
    }
    if (stage < 3) {
      const nextStage = (stage + 1) as Slide02Stage;
      if (nextStage === 2) setStage2Phase(1);
      if (nextStage === 3) setStage3Phase(1);
      setStage(nextStage);
      return true;
    }
    return false;
  }, [stage, stage2Phase, stage3Phase]);

  const handleBackward = useCallback(() => {
    if (stage === 2 && stage2Phase > 1) {
      setStage2Phase((prev) => (prev > 1 ? ((prev - 1) as Stage02Phase) : prev));
      return true;
    }
    if (stage === 3 && stage3Phase > 1) {
      setStage3Phase((prev) => (prev > 1 ? ((prev - 1) as Stage03Phase) : prev));
      return true;
    }
    if (stage > 1) {
      const prevStage = (stage - 1) as Slide02Stage;
      if (prevStage === 2) setStage2Phase(4);
      if (prevStage === 3) setStage3Phase(4);
      setStage(prevStage);
      return true;
    }
    return false;
  }, [stage, stage2Phase, stage3Phase]);

  useSlideStageRegistration(isActive, handleForward, handleBackward);

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Left Narrative & 3-Stage Stepper */}
      <motion.div
        className="space-y-4 lg:col-span-4"
        initial={{ opacity: 0, y: 14 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 8 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700">
            02 · Particle Generation &amp; Structure
          </span>
          <h2 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            The Hidden Pollution Beneath Our Wheels
          </h2>
        </div>

        <div className="space-y-2 border-l-2 border-slate-200 pl-4">
          {STAGE_STEPS.map((item) => {
            const isCurrent = item.stage === stage;
            const isPast = item.stage < stage;

            return (
              <button
                key={item.stage}
                type="button"
                onClick={() => selectStage(item.stage)}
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
                        ? "text-amber-600"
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
                    {item.summary}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Final Definition Callout */}
        <div
          className={cn(
            "rounded-xl border px-4 py-3 font-mono text-xs font-semibold transition-all duration-300 sm:text-sm",
            stage === 3
              ? "border-amber-500/40 bg-amber-500/10 text-amber-900"
              : "border-slate-200 bg-white text-slate-600"
          )}
        >
          TRWP = Tire and Road Wear Particles
        </div>

        {/* Subtle Presenter Controls */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleBackward}
              disabled={stage === 1}
              aria-label="Previous stage"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:text-slate-950 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleForward}
              disabled={stage === 3 && stage3Phase === 4}
              aria-label="Next stage"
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

      {/* Right Scientific Interaction Canvas */}
      <motion.div
        className="lg:col-span-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0.4 }}
        transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
      >
        <TireRoadInteractionVisual
          stage={stage}
          onSelectStage={selectStage}
          stage2Phase={stage2Phase}
          onStage2PhaseChange={setStage2Phase}
          stage3Phase={stage3Phase}
          onStage3PhaseChange={setStage3Phase}
          isActive={isActive}
          isTheaterOpen={isTheaterOpen}
          onToggleTheater={() => setIsTheaterOpen((prev) => !prev)}
          onCloseTheater={() => setIsTheaterOpen(false)}
          onAdvance={() => {
            handleForward();
          }}
        />
      </motion.div>
    </div>
  );
}