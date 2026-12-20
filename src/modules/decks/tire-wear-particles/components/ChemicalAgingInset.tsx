"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

export type ParticleAgingState = "fresh" | "aged";

interface ChemicalAgingInsetProps {
  agingState: ParticleAgingState;
  onAgingStateChange: (state: ParticleAgingState) => void;
}

export function ChemicalAgingInset({
  agingState,
  onAgingStateChange,
}: ChemicalAgingInsetProps) {
  const prefersReducedMotion = useReducedMotion();
  const isAged = agingState === "aged";

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-[260px] sm:w-[290px] rounded-xl border border-sky-600/30 bg-white/95 p-2.5 shadow-lg backdrop-blur-md"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-sky-700">
          Molecular Aging
        </span>
        <div className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5 font-mono text-[9.5px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.currentTarget.blur();
              onAgingStateChange("fresh");
            }}
            className={cn(
              "rounded px-1.5 py-0.5 font-semibold transition-colors",
              !isAged
                ? "bg-amber-600 text-white"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Fresh particle
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.currentTarget.blur();
              onAgingStateChange("aged");
            }}
            className={cn(
              "rounded px-1.5 py-0.5 font-semibold transition-colors",
              isAged
                ? "bg-sky-600 text-white"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Aged particle
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 240 84"
        className="h-16 w-full"
        role="img"
        aria-label="Fresh vs aged tire-derived particle releasing additives in water"
      >
        <rect
          x="2"
          y="30"
          width="236"
          height="52"
          rx="8"
          fill="#e0f2fe"
          stroke="#7dd3fc"
          strokeWidth="0.9"
        />

        <text x="12" y="14" fill="#b45309" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
          hν (Sunlight)
        </text>
        <text x="104" y="14" fill="#334155" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
          O₂
        </text>
        <text x="150" y="14" fill="#0369a1" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
          H₂O
        </text>

        <line x1="44" y1="17" x2="58" y2="34" stroke={isAged ? "#d97706" : "#94a3b8"} strokeWidth="1.2" strokeDasharray="2 2" />
        <line x1="108" y1="17" x2="96" y2="34" stroke={isAged ? "#334155" : "#94a3b8"} strokeWidth="1.2" strokeDasharray="2 2" />
        <line x1="158" y1="17" x2="132" y2="36" stroke={isAged ? "#0284c7" : "#94a3b8"} strokeWidth="1.2" strokeDasharray="2 2" />

        <path
          d="M 46 48 C 46 37, 66 33, 86 36 C 106 39, 118 46, 116 58 C 114 69, 92 75, 70 73 C 52 71, 46 60, 46 48 Z"
          fill={isAged ? "#d97706" : "#ea580c"}
          stroke={isAged ? "#0284c7" : "#9a3412"}
          strokeWidth="1.6"
          strokeDasharray={isAged ? "3 2" : "none"}
        />
        <text x="81" y="57" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold" fontFamily="monospace">
          {isAged ? "OXIDIZED" : "FRESH"}
        </text>

        {isAged &&
          [
            { id: "l1", sx: 112, sy: 48, ex: 162, ey: 42, delay: 0 },
            { id: "l2", sx: 114, sy: 56, ex: 174, ey: 58, delay: 0.45 },
            { id: "l3", sx: 108, sy: 64, ex: 158, ey: 70, delay: 0.9 },
          ].map((chem) =>
            prefersReducedMotion ? (
              <circle key={chem.id} cx={chem.ex - 16} cy={chem.ey} r="2.6" fill="#0284c7" />
            ) : (
              <motion.circle
                key={chem.id}
                r="2.6"
                fill="#0284c7"
                initial={{ cx: chem.sx, cy: chem.sy, opacity: 0 }}
                animate={{ cx: [chem.sx, chem.ex], cy: [chem.sy, chem.ey], opacity: [0, 1, 0] }}
                transition={{ delay: chem.delay, duration: 2.0, repeat: Infinity, ease: "easeOut" }}
              />
            )
          )}

        <text x="182" y="48" textAnchor="middle" fill="#0f172a" fontSize="8.2" fontWeight="bold" fontFamily="monospace">
          6PPD →
        </text>
        <text x="182" y="59" textAnchor="middle" fill="#0369a1" fontSize="8.2" fontWeight="bold" fontFamily="monospace">
          6PPD-quinone
        </text>
        <text x="182" y="69" textAnchor="middle" fill="#475569" fontSize="7.5" fontFamily="monospace">
          (6PPD-Q)
        </text>
      </svg>

      <p className="mt-1 text-[10.5px] leading-snug text-slate-700">
        {isAged
          ? "Surface oxidation under sunlight, O₂, and water promotes additive transformation and leaching."
          : "Intact elastomer surface retains additives prior to environmental weathering."}
      </p>
    </div>
  );
}