"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

export type MoleculeSelection = "6PPD" | "6PPD-Q";

interface SixPpdTransformationSvgProps {
  selectedMolecule: MoleculeSelection;
  onSelectMolecule: (molecule: MoleculeSelection) => void;
  isActive: boolean;
}

export function SixPpdTransformationSvg({
  selectedMolecule,
  onSelectMolecule,
  isActive,
}: SixPpdTransformationSvgProps) {
  const prefersReducedMotion = useReducedMotion();
  const immediate = Boolean(prefersReducedMotion);
  const isQuinone = selectedMolecule === "6PPD-Q";

  return (
    <div className="relative h-full w-full bg-white">
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 p-1 shadow-sm"
      >
        {(["6PPD", "6PPD-Q"] as const).map((mol) => {
          const active = selectedMolecule === mol;
          return (
            <button
              key={mol}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                e.currentTarget.blur();
                onSelectMolecule(mol);
              }}
              className={cn(
                "rounded-md px-3 py-1 font-mono text-[11px] font-bold transition-colors",
                active
                  ? mol === "6PPD"
                    ? "bg-amber-600 text-white"
                    : "bg-rose-600 text-white"
                  : "text-slate-600 hover:text-slate-950"
              )}
            >
              {mol}
            </button>
          );
        })}
      </div>

      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        role="img"
        aria-label="Verified skeletal structures of 6PPD and its ozone-oxidation product 6PPD-Q entering aquatic water"
      >
        <defs>
          <linearGradient id="s4molWater" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="640" height="304" fill="#ffffff" />

        <path d="M 0 304 Q 160 296, 320 305 T 640 301 L 640 400 L 0 400 Z" fill="url(#s4molWater)" />
        <path d="M 0 304 Q 160 296, 320 305 T 640 301" fill="none" stroke="#0284c7" strokeWidth="1.6" />
        <text x="536" y="330" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
          AQUATIC ENVIRONMENT
        </text>

        <rect x="18" y="12" width="358" height="28" rx="7" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="197" y="30" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
          6PPD — Ozone exposure / Oxidation → 6PPD-Q
        </text>

        {/* Bent Ozone (O3, ~117 deg) */}
        <motion.g
          initial={false}
          animate={{ opacity: isQuinone ? 1 : 0.55, y: isQuinone ? 0 : -4 }}
          transition={immediate ? { duration: 0 } : { duration: 0.45 }}
        >
          <g transform="translate(310, 62)">
            <line x1="0" y1="-10" x2="-22" y2="3" stroke="#0284c7" strokeWidth="2.2" />
            <line x1="-3" y1="-14" x2="-25" y2="-1" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="3 2.5" />
            <line x1="0" y1="-10" x2="22" y2="3" stroke="#0284c7" strokeWidth="2.2" />
            <line x1="3" y1="-14" x2="25" y2="-1" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="3 2.5" />

            <circle cx="0" cy="-10" r="6" fill="#0284c7" stroke="#ffffff" strokeWidth="1.3" />
            <circle cx="-23" cy="3" r="5.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.3" />
            <circle cx="23" cy="3" r="5.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.3" />

            <text x="0" y="-20" textAnchor="middle" fill="#0369a1" fontSize="8.5" fontWeight="bold" fontFamily="monospace">O</text>
            <text x="-33" y="6" textAnchor="middle" fill="#0369a1" fontSize="8.5" fontWeight="bold" fontFamily="monospace">O</text>
            <text x="33" y="6" textAnchor="middle" fill="#0369a1" fontSize="8.5" fontWeight="bold" fontFamily="monospace">O</text>

            <text x="54" y="-3" fill="#0369a1" fontSize="11" fontWeight="bold" fontFamily="monospace">
              Ozone (O₃, ~117°)
            </text>
          </g>

          <line x1="310" y1="78" x2="310" y2="104" stroke="#0284c7" strokeOpacity={isQuinone ? 0.9 : 0.4} strokeWidth="1.6" strokeDasharray="3 3" />
          <polygon points="306,100 314,100 310,108" fill="#0284c7" fillOpacity={isQuinone ? 0.95 : 0.4} />
        </motion.g>

        {/* Verified Skeletal Structures (Crisp ChemDraw-style dark ink & accent bonds on white) */}
        <g transform="translate(310, 184) scale(1.08)">
          <line x1="-29.4" y1="17" x2="-52" y2="17" stroke="#0f172a" strokeWidth="2.2" />
          <text x="-64" y="21" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            NH
          </text>
          <line x1="-76" y1="17" x2="-96" y2="17" stroke="#0f172a" strokeWidth="2.2" />
          <polygon
            points="-96,17 -111,-9 -141,-9 -156,17 -141,43 -111,43"
            fill="rgba(234, 88, 12, 0.08)"
            stroke="#c2410c"
            strokeWidth="2.2"
          />
          <circle cx="-126" cy="17" r="17" fill="none" stroke="#c2410c" strokeWidth="1.6" />

          <line x1="29.4" y1="-17" x2="52" y2="-17" stroke="#0f172a" strokeWidth="2.2" />
          <text x="64" y="-13" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            NH
          </text>
          <line x1="76" y1="-17" x2="100" y2="-29" stroke="#c2410c" strokeWidth="2.2" />
          <line x1="100" y1="-29" x2="100" y2="-54" stroke="#c2410c" strokeWidth="2.2" />
          <line x1="100" y1="-29" x2="128" y2="-15" stroke="#c2410c" strokeWidth="2.2" />
          <line x1="128" y1="-15" x2="156" y2="-29" stroke="#c2410c" strokeWidth="2.2" />
          <line x1="156" y1="-29" x2="156" y2="-54" stroke="#c2410c" strokeWidth="2.2" />
          <line x1="156" y1="-29" x2="180" y2="-16" stroke="#c2410c" strokeWidth="2.2" />

          <text x="100" y="-60" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="bold" fontFamily="monospace">CH₃</text>
          <text x="156" y="-60" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="bold" fontFamily="monospace">CH₃</text>
          <text x="184" y="-12" textAnchor="start" fill="#334155" fontSize="9.5" fontWeight="bold" fontFamily="monospace">CH₃</text>

          <motion.polygon
            points="0,-34 29.4,-17 29.4,17 0,34 -29.4,17 -29.4,-17"
            animate={{
              fill: isQuinone ? "rgba(225, 29, 72, 0.1)" : "rgba(234, 88, 12, 0.1)",
              stroke: isQuinone ? "#e11d48" : "#c2410c",
            }}
            transition={immediate ? { duration: 0 } : { duration: 0.55 }}
            strokeWidth="2.4"
          />

          <motion.circle
            cx="0"
            cy="0"
            r="19"
            fill="none"
            stroke="#c2410c"
            strokeWidth="1.9"
            animate={{ opacity: isQuinone ? 0 : 1, scale: isQuinone ? 0.72 : 1 }}
            transition={immediate ? { duration: 0 } : { duration: 0.45 }}
          />

          <motion.line
            x1="23.5"
            y1="-13"
            x2="23.5"
            y2="13"
            stroke="#e11d48"
            strokeWidth="2.2"
            initial={false}
            animate={{ pathLength: isQuinone ? 1 : 0, opacity: isQuinone ? 1 : 0 }}
            transition={immediate ? { duration: 0 } : { duration: 0.5 }}
          />
          <motion.line
            x1="-23.5"
            y1="-13"
            x2="-23.5"
            y2="13"
            stroke="#e11d48"
            strokeWidth="2.2"
            initial={false}
            animate={{ pathLength: isQuinone ? 1 : 0, opacity: isQuinone ? 1 : 0 }}
            transition={immediate ? { duration: 0 } : { duration: 0.5 }}
          />

          <motion.g
            initial={false}
            animate={{ opacity: isQuinone ? 1 : 0, scale: isQuinone ? 1 : 0.7 }}
            transition={immediate ? { duration: 0 } : { duration: 0.5 }}
          >
            <line x1="-3.2" y1="-34" x2="-3.2" y2="-54" stroke="#e11d48" strokeWidth="2.2" />
            <line x1="3.2" y1="-34" x2="3.2" y2="-54" stroke="#e11d48" strokeWidth="2.2" />
            <text x="0" y="-60" textAnchor="middle" fill="#e11d48" fontSize="13.5" fontWeight="bold" fontFamily="monospace">O</text>

            <line x1="-3.2" y1="34" x2="-3.2" y2="54" stroke="#e11d48" strokeWidth="2.2" />
            <line x1="3.2" y1="34" x2="3.2" y2="54" stroke="#e11d48" strokeWidth="2.2" />
            <text x="0" y="69" textAnchor="middle" fill="#e11d48" fontSize="13.5" fontWeight="bold" fontFamily="monospace">O</text>
          </motion.g>
        </g>

        <motion.g
          animate={{ opacity: isQuinone ? 1 : 0.2 }}
          transition={immediate ? { duration: 0 } : { duration: 0.4 }}
        >
          <path d="M 310 272 L 310 318" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4 4" />
          <polygon points="306,314 314,314 310,322" fill="#0284c7" />
          {isQuinone &&
            !immediate &&
            isActive &&
            [
              { id: "wq1", sx: 310, sy: 320, ex: 266, ey: 342, delay: 0 },
              { id: "wq2", sx: 310, sy: 320, ex: 360, ey: 344, delay: 0.65 },
              { id: "wq3", sx: 310, sy: 320, ex: 314, ey: 350, delay: 1.3 },
            ].map((dot) => (
              <motion.circle
                key={dot.id}
                r="3.8"
                fill="#e11d48"
                initial={{ cx: dot.sx, cy: dot.sy, opacity: 0 }}
                animate={{ cx: [dot.sx, dot.ex], cy: [dot.sy, dot.ey], opacity: [0, 1, 0] }}
                transition={{ delay: dot.delay, duration: 2.0, repeat: Infinity, ease: "easeOut" }}
              />
            ))}
        </motion.g>

        <rect
          x="18"
          y="334"
          width="454"
          height="54"
          rx="8"
          fill="#ffffff"
          stroke={isQuinone ? "#e11d48" : "#d97706"}
        />
        <text
          x="32"
          y="354"
          fill={isQuinone ? "#be123c" : "#b45309"}
          fontSize="11.5"
          fontWeight="bold"
          fontFamily="monospace"
        >
          {isQuinone
            ? "6PPD-QUINONE (6PPD-Q) · C₁₈H₂₂N₂O₂"
            : "6PPD (PARENT ADDITIVE) · C₁₈H₂₄N₂"}
        </text>
        <text x="32" y="374" fill="#0f172a" fontSize="11" fontWeight="600" fontFamily="sans-serif">
          {isQuinone
            ? "Oxidized 1,4-benzoquinone transformation product entering runoff waters."
            : "Antioxidant and antiozonant additive protecting tire rubber from ozone cracking."}
        </text>
      </svg>
    </div>
  );
}