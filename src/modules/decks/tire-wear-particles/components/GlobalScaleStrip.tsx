"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/shared/ui/AnimatedCounter";
import { HudPanel } from "@/shared/ui/HudPanel";

interface GlobalScaleStripProps {
  isActive: boolean;
}

export function GlobalScaleStrip({ isActive }: GlobalScaleStripProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {/* Global Emission */}
      <HudPanel title="Global Emission" badge="Annual" tone="amber">
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
            <AnimatedCounter
              target={6}
              isActive={isActive}
              prefix="~"
              suffix="M"
            />
          </span>
          <span className="font-mono text-xs text-bio-amber">tons / yr</span>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Released worldwide from road transport
        </p>
      </HudPanel>

      {/* Per Capita */}
      <HudPanel title="Per Capita Rate" badge="Annual" tone="emerald">
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
            0.2–<AnimatedCounter target={5.5} decimals={1} isActive={isActive} />
          </span>
          <span className="font-mono text-xs text-bio-emerald">kg / person</span>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Per-person annual tire wear footprint
        </p>
      </HudPanel>

      {/* Tire Mass Loss + Animated Wear Ring */}
      <HudPanel title="Tire Mass Loss" badge="40,000 km" tone="rose">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={10} isActive={isActive} suffix="–12%" />
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-bio-rose">
              0.6–1.5 kg lost / tire
            </p>
          </div>

          {/* Mini Animated Tire Tread Wear Ring */}
          <svg
            viewBox="0 0 56 56"
            className="h-12 w-12 shrink-0"
            role="img"
            aria-label="Tire tread mass loss indicator"
          >
            {/* Original Outer Tread */}
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              stroke="rgba(244, 63, 94, 0.28)"
              strokeWidth="4"
              strokeDasharray="3 3"
            />
            {/* Wearing Tread Layer */}
            <motion.circle
              cx="28"
              cy="28"
              r="18"
              fill="none"
              stroke="#f59e0b"
              initial={prefersReducedMotion ? { strokeWidth: 4.5 } : { strokeWidth: 7 }}
              animate={{
                strokeWidth: isActive || prefersReducedMotion ? 4.5 : 7,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.2, delay: 0.35, ease: "easeOut" }
              }
            />
            <circle cx="28" cy="28" r="9" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          </svg>
        </div>
      </HudPanel>
    </div>
  );
}