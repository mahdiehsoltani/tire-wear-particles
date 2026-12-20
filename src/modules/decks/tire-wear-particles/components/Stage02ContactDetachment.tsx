"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

export type Stage02Phase = 1 | 2 | 3 | 4;

interface Stage02ContactDetachmentProps {
  isActive: boolean;
  phase: Stage02Phase;
  onPhaseChange: (phase: Stage02Phase) => void;
}

interface PhaseMeta {
  label: string;
  caption: string;
}

const PHASE_INFO: Record<Stage02Phase, PhaseMeta> = {
  1: {
    label: "REPEATED CONTACT & MECHANICAL LOADING",
    caption:
      "Cyclic rolling contact stresses the elastomer tread against rough road aggregates.",
  },
  2: {
    label: "MECHANICAL ABRASION",
    caption:
      "Localized micro-abrasion wears the lower rubber tread and contacting mineral peaks.",
  },
  3: {
    label: "PARTICLE DETACHMENT",
    caption:
      "Irregular elastomer and angular mineral fragments detach separately from each surface.",
  },
  4: {
    label: "DETACHED TIRE AND ROAD WEAR PARTICLES",
    caption:
      "Distinct tire-derived and road-derived wear fragments accumulate near the interface.",
  },
};

const LOADED_TIRE_PATH =
  "M 0 -114 C 63 -114, 116 -62, 116 2 C 116 32, 108 56, 92 74 C 80 89, 64 103, 46 104 C 18 104, -18 104, -46 104 C -64 103, -80 89, -92 74 C -108 56, -116 32, -116 2 C -116 -62, -63 -114, 0 -114 Z";

const LOADED_PLY_PATH =
  "M 0 -88 C 48 -88, 90 -47, 90 2 C 90 25, 83 44, 71 58 C 62 70, 50 79, 36 80 C 14 80, -14 80, -36 80 C -50 79, -62 70, -71 58 C -83 44, -90 25, -90 2 C -90 -47, -48 -88, 0 -88 Z";

const TREAD_ANGLES = Array.from({ length: 24 }, (_, idx) => idx * 15);
const SPOKE_ANGLES = [0, 60, 120, 180, 240, 300];

const ROAD_AGGREGATES = [
  { id: "r1", points: "22,284 36,279 42,290 26,294", tone: "#94a3b8" },
  { id: "r2", points: "74,292 89,286 96,297 79,301", tone: "#cbd5e1" },
  { id: "r3", points: "126,279 140,275 146,287 129,289", tone: "#94a3b8" },
  { id: "r4", points: "176,293 192,288 198,299 180,302", tone: "#cbd5e1" },
  { id: "r5", points: "226,280 242,276 248,288 231,291", tone: "#94a3b8" },
  { id: "r6", points: "272,273 286,267.5 297,274 288,284 274,282", tone: "#cbd5e1" },
  { id: "r7", points: "308,272 321,267.2 334,273 329,284 312,283", tone: "#e2e8f0" },
  { id: "r8", points: "344,273 356,267.8 367,274 362,283 347,282", tone: "#cbd5e1" },
  { id: "r9", points: "406,294 421,288 428,300 411,303", tone: "#94a3b8" },
  { id: "r10", points: "458,280 473,275 479,288 462,290", tone: "#cbd5e1" },
  { id: "r11", points: "512,292 528,287 534,299 516,302", tone: "#94a3b8" },
  { id: "r12", points: "566,281 582,277 588,289 570,292", tone: "#cbd5e1" },
];

interface FragmentSpec {
  id: string;
  source: "tire" | "road";
  shape: string;
  originX: number;
  originY: number;
  detachX: number;
  detachY: number;
  settledX: number;
  settledY: number;
  rotate: number;
  delay: number;
}

const WEAR_FRAGMENTS: FragmentSpec[] = [
  { id: "t1", source: "tire", shape: "-6,-2.5 3.5,-3.5 7,1.5 -2.5,3.5 -7,1", originX: 282, originY: 265, detachX: 232, detachY: 244, settledX: 196, settledY: 228, rotate: -24, delay: 0.05 },
  { id: "t2", source: "tire", shape: "-4,-3 5,-1.5 3,3 -4.5,2", originX: 298, originY: 264, detachX: 252, detachY: 252, settledX: 224, settledY: 240, rotate: 18, delay: 0.22 },
  { id: "t3", source: "tire", shape: "-7,-1.5 2.5,-3.5 6,0.5 0,3 -5.5,2.5", originX: 314, originY: 265, detachX: 246, detachY: 236, settledX: 174, settledY: 212, rotate: -38, delay: 0.38 },
  { id: "t4", source: "tire", shape: "-3.5,-2.5 3.5,-1 5,2.5 -1,3.5 -5,0", originX: 288, originY: 266, detachX: 260, detachY: 258, settledX: 244, settledY: 248, rotate: 32, delay: 0.54 },
  { id: "t5", source: "tire", shape: "-5,-1.5 4,-3 5,2 -3.5,2.5", originX: 334, originY: 265, detachX: 268, detachY: 248, settledX: 212, settledY: 222, rotate: -16, delay: 0.7 },
  { id: "m1", source: "road", shape: "-4.5,-3.5 2.5,-4.5 6,1 0,4.5 -4.5,2.5", originX: 286, originY: 269, detachX: 242, detachY: 264, settledX: 192, settledY: 259, rotate: 28, delay: 0.14 },
  { id: "m2", source: "road", shape: "-3.5,-3 4,-2 4.5,3 -2.5,3.5", originX: 318, originY: 268.5, detachX: 262, detachY: 263, settledX: 228, settledY: 262, rotate: -22, delay: 0.32 },
  { id: "m3", source: "road", shape: "-5,-2.5 1,-4.5 5,0 1,4 -4,3", originX: 348, originY: 269, detachX: 274, detachY: 266, settledX: 252, settledY: 264, rotate: 42, delay: 0.48 },
  { id: "m4", source: "road", shape: "-3,-3.5 3.5,-1.5 3,3 -3.5,2", originX: 302, originY: 270, detachX: 234, detachY: 259, settledX: 170, settledY: 248, rotate: -30, delay: 0.64 },
  { id: "m5", source: "road", shape: "-4,-2.5 3,-4 4.5,1.5 -1.5,3.5", originX: 330, originY: 269.5, detachX: 254, detachY: 267, settledX: 208, settledY: 264, rotate: 15, delay: 0.8 },
];

export function Stage02ContactDetachment({
  isActive,
  phase,
  onPhaseChange,
}: Stage02ContactDetachmentProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [replayCount, setReplayCount] = useState(0);

  const immediate = Boolean(prefersReducedMotion);
  const activeMeta = PHASE_INFO[phase];

  useEffect(() => {
    if (!isActive || !isPlaying || immediate || phase >= 4) return;

    const timer = window.setTimeout(() => {
      onPhaseChange((phase + 1) as Stage02Phase);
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
    if (phase === 4 && !isPlaying) {
      onPhaseChange(1);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <div key={replayCount} className="relative h-full w-full bg-slate-50">
      <div className="pointer-events-none absolute top-2.5 inset-x-2.5 z-20 flex flex-wrap items-center justify-between gap-2">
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
                aria-label={`Jump to abrasion phase ${p}`}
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

        <div className="pointer-events-auto flex items-center gap-1.5">
          {!immediate && (
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-sm transition-colors hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-sm transition-colors hover:border-amber-600 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Replay Stage 02</span>
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        role="img"
        aria-label={`Stage 02 phase ${phase}: ${activeMeta.label}`}
      >
        <defs>
          <clipPath id="s2LoadedTireClip">
            <path d={LOADED_TIRE_PATH} />
          </clipPath>

          <linearGradient id="s2AsphaltBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="40%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="s2TireBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <radialGradient id="s2AbrasionGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#f97316" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="640" height="268" fill="#f8fafc" />

        {/* Rigid Rough Asphalt Surface */}
        <rect x="0" y="268" width="640" height="132" fill="url(#s2AsphaltBg)" />
        <path
          d="M 0 268 L 18 269.3 L 36 267.4 L 56 268.9 L 76 267.2 L 96 269.4 L 116 267.5 L 138 268.8 L 160 267.2 L 182 269.0 L 204 267.5 L 226 268.9 L 248 267.4 L 270 268.6 L 286 267.2 L 303 269.2 L 320 267.0 L 337 269.0 L 354 267.3 L 374 268.9 L 396 267.3 L 418 269.1 L 440 267.6 L 462 268.8 L 486 267.2 L 508 269.2 L 530 267.5 L 552 268.9 L 574 267.4 L 596 269.0 L 618 267.6 L 640 268.4 L 640 274 L 0 274 Z"
          fill="#64748b"
        />
        <path
          d="M 0 268 L 18 269.3 L 36 267.4 L 56 268.9 L 76 267.2 L 96 269.4 L 116 267.5 L 138 268.8 L 160 267.2 L 182 269.0 L 204 267.5 L 226 268.9 L 248 267.4 L 270 268.6 L 286 267.2 L 303 269.2 L 320 267.0 L 337 269.0 L 354 267.3 L 374 268.9 L 396 267.3 L 418 269.1 L 440 267.6 L 462 268.8 L 486 267.2 L 508 269.2 L 530 267.5 L 552 268.9 L 574 267.4 L 596 269.0 L 618 267.6 L 640 268.4"
          fill="none"
          stroke="#1e293b"
          strokeWidth="1.6"
        />

        {ROAD_AGGREGATES.map((agg) => (
          <polygon
            key={agg.id}
            points={agg.points}
            fill={agg.tone}
            fillOpacity="0.45"
            stroke="#e2e8f0"
            strokeOpacity="0.35"
            strokeWidth="0.75"
          />
        ))}

        {/* Rotating Tire */}
        <g transform="translate(320, 164)">
          <path d={LOADED_TIRE_PATH} fill="url(#s2TireBg)" stroke="#ea580c" strokeWidth="3" />

          <g clipPath="url(#s2LoadedTireClip)">
            <motion.g
              animate={
                immediate || !isActive || !isPlaying
                  ? undefined
                  : { rotate: 360 }
              }
              transition={
                immediate
                  ? undefined
                  : { duration: 7.5, repeat: Infinity, ease: "linear" }
              }
            >
              {TREAD_ANGLES.map((angle) => (
                <rect
                  key={angle}
                  x="-4.5"
                  y="-116"
                  width="9"
                  height="9"
                  rx="1.6"
                  fill="#f97316"
                  fillOpacity="0.92"
                  transform={`rotate(${angle})`}
                />
              ))}
            </motion.g>
          </g>

          <path
            d={LOADED_PLY_PATH}
            fill="none"
            stroke="rgba(251, 146, 60, 0.38)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />

          <motion.g
            animate={
              immediate || !isActive || !isPlaying
                ? undefined
                : { rotate: 360 }
            }
            transition={
              immediate
                ? undefined
                : { duration: 7.5, repeat: Infinity, ease: "linear" }
            }
          >
            <circle cx="0" cy="0" r="60" fill="#e2e8f0" stroke="#475569" strokeWidth="2.4" />
            <circle cx="0" cy="0" r="52" fill="none" stroke="#94a3b8" strokeWidth="1" />
            {SPOKE_ANGLES.map((angle) => (
              <path
                key={angle}
                d="M -4.5 -15 L -7.5 -50 L 7.5 -50 L 4.5 -15 Z"
                fill="#475569"
                stroke="#334155"
                strokeWidth="1"
                transform={`rotate(${angle})`}
              />
            ))}
          </motion.g>

          <circle cx="0" cy="0" r="15" fill="#0f172a" stroke="#ea580c" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="4.5" fill="#f97316" />
        </g>

        {/* Active Contact Patch Glow */}
        <ellipse
          cx="316"
          cy="268"
          rx={phase >= 2 ? 56 : 46}
          ry={phase >= 2 ? 12 : 9}
          fill="url(#s2AbrasionGlow)"
        />
        <line
          x1="274"
          y1="268"
          x2="366"
          y2="268"
          stroke="#ea580c"
          strokeWidth={phase >= 2 ? 4 : 3}
          strokeLinecap="round"
        />

        {/* Teal Mechanical Indicators */}
        <g>
          <path
            d="M 226 54 A 132 132 0 0 1 286 32"
            fill="none"
            stroke="#0d9488"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <polygon points="282,27 292,31 283,37" fill="#0d9488" />
          <text x="172" y="34" fill="#0f766e" fontSize="11" fontWeight="bold" fontFamily="monospace">
            ROLLING MOTION
          </text>

          <line x1="274" y1="279" x2="360" y2="279" stroke="#2dd4bf" strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="356,273 367,279 356,285" fill="#2dd4bf" />
          <text x="380" y="283" fill="#5eead4" fontSize="11" fontWeight="bold" fontFamily="monospace">
            CYCLIC SHEAR STRESS
          </text>
        </g>

        {/* PHASE 01 */}
        {phase === 1 && (
          <g>
            {[286, 303, 320, 337, 352].map((xPos, idx) =>
              immediate ? (
                <line key={xPos} x1={xPos} y1="260" x2={xPos} y2="267" stroke="#0d9488" strokeWidth="1.8" />
              ) : (
                <motion.line
                  key={xPos}
                  x1={xPos}
                  y1="259"
                  x2={xPos}
                  y2="267"
                  stroke="#0d9488"
                  strokeWidth="2"
                  animate={
                    isPlaying
                      ? { opacity: [0.25, 0.95, 0.25], y1: [262, 257, 262] }
                      : { opacity: 0.75 }
                  }
                  transition={{
                    duration: 1.1,
                    delay: idx * 0.14,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )
            )}
          </g>
        )}

        {/* PHASE 02+ */}
        {phase >= 2 && (
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={immediate ? { duration: 0 } : { duration: 0.4 }}
          >
            <path
              d="M 278 267.5 L 284 264.8 L 291 267.6 L 299 264.5 L 306 267.4 L 315 264.6 L 323 267.5 L 331 264.9 L 339 267.6 L 348 265.2 L 355 267.5"
              fill="none"
              stroke="#ea580c"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {[286, 320, 352].map((peakX) => (
              <circle
                key={peakX}
                cx={peakX}
                cy="267"
                r="6"
                fill="rgba(234, 88, 12, 0.22)"
                stroke="#ea580c"
                strokeWidth="1.1"
                strokeDasharray="2 2"
              />
            ))}

            {phase === 2 && (
              <g>
                <line x1="362" y1="264" x2="416" y2="232" stroke="#c2410c" strokeWidth="1.4" />
                <rect x="418" y="216" width="184" height="26" rx="6" fill="#ffffff" stroke="#ea580c" />
                <text x="510" y="233" textAnchor="middle" fill="#c2410c" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                  LOCALIZED SURFACE WEAR
                </text>
              </g>
            )}
          </motion.g>
        )}

        {/* PHASE 03 & 04: Separate Irregular Fragments */}
        {phase >= 3 &&
          WEAR_FRAGMENTS.map((frag) => {
            const isTire = frag.source === "tire";
            const fill = isTire ? "#ea580c" : "#cbd5e1";
            const stroke = isTire ? "#9a3412" : "#334155";

            const targetX = phase === 3 ? frag.detachX : frag.settledX;
            const targetY = phase === 3 ? frag.detachY : frag.settledY;

            if (immediate) {
              return (
                <g key={frag.id} transform={`translate(${targetX}, ${targetY}) rotate(${frag.rotate})`}>
                  <polygon points={frag.shape} fill={fill} stroke={stroke} strokeWidth="1" />
                </g>
              );
            }

            return (
              <motion.g
                key={frag.id}
                initial={
                  phase === 3
                    ? { x: frag.originX, y: frag.originY, rotate: 0, opacity: 0, scale: 0.7 }
                    : { x: frag.detachX, y: frag.detachY, rotate: frag.rotate * 0.7, opacity: 0.95, scale: 1 }
                }
                animate={
                  phase === 4 && isPlaying
                    ? {
                        x: [targetX, targetX - 3, targetX],
                        y: [targetY, isTire ? targetY - 2.5 : targetY + 1.5, targetY],
                        rotate: frag.rotate,
                        opacity: 0.98,
                        scale: 1,
                      }
                    : { x: targetX, y: targetY, rotate: frag.rotate, opacity: 0.98, scale: 1 }
                }
                transition={
                  phase === 4 && isPlaying
                    ? {
                        x: { duration: 3.4, delay: frag.delay * 0.4, repeat: Infinity, ease: "easeInOut" },
                        y: { duration: 3.0, delay: frag.delay * 0.4, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: 0.6 },
                        opacity: { duration: 0.4 },
                        scale: { duration: 0.4 },
                      }
                    : { delay: frag.delay, duration: 1.05, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <polygon points={frag.shape} fill={fill} stroke={stroke} strokeWidth="1" />
              </motion.g>
            );
          })}

        {phase === 3 && (
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={immediate ? { duration: 0 } : { delay: 0.45, duration: 0.4 }}
          >
            <line x1="196" y1="192" x2="236" y2="234" stroke="#c2410c" strokeWidth="1.4" />
            <rect x="14" y="170" width="186" height="26" rx="6" fill="#ffffff" stroke="#ea580c" />
            <text x="107" y="187" textAnchor="middle" fill="#c2410c" fontSize="11" fontWeight="bold" fontFamily="monospace">
              TIRE-DERIVED FRAGMENTS
            </text>

            <line x1="196" y1="298" x2="236" y2="268" stroke="#cbd5e1" strokeWidth="1.4" />
            <rect x="14" y="294" width="186" height="26" rx="6" fill="#0f172a" stroke="#cbd5e1" />
            <text x="107" y="311" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">
              ROAD-DERIVED FRAGMENTS
            </text>
          </motion.g>
        )}

        {phase === 4 && (
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={immediate ? { duration: 0 } : { delay: 0.35, duration: 0.4 }}
          >
            <rect x="16" y="142" width="210" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1" />
            <circle cx="32" cy="158" r="4.5" fill="#ea580c" />
            <text x="44" y="162" fill="#c2410c" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
              TIRE-DERIVED (ELASTOMER)
            </text>
            <circle cx="32" cy="176" r="4.5" fill="#64748b" />
            <text x="44" y="180" fill="#334155" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
              ROAD-DERIVED (MINERAL)
            </text>
          </motion.g>
        )}

        {/* Bottom Explanatory Phase Label & Larger Caption */}
        <rect x="16" y="334" width="608" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1" />
        <text x="30" y="355" fill="#c2410c" fontSize="11" fontWeight="bold" fontFamily="monospace">
          PHASE 0{phase} · {activeMeta.label}
        </text>
        <text x="30" y="375" fill="#0f172a" fontSize="12.5" fontWeight="600" fontFamily="sans-serif">
          {activeMeta.caption}
        </text>
      </svg>
    </div>
  );
}