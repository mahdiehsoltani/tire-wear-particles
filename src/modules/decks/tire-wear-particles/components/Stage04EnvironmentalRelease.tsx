"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

export type Stage04Phase = 1 | 2 | 3 | 4 | 5;

interface Stage04EnvironmentalReleaseProps {
  isActive: boolean;
  phase: Stage04Phase;
  onPhaseChange: (phase: Stage04Phase) => void;
}

const PHASE_TITLES: Record<Stage04Phase, string> = {
  1: "ROAD SURFACE ACCUMULATION",
  2: "AIRBORNE RESUSPENSION",
  3: "STORMWATER RUNOFF",
  4: "ROADSIDE SOIL DEPOSITION",
  5: "SIMULTANEOUS TRANSPORT PATHWAYS",
};

const TREAD_ANGLES = Array.from({ length: 20 }, (_, idx) => idx * 18);
const SPOKE_ANGLES = [0, 72, 144, 216, 288];

// Persistent TRWP / wear fragments accumulated on the asphalt surface
const ROAD_RESIDUAL_PARTICLES = [
  { id: "rr1", x: 184, y: 249, source: "tire" as const, shape: "-3,-1.5 2,-2 3,1 -2,2" },
  { id: "rr2", x: 206, y: 251, source: "road" as const, shape: "-2.5,-2 2,-1.5 2.5,2 -2,1.5" },
  { id: "rr3", x: 248, y: 250, source: "tire" as const, shape: "-3,-1 2.5,-2 3,1.5 -2,2" },
  { id: "rr4", x: 294, y: 251, source: "road" as const, shape: "-2,-2 3,-1 2,2 -2.5,1.5" },
  { id: "rr5", x: 332, y: 249, source: "tire" as const, shape: "-3,-1.5 2,-2 3,1 -1.5,2" },
  { id: "rr6", x: 368, y: 251, source: "road" as const, shape: "-2.5,-1.5 2,-2 2.5,1.5 -2,2" },
  { id: "rr7", x: 404, y: 250, source: "tire" as const, shape: "-3,-1 2,-2 3,1.5 -2,1.5" },
];

// Pathway 01: Selected airborne particles lifting on curved wind trajectories
const AIRBORNE_PARTICLES = [
  {
    id: "air1",
    source: "tire" as const,
    startX: 252,
    startY: 248,
    midX: 196,
    midY: 174,
    endX: 118,
    endY: 108,
    shape: "-3.5,-1.5 2.5,-2 3.5,1 -2,2",
    delay: 0.0,
    duration: 2.9,
  },
  {
    id: "air2",
    source: "road" as const,
    startX: 268,
    startY: 249,
    midX: 212,
    midY: 186,
    endX: 146,
    endY: 132,
    shape: "-2.5,-2 2.5,-1.5 2,2 -2.5,1.5",
    delay: 0.45,
    duration: 3.1,
  },
  {
    id: "air3",
    source: "tire" as const,
    startX: 238,
    startY: 249,
    midX: 182,
    midY: 164,
    endX: 98,
    endY: 92,
    shape: "-3,-1.5 2,-2 3,1 -1.5,2",
    delay: 0.9,
    duration: 3.3,
  },
  {
    id: "air4",
    source: "tire" as const,
    startX: 282,
    startY: 248,
    midX: 230,
    midY: 180,
    endX: 168,
    endY: 118,
    shape: "-2.5,-1.5 2,-1.5 2.5,1.5 -2,1.5",
    delay: 1.3,
    duration: 2.8,
  },
];

// Pathway 02: Raindrops & Runoff-transported particles entering stormwater channel
const RAINDROPS = [
  { id: "rn1", x: 205, delay: 0.0 },
  { id: "rn2", x: 255, delay: 0.28 },
  { id: "rn3", x: 355, delay: 0.14 },
  { id: "rn4", x: 405, delay: 0.42 },
  { id: "rn5", x: 448, delay: 0.22 },
  { id: "rn6", x: 515, delay: 0.56 },
  { id: "rn7", x: 565, delay: 0.35 },
];

const RUNOFF_PARTICLES = [
  {
    id: "ro1",
    source: "tire" as const,
    shape: "-3.5,-1.5 2,-2 3,1 -2,2",
    waypointsX: [382, 486, 488, 560, 616],
    waypointsY: [250, 250, 326, 333, 335],
    delay: 0.1,
    duration: 3.4,
  },
  {
    id: "ro2",
    source: "road" as const,
    shape: "-2.5,-2 2,-1.5 2.5,2 -2,1.5",
    waypointsX: [350, 484, 488, 540, 594],
    waypointsY: [251, 251, 324, 336, 338],
    delay: 0.75,
    duration: 3.5,
  },
  {
    id: "ro3",
    source: "tire" as const,
    shape: "-3,-1 2.5,-2 3,1.5 -2,1.5",
    waypointsX: [414, 488, 490, 578, 622],
    waypointsY: [249, 250, 328, 332, 334],
    delay: 1.4,
    duration: 3.2,
  },
];

// Pathway 03: Roadside soil deposition particles settling into upper soil horizon
const SOIL_PARTICLES = [
  {
    id: "sd1",
    source: "tire" as const,
    shape: "-3.5,-1.5 2,-2 3,1.5 -2,2",
    startX: 176,
    startY: 250,
    endX: 118,
    endY: 266,
    delay: 0.05,
  },
  {
    id: "sd2",
    source: "road" as const,
    shape: "-2.5,-2 2.5,-1 2,2 -2.5,1.5",
    startX: 188,
    startY: 251,
    endX: 92,
    endY: 274,
    delay: 0.35,
  },
  {
    id: "sd3",
    source: "tire" as const,
    shape: "-3,-1.5 2,-2 3,1 -1.5,2",
    startX: 168,
    startY: 250,
    endX: 66,
    endY: 268,
    delay: 0.65,
  },
  {
    id: "sd4",
    source: "road" as const,
    shape: "-2.5,-1.5 2,-2 2.5,1.5 -2,1.5",
    startX: 196,
    startY: 251,
    endX: 132,
    endY: 280,
    delay: 0.9,
  },
  {
    id: "sd5",
    source: "tire" as const,
    shape: "-2.8,-1.2 2,-1.8 2.8,1.2 -1.8,1.8",
    startX: 172,
    startY: 249,
    endX: 46,
    endY: 276,
    delay: 1.15,
  },
];

// Background mineral grains inside soil profile (muted, clearly distinct from orange/light-grey TRWPs)
const SOIL_MINERAL_GRAINS = [
  { id: "sg1", points: "26,296 36,292 40,300 28,302" },
  { id: "sg2", points: "64,310 76,306 80,315 66,317" },
  { id: "sg3", points: "108,298 120,294 124,303 110,305" },
  { id: "sg4", points: "44,328 56,324 60,333 46,335" },
  { id: "sg5", points: "126,322 138,318 142,327 128,329" },
  { id: "sg6", points: "84,334 96,330 100,338 86,340" },
];

export function Stage04EnvironmentalRelease({
  isActive,
  phase,
  onPhaseChange,
}: Stage04EnvironmentalReleaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [replayCount, setReplayCount] = useState(0);

  const immediate = Boolean(prefersReducedMotion);

  // Coordinated 5-phase progression
  useEffect(() => {
    if (!isActive || !isPlaying || immediate || phase >= 5) return;

    const timer = window.setTimeout(() => {
      onPhaseChange((phase + 1) as Stage04Phase);
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [immediate, isActive, isPlaying, onPhaseChange, phase, replayCount]);

  const handleReplay = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.currentTarget.blur();
    onPhaseChange(1);
    setIsPlaying(true);
    setReplayCount((prev) => prev + 1);
  };

  const handleTogglePlay = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.currentTarget.blur();
    if (phase === 5 && !isPlaying) {
      onPhaseChange(1);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const showAirborne = phase === 2 || phase === 5;
  const showRunoff = phase === 3 || phase === 5;
  const showSoil = phase === 4 || phase === 5;

  return (
    <div key={replayCount} className="relative h-full w-full">
      {/* Top Interactive Controls: 5-Phase Progress Indicator + Play/Pause + Replay */}
      <div className="pointer-events-none absolute top-2.5 inset-x-2.5 z-20 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-lg border border-white/10 bg-slate-950/85 p-1 backdrop-blur-sm">
          {([1, 2, 3, 4, 5] as const).map((p) => {
            const isCurrent = p === phase;
            const isDone = p < phase;
            return (
              <button
                key={p}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  event.currentTarget.blur();
                  onPhaseChange(p);
                }}
                aria-label={`Stage 04 Phase ${p}: ${PHASE_TITLES[p]}`}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isCurrent
                    ? "bg-teal-400 text-slate-950"
                    : isDone
                      ? "bg-teal-500/20 text-teal-300 hover:bg-teal-500/30"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                0{p}
              </button>
            );
          })}
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          {!immediate && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause Stage 04" : "Play Stage 04"}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-slate-950/85 px-2 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-sm transition-colors hover:border-teal-400/50 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {isPlaying ? (
                <Pause className="h-3 w-3" />
              ) : (
                <Play className="h-3 w-3" />
              )}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay Stage 04 environmental release sequence"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-sm transition-colors hover:border-teal-400/50 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Replay Stage 04</span>
          </button>
        </div>
      </div>

      {/* Main Environmental Cross-Section SVG */}
      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        role="img"
        aria-label={`Stage 04 Phase ${phase}: ${PHASE_TITLES[phase]}`}
      >
        <defs>
          <linearGradient id="s4AsphaltGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="s4SoilTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1b2333" />
            <stop offset="100%" stopColor="#121826" />
          </linearGradient>

          <linearGradient id="s4SoilSubGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f1522" />
            <stop offset="100%" stopColor="#070b14" />
          </linearGradient>

          <linearGradient id="s4WaterFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="s4AirTrailGrad" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Phase Indicator */}
        <text
          x="18"
          y="50"
          fill="#2dd4bf"
          fontSize="9.5"
          fontWeight="bold"
          fontFamily="monospace"
        >
          PHASE 0{phase} · {PHASE_TITLES[phase]}
        </text>

        {/* 1. ROADSIDE SOIL CROSS-SECTION (Left: x = 14..156, y = 254..344) */}
        <g>
          {/* Upper Soil Horizon */}
          <path
            d="M 14 258 C 48 256, 108 258, 156 254 L 156 290 L 14 290 Z"
            fill="url(#s4SoilTopGrad)"
            stroke="rgba(148, 163, 184, 0.2)"
            strokeWidth="1"
          />
          {/* Deeper Soil Horizon */}
          <rect
            x="14"
            y="290"
            width="142"
            height="54"
            fill="url(#s4SoilSubGrad)"
          />
          <line
            x1="14"
            y1="290"
            x2="156"
            y2="290"
            stroke="rgba(148, 163, 184, 0.14)"
            strokeDasharray="4 4"
          />

          {/* Subtle Soil Mineral Grains */}
          {SOIL_MINERAL_GRAINS.map((grain) => (
            <polygon
              key={grain.id}
              points={grain.points}
              fill="#334155"
              stroke="#475569"
              strokeWidth="0.6"
            />
          ))}

          {/* Concrete Road Curb / Shoulder */}
          <rect
            x="152"
            y="250"
            width="10"
            height="58"
            rx="2"
            fill="#475569"
          />
        </g>

        {/* 2. ASPHALT ROAD LAYER (Center: x = 162..468, y = 252..308) */}
        <g>
          <rect
            x="162"
            y="252"
            width="306"
            height="56"
            fill="url(#s4AsphaltGrad)"
          />
          <line
            x1="162"
            y1="252"
            x2="468"
            y2="252"
            stroke="#94a3b8"
            strokeWidth="1.8"
            strokeOpacity="0.7"
          />
          {/* Asphalt Aggregate Texture */}
          <circle cx="198" cy="272" r="2.2" fill="#64748b" fillOpacity="0.4" />
          <circle cx="246" cy="284" r="2.6" fill="#94a3b8" fillOpacity="0.35" />
          <circle cx="304" cy="270" r="2.3" fill="#64748b" fillOpacity="0.4" />
          <circle cx="358" cy="286" r="2.8" fill="#94a3b8" fillOpacity="0.35" />
          <circle cx="416" cy="274" r="2.4" fill="#64748b" fillOpacity="0.4" />
          <text
            x="315"
            y="296"
            textAnchor="middle"
            fill="#64748b"
            fontSize="9.5"
            fontFamily="monospace"
          >
            ASPHALT LAYER
          </text>
        </g>

        {/* 3. STORMWATER DRAINAGE INLET & WATER CHANNEL (Right: x = 468..626) */}
        <g>
          {/* Inlet Basin Shaft & Drain Pipe */}
          <rect
            x="468"
            y="252"
            width="40"
            height="62"
            fill="#091122"
            stroke="#475569"
            strokeWidth="1.2"
          />
          {/* Storm Drain Grate Bars */}
          <line x1="468" y1="252" x2="508" y2="252" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5 4" />

          {/* Horizontal Stormwater Drainage Channel */}
          <rect
            x="468"
            y="310"
            width="158"
            height="34"
            rx="4"
            fill="#071021"
            stroke="#334155"
            strokeWidth="1.4"
          />
          {/* Shoulder Cap right of drain */}
          <rect
            x="508"
            y="252"
            width="118"
            height="58"
            fill="#111827"
            stroke="rgba(148, 163, 184, 0.18)"
          />
          <text
            x="566"
            y="286"
            textAnchor="middle"
            fill="#64748b"
            fontSize="8.8"
            fontFamily="monospace"
          >
            DRAINAGE INLET
          </text>
        </g>

        {/* 4. TIRE POSITIONED ABOVE THE ASPHALT ROAD SURFACE */}
        <g transform="translate(306, 168)">
          <circle
            cx="0"
            cy="0"
            r="76"
            fill="#0a1222"
            stroke="#f59e0b"
            strokeWidth="2.4"
          />
          <motion.g
            animate={
              immediate || !isActive || !isPlaying ? undefined : { rotate: 360 }
            }
            transition={
              immediate
                ? undefined
                : { duration: 8.5, repeat: Infinity, ease: "linear" }
            }
          >
            {TREAD_ANGLES.map((angle) => (
              <rect
                key={angle}
                x="-3.5"
                y="-80"
                width="7"
                height="6"
                rx="1.2"
                fill="#f59e0b"
                fillOpacity="0.88"
                transform={`rotate(${angle})`}
              />
            ))}
            <circle
              cx="0"
              cy="0"
              r="42"
              fill="#050b18"
              stroke="#94a3b8"
              strokeWidth="1.8"
            />
            {SPOKE_ANGLES.map((angle) => (
              <line
                key={angle}
                x1="0"
                y1="-11"
                x2="0"
                y2="-38"
                stroke="rgba(148, 163, 184, 0.45)"
                strokeWidth="4"
                strokeLinecap="round"
                transform={`rotate(${angle})`}
              />
            ))}
          </motion.g>
          <circle cx="0" cy="0" r="11" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.8" />
        </g>

        {/* ACCUMULATED PARTICLES ON ASPHALT SURFACE (Visible across all phases) */}
        {ROAD_RESIDUAL_PARTICLES.map((p) => (
          <polygon
            key={p.id}
            points={p.shape}
            transform={`translate(${p.x}, ${p.y})`}
            fill={p.source === "tire" ? "#f59e0b" : "#94a3b8"}
            stroke={p.source === "tire" ? "#fbbf24" : "#cbd5e1"}
            strokeWidth="0.6"
          />
        ))}

        {/* PATHWAY 01: AIRBORNE RESUSPENSION (Phases 02 & 05) */}
        {showAirborne && (
          <g>
            {/* Subtle Cyan/Teal Curved Wind Trajectories */}
            <motion.path
              d="M 252 248 C 210 190, 168 136, 98 88"
              fill="none"
              stroke="url(#s4AirTrailGrad)"
              strokeWidth="1.8"
              strokeDasharray="5 4"
              initial={immediate ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={immediate ? { duration: 0 } : { duration: 0.9, ease: "easeOut" }}
            />
            <motion.path
              d="M 268 249 C 224 198, 194 156, 146 128"
              fill="none"
              stroke="url(#s4AirTrailGrad)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={immediate ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={
                immediate ? { duration: 0 } : { delay: 0.15, duration: 0.9, ease: "easeOut" }
              }
            />

            {/* Wind Direction Indicator Arrow */}
            <path
              d="M 188 128 C 166 112, 144 100, 122 92"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="1.5"
              strokeOpacity="0.8"
            />
            <polygon points="126,88 115,90 123,98" fill="#2dd4bf" />

            {/* Atmospheric Particle Dispersion Effect */}
            {AIRBORNE_PARTICLES.map((p) => {
              const fill = p.source === "tire" ? "#f59e0b" : "#94a3b8";
              const stroke = p.source === "tire" ? "#fbbf24" : "#cbd5e1";

              if (immediate || !isPlaying) {
                return (
                  <polygon
                    key={p.id}
                    points={p.shape}
                    transform={`translate(${p.endX + 18}, ${p.endY + 14})`}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="0.6"
                  />
                );
              }

              return (
                <motion.polygon
                  key={p.id}
                  points={p.shape}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="0.6"
                  initial={{ x: p.startX, y: p.startY, opacity: 0 }}
                  animate={{
                    x: [p.startX, p.midX, p.endX],
                    y: [p.startY, p.midY, p.endY],
                    opacity: [0, 0.95, 0.75, 0],
                  }}
                  transition={{
                    delay: p.delay,
                    duration: p.duration,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              );
            })}

            {/* Label: AIRBORNE RESUSPENSION */}
            <rect
              x="18"
              y="62"
              width="164"
              height="22"
              rx="6"
              fill="rgba(2, 6, 23, 0.88)"
              stroke="rgba(45, 212, 191, 0.45)"
            />
            <text
              x="100"
              y="76.5"
              textAnchor="middle"
              fill="#2dd4bf"
              fontSize="9.8"
              fontWeight="bold"
              fontFamily="monospace"
            >
              AIRBORNE RESUSPENSION
            </text>
          </g>
        )}

        {/* PATHWAY 02: STORMWATER RUNOFF (Phases 03 & 05) */}
        {showRunoff && (
          <g>
            {/* Animated Rainfall */}
            {RAINDROPS.map((drop) =>
              immediate || !isPlaying ? (
                <line
                  key={drop.id}
                  x1={drop.x}
                  y1="110"
                  x2={drop.x - 6}
                  y2="124"
                  stroke="#38bdf8"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              ) : (
                <motion.line
                  key={drop.id}
                  x1={drop.x}
                  y1="56"
                  x2={drop.x - 7}
                  y2="70"
                  stroke="#38bdf8"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  initial={{ opacity: 0, y: 0, x: 0 }}
                  animate={{
                    opacity: [0, 0.65, 0.5, 0],
                    y: [0, 175],
                    x: [0, -24],
                  }}
                  transition={{
                    delay: drop.delay,
                    duration: 1.05,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )
            )}

            {/* Thin Water Layer Flowing Along Asphalt Surface Toward Inlet */}
            <motion.path
              d="M 190 250.5 L 474 250.5 L 474 252.5 L 190 252.5 Z"
              fill="url(#s4WaterFlowGrad)"
              initial={immediate ? { opacity: 0.9 } : { opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.5 }}
            />

            {/* Water Cascading into Inlet & Flowing Through Drainage Channel */}
            <path
              d="M 474 252 L 492 252 L 492 326 L 624 326 L 624 342 L 474 342 Z"
              fill="rgba(34, 211, 238, 0.24)"
            />
            <motion.path
              d="M 484 258 L 484 333 L 618 333"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.8"
              strokeDasharray="6 5"
              animate={
                immediate || !isPlaying
                  ? undefined
                  : { strokeDashoffset: [0, -22] }
              }
              transition={
                immediate
                  ? undefined
                  : { duration: 1.1, repeat: Infinity, ease: "linear" }
              }
            />

            {/* Particles Transported by Flowing Water into Drainage Channel */}
            {RUNOFF_PARTICLES.map((p) => {
              const fill = p.source === "tire" ? "#f59e0b" : "#94a3b8";
              const stroke = p.source === "tire" ? "#fbbf24" : "#cbd5e1";

              if (immediate || !isPlaying) {
                return (
                  <polygon
                    key={p.id}
                    points={p.shape}
                    transform={`translate(${p.waypointsX[3]}, ${p.waypointsY[3]})`}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="0.6"
                  />
                );
              }

              return (
                <motion.polygon
                  key={p.id}
                  points={p.shape}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="0.6"
                  initial={{ x: p.waypointsX[0], y: p.waypointsY[0], opacity: 0 }}
                  animate={{
                    x: p.waypointsX,
                    y: p.waypointsY,
                    opacity: [0, 1, 1, 1, 0],
                  }}
                  transition={{
                    delay: p.delay,
                    duration: p.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              );
            })}

            {/* Label: STORMWATER RUNOFF */}
            <line
              x1="528"
              y1="214"
              x2="488"
              y2="246"
              stroke="#22d3ee"
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <rect
              x="448"
              y="190"
              width="162"
              height="22"
              rx="6"
              fill="rgba(2, 6, 23, 0.88)"
              stroke="rgba(34, 211, 238, 0.45)"
            />
            <text
              x="529"
              y="204.5"
              textAnchor="middle"
              fill="#22d3ee"
              fontSize="9.8"
              fontWeight="bold"
              fontFamily="monospace"
            >
              STORMWATER RUNOFF
            </text>
          </g>
        )}

        {/* PATHWAY 03: ROADSIDE SOIL DEPOSITION (Phases 04 & 05) */}
        {showSoil && (
          <g>
            {/* Subtle Deposition Trajectory Arc Over Road Shoulder */}
            <motion.path
              d="M 182 248 C 154 240, 126 246, 98 264"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              initial={immediate ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={immediate ? { duration: 0 } : { duration: 0.8, ease: "easeOut" }}
            />

            {/* Particles Moving Into & Settling Within Upper Soil Layer */}
            {SOIL_PARTICLES.map((p) => {
              const fill = p.source === "tire" ? "#f59e0b" : "#cbd5e1";
              const stroke = p.source === "tire" ? "#fde68a" : "#f8fafc";

              return (
                <motion.polygon
                  key={p.id}
                  points={p.shape}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="0.7"
                  initial={
                    immediate
                      ? { x: p.endX, y: p.endY, opacity: 1 }
                      : { x: p.startX, y: p.startY, opacity: 0.4 }
                  }
                  animate={{ x: p.endX, y: p.endY, opacity: 1 }}
                  transition={
                    immediate
                      ? { duration: 0 }
                      : {
                          delay: p.delay,
                          duration: 1.25,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                />
              );
            })}

            {/* Label: ROADSIDE SOIL DEPOSITION */}
            <line
              x1="92"
              y1="226"
              x2="92"
              y2="258"
              stroke="#2dd4bf"
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <rect
              x="16"
              y="202"
              width="174"
              height="22"
              rx="6"
              fill="rgba(2, 6, 23, 0.88)"
              stroke="rgba(45, 212, 191, 0.45)"
            />
            <text
              x="103"
              y="216.5"
              textAnchor="middle"
              fill="#2dd4bf"
              fontSize="9.6"
              fontWeight="bold"
              fontFamily="monospace"
            >
              ROADSIDE SOIL DEPOSITION
            </text>
          </g>
        )}

        {/* Bottom Explanatory Caption (Clean 2-line layout with generous padding) */}
        <rect
          x="14"
          y="352"
          width="612"
          height="40"
          rx="8"
          fill="rgba(2, 6, 23, 0.9)"
          stroke="rgba(255, 255, 255, 0.12)"
        />
        <text
          x="320"
          y="368"
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="10"
          fontFamily="sans-serif"
        >
          Airborne resuspension, stormwater runoff, and roadside soil deposition
        </text>
        <text
          x="320"
          y="383"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="9.8"
          fontFamily="sans-serif"
        >
          redistribute TRWPs across distinct environmental compartments.
        </text>
      </svg>
    </div>
  );
}