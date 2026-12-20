"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HudPanel } from "@/shared/ui/HudPanel";

interface TrwpCompositeCardProps {
  isActive: boolean;
}

const ELASTOMER_TAGS = ["NR", "SBR", "BR", "Carbon Black", "Additives"];

export function TrwpCompositeCard({ isActive }: TrwpCompositeCardProps) {
  const prefersReducedMotion = useReducedMotion();

  // Circle radius = 36 -> circumference ≈ 226.19 (half = 113.1)
  const circumference = 2 * Math.PI * 36;
  const halfCircumference = circumference / 2;

  return (
    <HudPanel
      title="Microplastic Context & Composite Nature"
      badge="< 5 mm · 1–1000 µm"
      tone="amber"
      className="flex h-full flex-col justify-between gap-3"
    >
      {/* Primary vs Secondary Ultra-Concise Comparison */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-bio-amber/25 bg-bio-amber/[0.06] px-3 py-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bio-amber">
            Primary (TRWP)
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
            Direct wear emission during road use
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Secondary
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
            Fragmentation of macro-plastics
          </p>
        </div>
      </div>

      {/* 50% / 50% Heterogenous Composite Ring */}
      <div className="grid grid-cols-1 items-center gap-3 rounded-xl border border-white/10 bg-canvas/65 p-3 sm:grid-cols-12">
        <div className="flex items-center justify-center sm:col-span-4">
          <svg
            viewBox="0 0 100 100"
            className="h-24 w-24"
            role="img"
            aria-label="50 percent tire elastomer and 50 percent road mineral composite ring"
          >
            {/* Background Track */}
            <circle
              cx="50"
              cy="50"
              r="36"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="10"
            />

            {/* 50% Tire Elastomer Arc (Left/Top Half) */}
            <motion.circle
              cx="50"
              cy="50"
              r="36"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="10"
              strokeLinecap="butt"
              strokeDasharray={`${halfCircumference} ${circumference}`}
              transform="rotate(-90 50 50)"
              initial={
                prefersReducedMotion
                  ? { strokeDashoffset: 0 }
                  : { strokeDashoffset: halfCircumference }
              }
              animate={{
                strokeDashoffset: isActive || prefersReducedMotion ? 0 : halfCircumference,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, delay: 0.15, ease: "easeOut" }
              }
            />

            {/* 50% Road Minerals & Asphalt Binder Arc (Right/Bottom Half) */}
            <motion.circle
              cx="50"
              cy="50"
              r="36"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="10"
              strokeLinecap="butt"
              strokeDasharray={`${halfCircumference} ${circumference}`}
              transform="rotate(90 50 50)"
              initial={
                prefersReducedMotion
                  ? { strokeDashoffset: 0 }
                  : { strokeDashoffset: halfCircumference }
              }
              animate={{
                strokeDashoffset: isActive || prefersReducedMotion ? 0 : halfCircumference,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, delay: 0.25, ease: "easeOut" }
              }
            />

            <text
              x="50"
              y="47"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="11"
              fontWeight="bold"
              fontFamily="monospace"
            >
              50 / 50
            </text>
            <text
              x="50"
              y="59"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="7"
              fontFamily="monospace"
            >
              COMPOSITE
            </text>
          </svg>
        </div>

        <div className="space-y-2 sm:col-span-8">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-bio-amber">
                50% Tire Elastomer
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Polymer Matrix
              </span>
            </div>
            <div className="mt-1 flex flex-wrap gap-1">
              {ELASTOMER_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-bio-amber/25 bg-bio-amber/10 px-1.5 py-0.5 font-mono text-[9.5px] text-amber-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-200">
                50% Road Minerals
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Asphalt Binder &amp; Dust
              </span>
            </div>
          </div>
        </div>
      </div>
    </HudPanel>
  );
}