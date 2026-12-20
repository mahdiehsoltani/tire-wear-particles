"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { AnimatedCounter } from "@/shared/ui/AnimatedCounter";
import { HudPanel } from "@/shared/ui/HudPanel";

interface NonExhaustShiftCardProps {
  isActive: boolean;
}

type EraMode = "today" | "2050";

interface EraSpec {
  label: string;
  nonExhaustPct: number;
  exhaustPct: number;
  caption: string;
}

const ERA_DATA: Record<EraMode, EraSpec> = {
  today: {
    label: "Current Fleet",
    nonExhaustPct: 60,
    exhaustPct: 40,
    caption: "Tighter exhaust filters shift particulate dominance toward tires & brakes.",
  },
  "2050": {
    label: "2050 Projection",
    nonExhaustPct: 92,
    exhaustPct: 8,
    caption: "Non-exhaust emissions (NEEs) exceed 90% of total vehicle particulates.",
  },
};

export function NonExhaustShiftCard({ isActive }: NonExhaustShiftCardProps) {
  const [era, setEra] = useState<EraMode>("2050");
  const prefersReducedMotion = useReducedMotion();
  const currentEra = ERA_DATA[era];

  return (
    <HudPanel
      title="Non-Exhaust Emissions Crisis (NEEs)"
      badge="Primary Share"
      tone="rose"
      className="flex h-full flex-col justify-between gap-3"
    >
      {/* Dual Hero Stats */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-bio-rose/25 bg-bio-rose/[0.07] p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-bio-rose">
            NEEs by 2050
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white sm:text-3xl">
            <AnimatedCounter
              target={90}
              isActive={isActive}
              prefix=">"
              suffix="%"
            />
          </p>
          <p className="mt-0.5 text-[11px] text-slate-300">
            Of vehicle PM emissions
          </p>
        </div>

        <div className="rounded-xl border border-bio-emerald/25 bg-bio-emerald/[0.07] p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-bio-emerald">
            Ecosystem Input
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white sm:text-3xl">
            <AnimatedCounter target={35} isActive={isActive} suffix="–60%" />
          </p>
          <p className="mt-0.5 text-[11px] text-slate-300">
            Of primary microplastics
          </p>
        </div>
      </div>

      {/* Interactive Today vs 2050 Shift Bar */}
      <div className="rounded-xl border border-white/10 bg-canvas/65 p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Exhaust vs. Non-Exhaust
          </span>

          <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5 font-mono text-[10px]">
            {(["today", "2050"] as const).map((mode) => {
              const selected = era === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setEra(mode)}
                  className={cn(
                    "rounded-md px-2 py-0.5 uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    selected
                      ? "bg-bio-amber text-slate-950 font-semibold"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Segmented Bar */}
        <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-bio-amber to-bio-rose"
            initial={false}
            animate={{ width: `${currentEra.nonExhaustPct}%` }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, ease: "easeOut" }
            }
          />
          <motion.div
            className="h-full bg-slate-600"
            initial={false}
            animate={{ width: `${currentEra.exhaustPct}%` }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, ease: "easeOut" }
            }
          />
        </div>

        <div className="mt-1.5 flex items-center justify-between font-mono text-[10px]">
          <span className="text-bio-amber">
            Tire &amp; Brake: &gt;{era === "2050" ? "90" : currentEra.nonExhaustPct}%
          </span>
          <span className="text-slate-400">
            Exhaust: ~{currentEra.exhaustPct}%
          </span>
        </div>

        <p className="mt-1 text-[11px] text-slate-400">{currentEra.caption}</p>
      </div>
    </HudPanel>
  );
}