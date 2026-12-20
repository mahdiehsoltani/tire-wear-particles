"use client";

import { useState } from "react";
import { CloudRain, Maximize2, Minimize2, Wind } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import {
  ChemicalAgingInset,
  type ParticleAgingState,
} from "./ChemicalAgingInset";

export type FateStage = 1 | 2 | 3;
type RainLevel = "calm" | "light" | "heavy";
type AquaticParticleId = "suspended" | "current" | "settling";

interface EnvironmentalFateExplorerProps {
  stage: FateStage;
  onSelectStage: (stage: FateStage) => void;
  isActive: boolean;
  isTheaterOpen: boolean;
  onToggleTheater: () => void;
  onCloseTheater: () => void;
  onAdvance: () => void;
}

interface AquaticBehaviorMeta {
  id: AquaticParticleId;
  label: string;
  tag: string;
  description: string;
  pathD: string;
  keyX: number[];
  keyY: number[];
  restX: number;
  restY: number;
  duration: number;
}

const AQUATIC_BEHAVIORS: Record<AquaticParticleId, AquaticBehaviorMeta> = {
  suspended: {
    id: "suspended",
    label: "Fine / Lower-Density",
    tag: "SUSPENDED · UPPER WATER COLUMN",
    description:
      "Smaller, elastomer-rich particles remain suspended longer in turbulent water columns.",
    pathD: "M 530 284 C 410 296, 260 282, 108 294",
    keyX: [530, 390, 250, 108],
    keyY: [284, 293, 286, 294],
    restX: 220,
    restY: 289,
    duration: 4.5,
  },
  current: {
    id: "current",
    label: "Aggregated / Moderate",
    tag: "CURRENT-DRIVEN · MID-DEPTH TRANSPORT",
    description:
      "Intermediate effective-density particles move laterally with river currents while drifting downward.",
    pathD: "M 530 290 C 425 322, 290 340, 128 368",
    keyX: [530, 395, 260, 128],
    keyY: [290, 324, 348, 368],
    restX: 280,
    restY: 344,
    duration: 4.8,
  },
  settling: {
    id: "settling",
    label: "Mineral-Rich / Higher-Density",
    tag: "SETTLING · TO BENTHIC SEDIMENT",
    description:
      "Particles enriched with dense road minerals settle more rapidly toward benthic sediment.",
    pathD: "M 530 284 C 504 328, 476 370, 442 410",
    keyX: [530, 502, 472, 442],
    keyY: [284, 330, 374, 410],
    restX: 442,
    restY: 410,
    duration: 3.4,
  },
};

const AQUATIC_IDS: AquaticParticleId[] = ["suspended", "current", "settling"];

const STAGE_TITLES: Record<FateStage, string> = {
  1: "01 · Atmospheric Transport",
  2: "02 · Runoff & Chemical Aging",
  3: "03 · Aquatic Sedimentation",
};

const AIRBORNE_TRWPS = [
  { id: "at1", sx: 174, sy: 194, mx: 224, my: 112, ex: 320, ey: 88, dx: 348, dy: 186, source: "tire" as const, delay: 0 },
  { id: "at2", sx: 212, sy: 195, mx: 268, my: 128, ex: 368, ey: 108, dx: 404, dy: 196, source: "road" as const, delay: 0.7 },
  { id: "at3", sx: 146, sy: 195, mx: 184, my: 98, ex: 274, ey: 68, dx: 298, dy: 188, source: "tire" as const, delay: 1.4 },
];

const ROAD_RESIDUALS = [
  { id: "rr1", x: 118, y: 194, source: "tire" as const },
  { id: "rr2", x: 158, y: 195, source: "road" as const },
  { id: "rr3", x: 242, y: 194, source: "tire" as const },
  { id: "rr4", x: 288, y: 195, source: "road" as const },
  { id: "rr5", x: 332, y: 194, source: "tire" as const },
  { id: "rr6", x: 374, y: 195, source: "road" as const },
];

const RAINDROP_X = [120, 165, 210, 255, 300, 345, 390, 435, 480];

export function EnvironmentalFateExplorer({
  stage,
  onSelectStage,
  isActive,
  isTheaterOpen,
  onToggleTheater,
  onCloseTheater,
  onAdvance,
}: EnvironmentalFateExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [airborneHighlighted, setAirborneHighlighted] = useState(false);
  const [rainLevel, setRainLevel] = useState<RainLevel>("light");
  const [agingState, setAgingState] = useState<ParticleAgingState>("aged");
  const [selectedAquatic, setSelectedAquatic] =
    useState<AquaticParticleId>("settling");

  const immediate = Boolean(prefersReducedMotion);
  const activeBehavior = AQUATIC_BEHAVIORS[selectedAquatic];

  const rainDuration =
    rainLevel === "heavy" ? 0.65 : rainLevel === "light" ? 1.15 : 0;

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
        aria-label={`Continuous environmental fate landscape, Stage ${stage} of 3. Click to advance.`}
        className={cn(
          "glass-panel relative cursor-pointer overflow-hidden rounded-2xl border bg-white/95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          isTheaterOpen
            ? "w-full max-w-[min(94vw,calc(82dvh*1.6))] border-sky-500/40 p-3.5 shadow-2xl sm:p-5"
            : "w-full border-slate-200 p-3 hover:border-slate-300 sm:p-4"
        )}
      >
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {isTheaterOpen ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                {([1, 2, 3] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.currentTarget.blur();
                      onSelectStage(item);
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors",
                      stage === item
                        ? "bg-amber-600 text-white"
                        : "text-slate-600 hover:bg-white hover:text-slate-900"
                    )}
                  >
                    {STAGE_TITLES[item]}
                  </button>
                ))}
              </div>
            ) : (
              <span className="font-semibold text-slate-700">
                ATMOSPHERE → WATER RUNOFF → AQUATIC SEDIMENT
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden text-slate-500 sm:inline">
              Stage 0{stage} / 03 · Click to advance
            </span>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                event.currentTarget.blur();
                onToggleTheater();
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                isTheaterOpen
                  ? "border-sky-600/40 bg-sky-500/15 text-sky-800"
                  : "border-slate-200 bg-slate-100 text-slate-700 hover:border-sky-500 hover:text-sky-700"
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
          <svg
            viewBox="0 0 760 475"
            className="h-full w-full"
            role="img"
            aria-label="Continuous environmental landscape showing atmospheric transport, road runoff and chemical aging, and aquatic sedimentation"
          >
            <defs>
              <linearGradient id="s3fSky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>

              <linearGradient id="s3fWaterColumn" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="65%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.65" />
              </linearGradient>

              <linearGradient id="s3fSediment" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            {/* UPPER COMPARTMENT: BRIGHT SCIENTIFIC ATMOSPHERE */}
            <rect x="0" y="0" width="760" height="200" fill="url(#s3fSky)" />

            {/* MIDDLE COMPARTMENT: ROADSIDE SOIL, ROAD SURFACE & BANK */}
            <path d="M 0 198 L 96 198 L 96 254 L 0 254 Z" fill="#cbd5e1" stroke="#94a3b8" />
            <rect x="96" y="196" width="318" height="38" fill="#475569" stroke="#334155" />
            <line x1="96" y1="196" x2="414" y2="196" stroke="#1e293b" strokeWidth="2" />
            <text x="255" y="220" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
              ROAD SURFACE (POST-RELEASE TRWPs)
            </text>

            <path d="M 414 196 L 478 214 L 538 274 L 478 274 L 414 234 Z" fill="#cbd5e1" stroke="#94a3b8" />
            <text x="48" y="228" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
              ROADSIDE SOIL
            </text>

            {/* LOWER COMPARTMENT: FRESHWATER COLUMN & SEDIMENT */}
            <path d="M 0 254 L 496 254 L 542 272 L 760 272 L 760 426 L 0 426 Z" fill="url(#s3fWaterColumn)" />
            <path d="M 0 264 Q 180 258, 360 265 T 760 268" fill="none" stroke="#0284c7" strokeOpacity="0.6" strokeWidth="1.8" />

            <path d="M 0 412 Q 190 404, 380 414 T 760 410 L 760 475 L 0 475 Z" fill="url(#s3fSediment)" />
            <path d="M 0 412 Q 190 404, 380 414 T 760 410" fill="none" stroke="#475569" strokeWidth="1.6" />
            <text x="380" y="454" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
              AQUATIC SEDIMENT LAYER
            </text>

            {/* Residual Road Particles */}
            {ROAD_RESIDUALS.map((p) => (
              <circle
                key={p.id}
                cx={p.x}
                cy={p.y}
                r="3.2"
                fill={p.source === "tire" ? "#ea580c" : "#cbd5e1"}
                stroke="#0f172a"
                strokeWidth="0.6"
                fillOpacity={stage === 1 || stage === 2 ? 0.95 : 0.5}
              />
            ))}

            {/* STAGE 01 LAYER: ATMOSPHERIC TRANSPORT */}
            <g opacity={stage === 1 ? 1 : 0.25}>
              <path
                d="M 104 134 C 190 96, 300 84, 434 114"
                fill="none"
                stroke="#0284c7"
                strokeOpacity={airborneHighlighted ? 0.85 : 0.4}
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <polygon points="430,108 442,115 429,119" fill="#0284c7" fillOpacity={airborneHighlighted ? 0.9 : 0.45} />
              <path
                d="M 128 164 C 224 130, 326 122, 424 152"
                fill="none"
                stroke="#0369a1"
                strokeOpacity={airborneHighlighted ? 0.75 : 0.32}
                strokeWidth="1.6"
                strokeDasharray="5 6"
              />

              <path d="M 320 88 Q 340 136, 348 186" fill="none" stroke="#0284c7" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />
              <path d="M 368 108 Q 392 150, 404 196" fill="none" stroke="#0284c7" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />

              {AIRBORNE_TRWPS.map((p) => {
                const fill = p.source === "tire" ? "#ea580c" : "#475569";
                const stroke = airborneHighlighted ? "#0284c7" : "#ffffff";

                if (immediate || !isActive || stage !== 1) {
                  return <circle key={p.id} cx={p.ex} cy={p.ey} r={airborneHighlighted ? 5.5 : 4.0} fill={fill} stroke={stroke} strokeWidth="1.4" />;
                }

                return (
                  <motion.circle
                    key={p.id}
                    r={airborneHighlighted ? 5.5 : 4.2}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.4"
                    initial={{ cx: p.sx, cy: p.sy, opacity: 0 }}
                    animate={{
                      cx: [p.sx, p.mx, p.ex, p.dx],
                      cy: [p.sy, p.my, p.ey, p.dy],
                      opacity: [0, 1, 0.95, 0.35],
                    }}
                    transition={{ delay: p.delay, duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                );
              })}

              {stage === 1 && (
                <g
                  onClick={(e) => {
                    e.stopPropagation();
                    setAirborneHighlighted((prev) => !prev);
                  }}
                  onMouseEnter={() => setAirborneHighlighted(true)}
                  onMouseLeave={() => setAirborneHighlighted(false)}
                  className="cursor-pointer"
                >
                  <rect
                    x="140"
                    y="58"
                    width="290"
                    height="118"
                    rx="16"
                    fill="transparent"
                    stroke={airborneHighlighted ? "#0284c7" : "transparent"}
                    strokeOpacity="0.4"
                    strokeDasharray="4 4"
                  />
                  <rect x="20" y="20" width="218" height="28" rx="6" fill="#ffffff" stroke="#0284c7" />
                  <text x="129" y="38.5" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                    ATMOSPHERIC TRANSPORT
                  </text>
                </g>
              )}
            </g>

            {/* STAGE 02 LAYER: RAINFALL, RUNOFF & STREAM ENTRY */}
            <g opacity={stage === 2 ? 1 : 0.25}>
              {stage === 2 &&
                rainLevel !== "calm" &&
                RAINDROP_X.map((rx, idx) =>
                  immediate || !isActive ? (
                    <line key={rx} x1={rx} y1="142" x2={rx - 6} y2="156" stroke="#0284c7" strokeOpacity="0.6" strokeWidth="1.6" />
                  ) : (
                    <motion.line
                      key={rx}
                      x1={rx}
                      y1="44"
                      x2={rx - 7}
                      y2="58"
                      stroke="#0284c7"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      initial={{ y: 0, x: 0, opacity: 0 }}
                      animate={{ y: [0, 142], x: [0, -16], opacity: [0, 0.8, 0] }}
                      transition={{ delay: idx * 0.12, duration: rainDuration, repeat: Infinity, ease: "linear" }}
                    />
                  )
                )}

              <path
                d="M 110 194.5 L 414 194.5 L 478 212.5 L 538 272"
                fill="none"
                stroke="#0284c7"
                strokeOpacity={stage === 2 ? 0.8 : 0.25}
                strokeWidth={rainLevel === "heavy" ? 4.0 : 2.8}
                strokeLinecap="round"
              />

              {stage === 2 &&
                rainLevel !== "calm" &&
                [
                  { id: "rf1", src: "tire" as const, delay: 0 },
                  { id: "rf2", src: "road" as const, delay: 1.1 },
                  { id: "rf3", src: "tire" as const, delay: 2.2 },
                ].map((rp) => {
                  const color = rp.src === "tire" ? "#ea580c" : "#475569";
                  if (immediate || !isActive) {
                    return <circle key={rp.id} cx="478" cy="213" r="4" fill={color} />;
                  }
                  return (
                    <motion.circle
                      key={rp.id}
                      r="4.2"
                      fill={color}
                      stroke="#ffffff"
                      strokeWidth="0.9"
                      initial={{ cx: 220, cy: 194, opacity: 0 }}
                      animate={{
                        cx: [220, 414, 478, 538, 566],
                        cy: [194, 194, 213, 272, 294],
                        opacity: [0, 1, 1, 0.9, 0],
                      }}
                      transition={{
                        delay: rp.delay,
                        duration: rainLevel === "heavy" ? 2.4 : 3.4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  );
                })}

              {stage === 2 && (
                <g>
                  <rect x="18" y="152" width="212" height="26" rx="6" fill="#ffffff" stroke="#0284c7" />
                  <text x="124" y="169" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    RUNOFF &amp; SURFACE AGING
                  </text>
                </g>
              )}
            </g>

            {/* STAGE 03 LAYER: AQUATIC TRANSPORT & SEDIMENTATION */}
            <g opacity={stage === 3 ? 1 : 0.35}>
              <path d="M 550 308 C 410 302, 260 318, 90 310" fill="none" stroke="#0284c7" strokeOpacity="0.22" strokeWidth="1.4" strokeDasharray="6 6" />
              <path d="M 560 356 C 420 348, 270 364, 80 356" fill="none" stroke="#0369a1" strokeOpacity="0.2" strokeWidth="1.4" strokeDasharray="5 7" />

              {AQUATIC_IDS.map((id) => {
                const meta = AQUATIC_BEHAVIORS[id];
                const isSelected = selectedAquatic === id;
                return (
                  <path
                    key={`path-${id}`}
                    d={meta.pathD}
                    fill="none"
                    stroke={isSelected ? "#0369a1" : "#38bdf8"}
                    strokeOpacity={isSelected ? 0.88 : 0.28}
                    strokeWidth={isSelected ? 3.0 : 1.3}
                    strokeDasharray={isSelected ? "7 4" : "3 6"}
                  />
                );
              })}

              {AQUATIC_IDS.filter((id) => id !== selectedAquatic).map((id) => {
                const meta = AQUATIC_BEHAVIORS[id];
                return (
                  <g
                    key={`bg-${id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAquatic(id);
                    }}
                    className="cursor-pointer"
                    opacity={0.55}
                  >
                    <circle
                      cx={meta.restX}
                      cy={meta.restY}
                      r="6"
                      fill={id === "suspended" ? "#ea580c" : "#475569"}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}

              {stage === 3 && (
                <motion.g
                  key={`active-${selectedAquatic}`}
                  initial={
                    immediate
                      ? { x: activeBehavior.restX, y: activeBehavior.restY }
                      : { x: activeBehavior.keyX[0], y: activeBehavior.keyY[0] }
                  }
                  animate={
                    immediate || !isActive
                      ? { x: activeBehavior.restX, y: activeBehavior.restY }
                      : { x: activeBehavior.keyX, y: activeBehavior.keyY }
                  }
                  transition={
                    immediate
                      ? { duration: 0 }
                      : {
                          duration: activeBehavior.duration,
                          repeat: Infinity,
                          ease: selectedAquatic === "settling" ? "easeIn" : "easeInOut",
                        }
                  }
                >
                  <circle cx="0" cy="0" r="15" fill="rgba(2, 132, 199, 0.16)" stroke="#0369a1" strokeWidth="1.8" strokeDasharray="3 3" />

                  {selectedAquatic === "suspended" && (
                    <circle cx="0" cy="0" r="7" fill="#ea580c" stroke="#ffffff" strokeWidth="1.6" />
                  )}

                  {selectedAquatic === "current" && (
                    <g>
                      <circle cx="-3" cy="0" r="6" fill="#ea580c" stroke="#ffffff" strokeWidth="1.2" />
                      <polygon points="1,-6 8,-1 6,7 -1,6" fill="#475569" stroke="#ffffff" strokeWidth="1.2" />
                    </g>
                  )}

                  {selectedAquatic === "settling" && (
                    <g>
                      <polygon points="-8,-5 5,-7 9,3 -2,8 -8,4" fill="#475569" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx="-1" cy="0" r="4" fill="#ea580c" />
                    </g>
                  )}
                </motion.g>
              )}

              {stage === 3 && (
                <g>
                  <rect x="18" y="274" width="276" height="26" rx="6" fill="#ffffff" stroke="#0284c7" />
                  <text x="156" y="291" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                    {activeBehavior.tag}
                  </text>
                </g>
              )}

              <circle cx="248" cy="415" r="3.6" fill="#ea580c" />
              <polygon points="282,413 288,411 290,417 283,418" fill="#475569" />
              <circle cx="388" cy="417" r="3.2" fill="#334155" />
              <circle cx="430" cy="415" r="3.4" fill="#ea580c" />
              <polygon points="512,413 518,412 519,418 513,419" fill="#475569" />
            </g>
          </svg>

          {stage === 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-3 right-3 z-20 max-w-[270px] rounded-xl border border-sky-500/30 bg-white/95 p-3 shadow-md backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-sky-800">
                  <Wind className="h-3.5 w-3.5" />
                  Aerodynamic Dispersion
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    setAirborneHighlighted((prev) => !prev);
                  }}
                  className="rounded border border-sky-600/30 bg-sky-50 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-sky-800 hover:bg-sky-100"
                >
                  {airborneHighlighted ? "Active" : "Highlight"}
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-700">
                {airborneHighlighted
                  ? "Only a small fine fraction suspends; lower inertia favors wind transport while coarser fragments settle nearby."
                  : "Hover or click airborne paths to inspect how particle size governs suspension vs. near-road deposition."}
              </p>
            </div>
          )}

          {stage === 2 && (
            <>
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute top-3 left-3 z-20 inline-flex items-center gap-1 rounded-xl border border-sky-500/30 bg-white/95 p-1 shadow-md backdrop-blur-md"
              >
                <span className="inline-flex items-center gap-1 px-1.5 font-mono text-[10px] font-bold text-sky-800">
                  <CloudRain className="h-3.5 w-3.5" />
                  Rain:
                </span>
                {(["calm", "light", "heavy"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.currentTarget.blur();
                      setRainLevel(lvl);
                    }}
                    className={cn(
                      "rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase transition-colors",
                      rainLevel === lvl
                        ? "bg-sky-600 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    )}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <div className="absolute top-3 right-3 z-20">
                <ChemicalAgingInset
                  agingState={agingState}
                  onAgingStateChange={setAgingState}
                />
              </div>
            </>
          )}

          {stage === 3 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-3 right-3 z-20 w-[274px] sm:w-[304px] rounded-xl border border-sky-500/30 bg-white/95 p-3 shadow-md backdrop-blur-md"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-800">
                Select Particle Behavior
              </p>
              <div className="mt-1.5 grid grid-cols-3 gap-1">
                {AQUATIC_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.currentTarget.blur();
                      setSelectedAquatic(id);
                    }}
                    className={cn(
                      "rounded-md border px-1.5 py-1 font-mono text-[10px] font-semibold capitalize transition-colors",
                      selectedAquatic === id
                        ? "border-sky-600 bg-sky-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-950"
                    )}
                  >
                    {id}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-700">
                <span className="font-bold text-sky-800">
                  {activeBehavior.label}:{" "}
                </span>
                {activeBehavior.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}