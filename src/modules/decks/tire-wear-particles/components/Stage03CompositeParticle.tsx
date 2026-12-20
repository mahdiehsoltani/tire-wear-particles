"use client";

import { useEffect, useState } from "react";
import { Layers, Pause, Play, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

export type Stage03Phase = 1 | 2 | 3 | 4;
type ComponentId = "matrix" | "minerals" | "carbon" | "binder";

interface Stage03CompositeParticleProps {
  isActive: boolean;
  phase: Stage03Phase;
  onPhaseChange: (phase: Stage03Phase) => void;
}

interface PhaseMeta {
  title: string;
}

interface ComponentMeta {
  id: ComponentId;
  label: string;
  note: string;
  accentClass: string;
}

const PHASE_META: Record<Stage03Phase, PhaseMeta> = {
  1: { title: "MATERIAL ORIGINS" },
  2: { title: "MECHANICAL INCORPORATION" },
  3: { title: "COMPOSITE PARTICLE STRUCTURE" },
  4: { title: "COMPOSITION & MORPHOLOGY" },
};

const COMPONENT_META: Record<ComponentId, ComponentMeta> = {
  matrix: {
    id: "matrix",
    label: "TIRE-DERIVED ELASTOMERIC MATRIX",
    note: "Continuous irregular rubber host phase (NR, SBR, BR) formed during tread wear.",
    accentClass: "border-amber-600 bg-amber-500/15 text-amber-900",
  },
  minerals: {
    id: "minerals",
    label: "ROAD-DERIVED MINERAL INCLUSIONS",
    note: "Angular inorganic aggregate fragments mechanically embedded into the elastomer.",
    accentClass: "border-slate-600 bg-slate-200 text-slate-900",
  },
  carbon: {
    id: "carbon",
    label: "CARBON BLACK & ADDITIVES",
    note: "Dispersed dark reinforcing filler clusters and chemical additives within the rubber.",
    accentClass: "border-slate-800 bg-slate-800 text-white",
  },
  binder: {
    id: "binder",
    label: "ASPHALT BINDER",
    note: "Bituminous road-derived residue coating mineral interfaces inside the composite.",
    accentClass: "border-teal-600 bg-teal-500/15 text-teal-900",
  },
};

const TRWP_OUTER_PATH =
  "M -108 -14 C -114 -44, -84 -68, -42 -66 C -10 -64, 18 -74, 52 -64 C 92 -52, 118 -26, 114 10 C 110 42, 82 64, 44 62 C 12 60, -18 72, -54 64 C -88 56, -104 24, -108 -14 Z";

const TRWP_CUTAWAY_PATH =
  "M -64 -26 C -48 -46, -12 -50, 22 -44 C 54 -38, 76 -20, 74 8 C 72 30, 46 44, 14 42 C -18 40, -48 44, -64 26 C -76 12, -74 -10, -64 -26 Z";

const MINERAL_INCLUSIONS = [
  { id: "inc1", points: "-42,-20 -18,-32 -8,-14 -26,-2 -44,-8", shade: "#cbd5e1", edge: "#475569" },
  { id: "inc2", points: "8,-26 36,-30 46,-10 22,-2 4,-12", shade: "#94a3b8", edge: "#334155" },
  { id: "inc3", points: "-16,4 12,-2 20,20 -4,28 -22,16", shade: "#cbd5e1", edge: "#475569" },
  { id: "inc4", points: "34,6 60,2 64,22 42,30 28,18", shade: "#94a3b8", edge: "#334155" },
  { id: "inc5", points: "-84,-34 -68,-46 -60,-32 -76,-22", shade: "#94a3b8", edge: "#334155" },
  { id: "inc6", points: "78,-34 98,-26 92,-8 72,-16", shade: "#cbd5e1", edge: "#475569" },
];

const CARBON_CLUSTERS = [
  { id: "cb1", path: "M -52 12 C -46 6, -34 10, -36 20 C -38 28, -54 24, -52 12 Z" },
  { id: "cb2", path: "M -6 -24 C 2 -28, 12 -22, 8 -14 C 4 -8, -8 -14, -6 -24 Z" },
  { id: "cb3", path: "M 48 -18 C 56 -22, 64 -14, 60 -6 C 54 0, 44 -8, 48 -18 Z" },
  { id: "cb4", path: "M -84 8 C -76 2, -68 12, -74 20 C -80 26, -88 16, -84 8 Z" },
  { id: "cb5", path: "M 22 36 C 32 32, 42 40, 34 48 C 26 52, 16 44, 22 36 Z" },
];

const ASPHALT_BINDER_POCKETS = [
  { id: "ab1", path: "M -46 -22 L -16 -35 L -6 -16 L -28 2 L -48 -10 Z" },
  { id: "ab2", path: "M 6 -28 L 38 -33 L 49 -9 L 22 1 L 2 -14 Z" },
  { id: "ab3", path: "M 32 4 L 63 0 L 67 24 L 40 33 L 24 19 Z" },
];

export function Stage03CompositeParticle({
  isActive,
  phase,
  onPhaseChange,
}: Stage03CompositeParticleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isCutaway, setIsCutaway] = useState(true);
  const [selectedComponent, setSelectedComponent] =
    useState<ComponentId | null>(null);
  const [replayCount, setReplayCount] = useState(0);

  const immediate = Boolean(prefersReducedMotion);

  useEffect(() => {
    if (!isActive || !isPlaying || immediate || phase >= 4) return;

    const timer = window.setTimeout(() => {
      onPhaseChange((phase + 1) as Stage03Phase);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [immediate, isActive, isPlaying, onPhaseChange, phase, replayCount]);

  const handleReplay = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.currentTarget.blur();
    setSelectedComponent(null);
    setIsCutaway(true);
    onPhaseChange(1);
    setIsPlaying(true);
    setReplayCount((prev) => prev + 1);
  };

  const handleTogglePlay = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.currentTarget.blur();
    if (phase === 4 && !isPlaying) {
      onPhaseChange(1);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleExploreCutaway = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.currentTarget.blur();
    if (phase < 3) {
      onPhaseChange(3);
      setIsCutaway(true);
      setIsPlaying(false);
    } else {
      setIsCutaway((prev) => !prev);
    }
  };

  const handleSelectComponent = (
    id: ComponentId,
    event: React.MouseEvent
  ) => {
    event.stopPropagation();
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.blur();
    }
    if (phase < 3) onPhaseChange(3);
    setIsCutaway(true);
    setSelectedComponent((prev) => (prev === id ? null : id));
  };

  const particleCenterX = phase === 4 ? 204 : 320;
  const particleCenterY = 184;
  const showCutaway = isCutaway && phase >= 3;

  const opacityFor = (id: ComponentId) => {
    if (!selectedComponent) return 1;
    return selectedComponent === id ? 1 : 0.32;
  };

  return (
    <div
      key={replayCount}
      onClick={(event) => {
        if (selectedComponent) {
          event.stopPropagation();
          setSelectedComponent(null);
        }
      }}
      className="relative h-full w-full bg-slate-50"
    >
      <div className="pointer-events-none absolute top-2.5 inset-x-2.5 z-20 flex flex-wrap items-center justify-between gap-1.5">
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 p-1 shadow-sm">
          {([1, 2, 3, 4] as const).map((p) => {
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
                aria-label={`Stage 03 Phase ${p}: ${PHASE_META[p].title}`}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "rounded-md px-2.5 py-0.5 font-mono text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isCurrent
                    ? "bg-amber-600 text-white"
                    : isDone
                      ? "bg-teal-500/15 text-teal-700 hover:bg-teal-500/25"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                0{p}
              </button>
            );
          })}
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleExploreCutaway}
            aria-pressed={showCutaway}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              showCutaway
                ? "border-teal-600 bg-teal-600 text-white"
                : "border-slate-200 bg-white/95 text-slate-700 hover:border-teal-600 hover:text-teal-700"
            )}
          >
            <Layers className="h-3 w-3" />
            <span>EXPLORE PARTICLE STRUCTURE</span>
          </button>

          {!immediate && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause Stage 03" : "Play Stage 03"}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 shadow-sm transition-colors hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay Stage 03 composite particle formation"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 shadow-sm transition-colors hover:border-amber-600 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Replay Stage 03</span>
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        role="img"
        aria-label={`Stage 03 Phase ${phase}: ${PHASE_META[phase].title}`}
      >
        <defs>
          <radialGradient id="s3CoreGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.12" />
            <stop offset="65%" stopColor="#94a3b8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="s3Elastomer3D" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="52%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#9a3412" />
          </radialGradient>

          <linearGradient id="s3CutawayInterior" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c2d12" />
            <stop offset="55%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#431407" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="640" height="400" fill="#f8fafc" />
        <circle cx={particleCenterX} cy={particleCenterY} r="158" fill="url(#s3CoreGlow)" />

        <text x="18" y="56" fill="#0f766e" fontSize="11" fontWeight="bold" fontFamily="monospace">
          PHASE 0{phase} · {PHASE_META[phase].title}
        </text>

        {phase === 1 && (
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={immediate ? { duration: 0 } : { duration: 0.45 }}
          >
            <motion.g
              initial={immediate ? { x: 0 } : { x: -16 }}
              animate={{ x: immediate ? 0 : 12 }}
              transition={immediate ? { duration: 0 } : { duration: 2.2, ease: "easeInOut" }}
            >
              <polygon points="118,164 156,146 184,168 164,198 124,190" fill="#ea580c" stroke="#9a3412" strokeWidth="1.8" />
              <polygon points="154,212 188,202 204,228 170,242 146,226" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
              <polygon points="94,204 128,196 138,220 108,228" fill="#ea580c" stroke="#9a3412" strokeWidth="1.5" />
              <text x="146" y="124" textAnchor="middle" fill="#c2410c" fontSize="12" fontWeight="bold" fontFamily="monospace">
                TIRE-DERIVED ORIGIN
              </text>
              <text x="146" y="266" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="sans-serif">
                Elastomeric fragments
              </text>
            </motion.g>

            <motion.g
              initial={immediate ? { x: 0 } : { x: 16 }}
              animate={{ x: immediate ? 0 : -12 }}
              transition={immediate ? { duration: 0 } : { duration: 2.2, ease: "easeInOut" }}
            >
              <polygon points="460,152 498,142 518,172 486,192 454,176" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
              <polygon points="442,206 476,198 486,228 452,238 434,220" fill="#64748b" stroke="#1e293b" strokeWidth="1.5" />
              <polygon points="502,198 534,190 544,218 512,226" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
              <text x="488" y="124" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="bold" fontFamily="monospace">
                ROAD-DERIVED ORIGIN
              </text>
              <text x="488" y="266" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="sans-serif">
                Mineral &amp; asphalt fragments
              </text>
            </motion.g>

            <text x="320" y="194" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
              SEPARATE WEAR SOURCES
            </text>
            <line x1="224" y1="190" x2="248" y2="190" stroke="#0d9488" strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1="392" y1="190" x2="416" y2="190" stroke="#0d9488" strokeWidth="1.6" strokeDasharray="3 3" />
          </motion.g>
        )}

        {phase === 2 && (
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={immediate ? { duration: 0 } : { duration: 0.45 }}
          >
            <line x1="200" y1="88" x2="430" y2="88" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="5 4" />
            <polygon points="426,83 438,88 426,93" fill="#0d9488" />
            <text x="320" y="76" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
              SHEAR &amp; COMPRESSION DURING WEAR
            </text>

            <g transform="translate(320, 184)">
              <motion.path
                d={TRWP_OUTER_PATH}
                fill="url(#s3Elastomer3D)"
                stroke="#9a3412"
                strokeWidth="2.2"
                initial={immediate ? { scale: 1 } : { scaleX: 1.12, scaleY: 0.88 }}
                animate={{ scaleX: 1, scaleY: 1 }}
                transition={immediate ? { duration: 0 } : { duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />

              {MINERAL_INCLUSIONS.map((inc, idx) => (
                <motion.polygon
                  key={inc.id}
                  points={inc.points}
                  fill={inc.shade}
                  stroke={inc.edge}
                  strokeWidth="1.2"
                  initial={immediate ? { x: 0, y: 0, opacity: 1 } : { x: idx % 2 === 0 ? 18 : -16, y: 28, opacity: 0.4 }}
                  animate={{ x: 0, y: 0, opacity: 0.98 }}
                  transition={immediate ? { duration: 0 } : { delay: 0.25 + idx * 0.12, duration: 1.1, ease: "easeOut" }}
                />
              ))}

              <line x1="-38" y1="98" x2="-38" y2="72" stroke="#0d9488" strokeWidth="2.2" />
              <polygon points="-43,76 -33,76 -38,66" fill="#0d9488" />
              <line x1="38" y1="98" x2="38" y2="72" stroke="#0d9488" strokeWidth="2.2" />
              <polygon points="33,76 43,76 38,66" fill="#0d9488" />
            </g>

            <text x="320" y="314" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
              Mineral &amp; binder inclusions mechanically incorporated into elastomer during abrasion
            </text>
          </motion.g>
        )}

        {phase >= 3 && (
          <g>
            <foreignObject
              x={particleCenterX - 155}
              y={particleCenterY - 110}
              width="310"
              height="220"
              style={{ overflow: "visible" }}
            >
              <div
                style={{
                  perspective: "900px",
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <motion.div
                  style={{
                    transformStyle: "preserve-3d",
                    width: "100%",
                    height: "100%",
                  }}
                  animate={
                    immediate || !isActive || !isPlaying
                      ? { rotateY: 0, rotateX: 0, rotateZ: 0 }
                      : {
                          rotateY: [-15, 15, -15],
                          rotateX: [6, -5, 6],
                          rotateZ: [-2.5, 2.5, -2.5],
                        }
                  }
                  transition={
                    immediate
                      ? { duration: 0 }
                      : { duration: 11, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <svg viewBox="-140 -95 280 190" className="h-full w-full overflow-visible">
                    <ellipse cx="4" cy="74" rx="92" ry="12" fill="rgba(15, 23, 42, 0.14)" />

                    <motion.g
                      onClick={(e) => handleSelectComponent("matrix", e)}
                      className="cursor-pointer"
                      animate={{ opacity: opacityFor("matrix") }}
                      transition={{ duration: 0.25 }}
                    >
                      <path
                        d={TRWP_OUTER_PATH}
                        fill="url(#s3Elastomer3D)"
                        stroke={selectedComponent === "matrix" ? "#f59e0b" : "#9a3412"}
                        strokeWidth={selectedComponent === "matrix" ? 3.5 : 2.2}
                      />
                      <path
                        d="M -88 -24 C -68 -42, -32 -48, 8 -46"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.35)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </motion.g>

                    <motion.g
                      onClick={(e) => handleSelectComponent("minerals", e)}
                      className="cursor-pointer"
                      animate={{ opacity: opacityFor("minerals") }}
                      transition={{ duration: 0.25 }}
                    >
                      {MINERAL_INCLUSIONS.slice(4).map((inc) => (
                        <polygon
                          key={inc.id}
                          points={inc.points}
                          fill={inc.shade}
                          stroke={selectedComponent === "minerals" ? "#0284c7" : inc.edge}
                          strokeWidth={selectedComponent === "minerals" ? 2 : 1.2}
                        />
                      ))}
                    </motion.g>

                    <motion.g
                      onClick={(e) => handleSelectComponent("carbon", e)}
                      className="cursor-pointer"
                      animate={{ opacity: opacityFor("carbon") }}
                      transition={{ duration: 0.25 }}
                    >
                      {CARBON_CLUSTERS.slice(3).map((cb) => (
                        <path
                          key={cb.id}
                          d={cb.path}
                          fill="#0f172a"
                          stroke={selectedComponent === "carbon" ? "#38bdf8" : "#334155"}
                          strokeWidth={selectedComponent === "carbon" ? 1.8 : 1}
                        />
                      ))}
                    </motion.g>

                    {showCutaway && (
                      <motion.g
                        initial={immediate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={immediate ? { duration: 0 } : { duration: 0.4 }}
                      >
                        <path d={TRWP_CUTAWAY_PATH} fill="url(#s3CutawayInterior)" stroke="#fdba74" strokeWidth="1.6" />

                        <motion.g
                          onClick={(e) => handleSelectComponent("binder", e)}
                          className="cursor-pointer"
                          animate={{ opacity: opacityFor("binder") }}
                          transition={{ duration: 0.25 }}
                        >
                          {ASPHALT_BINDER_POCKETS.map((pocket) => (
                            <path
                              key={pocket.id}
                              d={pocket.path}
                              fill="#1e293b"
                              stroke={selectedComponent === "binder" ? "#2dd4bf" : "#475569"}
                              strokeWidth={selectedComponent === "binder" ? 2.2 : 1.1}
                            />
                          ))}
                        </motion.g>

                        <motion.g
                          onClick={(e) => handleSelectComponent("carbon", e)}
                          className="cursor-pointer"
                          animate={{ opacity: opacityFor("carbon") }}
                          transition={{ duration: 0.25 }}
                        >
                          {CARBON_CLUSTERS.slice(0, 3).map((cb) => (
                            <path
                              key={cb.id}
                              d={cb.path}
                              fill="#020617"
                              stroke={selectedComponent === "carbon" ? "#38bdf8" : "#334155"}
                              strokeWidth={selectedComponent === "carbon" ? 1.8 : 0.9}
                            />
                          ))}
                        </motion.g>

                        <motion.g
                          onClick={(e) => handleSelectComponent("minerals", e)}
                          className="cursor-pointer"
                          animate={{ opacity: opacityFor("minerals") }}
                          transition={{ duration: 0.25 }}
                        >
                          {MINERAL_INCLUSIONS.slice(0, 4).map((inc) => (
                            <polygon
                              key={inc.id}
                              points={inc.points}
                              fill={inc.shade}
                              stroke={selectedComponent === "minerals" ? "#0284c7" : inc.edge}
                              strokeWidth={selectedComponent === "minerals" ? 2.2 : 1.2}
                            />
                          ))}
                        </motion.g>
                      </motion.g>
                    )}
                  </svg>
                </motion.div>
              </div>
            </foreignObject>

            {phase === 3 && (
              <g>
                <rect x="242" y="42" width="156" height="24" rx="6" fill="#ffffff" stroke="#d97706" />
                <text x="320" y="58" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                  COMPOSITE TRWP
                </text>

                <line x1="188" y1="108" x2="238" y2="132" stroke="#d97706" strokeWidth="1.4" />
                <circle cx="238" cy="132" r="2.8" fill="#d97706" />

                <line x1="188" y1="264" x2="262" y2="206" stroke="#334155" strokeWidth="1.4" />
                <circle cx="262" cy="206" r="2.8" fill="#334155" />

                <line x1="448" y1="108" x2="352" y2="164" stroke="#475569" strokeWidth="1.4" />
                <circle cx="352" cy="164" r="2.8" fill="#475569" />

                <line x1="448" y1="264" x2="366" y2="204" stroke="#0d9488" strokeWidth="1.4" />
                <circle cx="366" cy="204" r="2.8" fill="#0d9488" />
              </g>
            )}

            {phase === 4 && (
              <motion.g
                initial={immediate ? { opacity: 1 } : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={immediate ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }}
              >
                <text x="204" y="74" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                  COMPOSITE TRWP (3D)
                </text>

                <g transform="translate(50, 260)">
                  <text x="0" y="10" fill="#475569" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                    MULTIPLE ANGLES · VARIABLE MORPHOLOGY &amp; RATIO
                  </text>
                  <path d="M 10 26 C 14 16, 44 16, 56 26 C 62 34, 34 42, 14 36 Z" fill="rgba(234, 88, 12, 0.35)" stroke="#c2410c" strokeWidth="1.4" />
                  <polygon points="28,24 38,22 40,31 27,32" fill="#64748b" />

                  <path d="M 96 22 C 110 14, 130 20, 128 32 C 126 42, 102 44, 92 34 Z" fill="rgba(234, 88, 12, 0.3)" stroke="#c2410c" strokeWidth="1.4" />
                  <polygon points="104,22 118,24 114,35 100,32" fill="#475569" />
                  <polygon points="116,28 125,27 124,36 115,36" fill="#94a3b8" />

                  <path d="M 164 26 L 194 18 L 214 28 L 198 40 L 172 38 Z" fill="rgba(234, 88, 12, 0.35)" stroke="#c2410c" strokeWidth="1.4" />
                  <polygon points="182,24 196,23 194,34 180,33" fill="#64748b" />
                </g>

                <g transform="translate(352, 60)">
                  <rect x="0" y="0" width="270" height="262" rx="12" fill="#ffffff" stroke="#cbd5e1" />
                  <text x="14" y="22" fill="#0f766e" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                    APPROX. AVERAGE MASS ESTIMATE
                  </text>

                  <rect x="14" y="32" width="242" height="18" rx="6" fill="#e2e8f0" />
                  <rect x="14" y="32" width="121" height="18" rx="6" fill="#ea580c" />
                  <rect x="135" y="32" width="121" height="18" rx="6" fill="#64748b" />

                  <circle cx="20" cy="68" r="5" fill="#ea580c" />
                  <text x="32" y="72" fill="#c2410c" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                    ~50% Tire-Derived Material
                  </text>

                  <circle cx="20" cy="89" r="5" fill="#64748b" />
                  <text x="32" y="93" fill="#334155" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                    ~50% Road-Derived Material
                  </text>

                  <line x1="14" y1="108" x2="256" y2="108" stroke="#e2e8f0" />
                  <text x="14" y="126" fill="#0f172a" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                    TRWP CHARACTERISTICS
                  </text>
                  <text x="14" y="144" fill="#334155" fontSize="10.8" fontFamily="sans-serif">
                    • Heterogeneous composite structure
                  </text>
                  <text x="14" y="160" fill="#334155" fontSize="10.8" fontFamily="sans-serif">
                    • Irregular, non-spherical morphology
                  </text>
                  <text x="14" y="176" fill="#334155" fontSize="10.8" fontFamily="sans-serif">
                    • Variable particle dimensions
                  </text>
                  <text x="14" y="192" fill="#334155" fontSize="10.8" fontFamily="sans-serif">
                    • Variable tire-to-road material ratio
                  </text>

                  <rect x="12" y="204" width="246" height="48" rx="6" fill="#fffbeb" stroke="#fcd34d" />
                  <text x="20" y="223" fill="#92400e" fontSize="9.2" fontWeight="600" fontFamily="sans-serif">
                    Actual composition varies with tire formulation,
                  </text>
                  <text x="20" y="238" fill="#92400e" fontSize="9.2" fontWeight="600" fontFamily="sans-serif">
                    road material, wear conditions, and sampling method.
                  </text>
                </g>
              </motion.g>
            )}
          </g>
        )}

        <rect x="16" y="338" width="608" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1" />
        <text x="320" y="358" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
          TRWPs are heterogeneous composite wear particles containing
        </text>
        <text x="320" y="375" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
          tire-derived elastomeric materials and road-derived mineral components.
        </text>
      </svg>

      {phase === 3 && (
        <>
          <button
            type="button"
            onClick={(e) => handleSelectComponent("matrix", e)}
            className={cn(
              "absolute top-[20%] left-2.5 z-20 max-w-[30%] rounded-lg border px-2.5 py-1.5 text-left font-mono text-[10px] font-bold leading-tight shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              selectedComponent === "matrix"
                ? COMPONENT_META.matrix.accentClass
                : "border-amber-500/40 bg-white/95 text-amber-800 hover:border-amber-600"
            )}
          >
            TIRE-DERIVED ELASTOMERIC MATRIX
          </button>

          <button
            type="button"
            onClick={(e) => handleSelectComponent("carbon", e)}
            className={cn(
              "absolute bottom-[25%] left-2.5 z-20 max-w-[30%] rounded-lg border px-2.5 py-1.5 text-left font-mono text-[10px] font-bold leading-tight shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              selectedComponent === "carbon"
                ? COMPONENT_META.carbon.accentClass
                : "border-slate-300 bg-white/95 text-slate-800 hover:border-slate-500"
            )}
          >
            CARBON BLACK &amp; ADDITIVES
          </button>

          <button
            type="button"
            onClick={(e) => handleSelectComponent("minerals", e)}
            className={cn(
              "absolute top-[20%] right-2.5 z-20 max-w-[30%] rounded-lg border px-2.5 py-1.5 text-right font-mono text-[10px] font-bold leading-tight shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              selectedComponent === "minerals"
                ? COMPONENT_META.minerals.accentClass
                : "border-slate-300 bg-white/95 text-slate-700 hover:border-slate-500"
            )}
          >
            ROAD-DERIVED MINERAL INCLUSIONS
          </button>

          <button
            type="button"
            onClick={(e) => handleSelectComponent("binder", e)}
            className={cn(
              "absolute bottom-[25%] right-2.5 z-20 max-w-[30%] rounded-lg border px-2.5 py-1.5 text-right font-mono text-[10px] font-bold leading-tight shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              selectedComponent === "binder"
                ? COMPONENT_META.binder.accentClass
                : "border-teal-500/40 bg-white/95 text-teal-800 hover:border-teal-600"
            )}
          >
            ASPHALT BINDER
          </button>

          {selectedComponent && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-[16%] left-1/2 z-20 w-[86%] -translate-x-1/2 rounded-lg border border-teal-600/35 bg-white/95 px-3 py-1.5 text-center shadow-md"
            >
              <span className="font-mono text-[10px] font-bold text-teal-700">
                {COMPONENT_META[selectedComponent].label}:{" "}
              </span>
              <span className="text-[11px] font-medium text-slate-800">
                {COMPONENT_META[selectedComponent].note}
              </span>
            </div>
          )}

          {!selectedComponent && (
            <div className="pointer-events-none absolute bottom-[17%] left-1/2 z-20 -translate-x-1/2 font-mono text-[10px] font-medium text-teal-700">
              Click any component label or particle region to highlight
            </div>
          )}
        </>
      )}
    </div>
  );
}