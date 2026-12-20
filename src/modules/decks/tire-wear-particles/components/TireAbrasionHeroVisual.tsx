"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ParticulateFrame } from "@/shared/ui/ParticulateFrame";

interface TireAbrasionHeroVisualProps {
  isActive: boolean;
}

interface ContinuousParticle {
  id: string;
  startX: number;
  startY: number;
  driftX: number;
  driftY: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

const CONTINUOUS_PARTICLES: ContinuousParticle[] = [
  { id: "rear-1", startX: 128, startY: 198, driftX: -115, driftY: -44, size: 3.8, color: "#ea580c", duration: 1.55, delay: 0.0 },
  { id: "rear-2", startX: 126, startY: 199, driftX: -96, driftY: -24, size: 3.1, color: "#d97706", duration: 1.35, delay: 0.25 },
  { id: "rear-3", startX: 130, startY: 198, driftX: -122, driftY: -12, size: 3.0, color: "#475569", duration: 1.45, delay: 0.5 },
  { id: "rear-4", startX: 125, startY: 200, driftX: -104, driftY: -54, size: 3.3, color: "#e11d48", duration: 1.75, delay: 0.75 },
  { id: "rear-5", startX: 132, startY: 199, driftX: -84, driftY: 7, size: 2.9, color: "#0d9488", duration: 1.45, delay: 1.0 },
  { id: "rear-6", startX: 129, startY: 199, driftX: -106, driftY: -32, size: 2.7, color: "#ea580c", duration: 1.35, delay: 1.25 },
  { id: "front-1", startX: 306, startY: 199, driftX: -96, driftY: -18, size: 3.1, color: "#ea580c", duration: 1.5, delay: 0.15 },
  { id: "front-2", startX: 304, startY: 200, driftX: -82, driftY: -6, size: 2.7, color: "#475569", duration: 1.35, delay: 0.65 },
  { id: "front-3", startX: 308, startY: 200, driftX: -72, driftY: 8, size: 2.8, color: "#e11d48", duration: 1.65, delay: 1.1 },
];

const ROAD_DASHES = [-152, -76, 0, 76, 152, 228, 304, 380, 456, 532, 608];
const BG_MARKERS = [-90, 60, 210, 360, 510, 660];

export function TireAbrasionHeroVisual({
  isActive,
}: TireAbrasionHeroVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const [replayCount, setReplayCount] = useState(0);

  const staticMode = Boolean(prefersReducedMotion || !isActive);

  return (
    <ParticulateFrame
      label="Tire Abrasion & Microplastic Plume"
      tone="amber"
      className="p-4 sm:p-5"
    >
      <button
        type="button"
        onClick={(event) => {
          event.currentTarget.blur();
          setReplayCount((prev) => prev + 1);
        }}
        title="Restart Drive Sequence"
        aria-label="Restart vehicle drive animation"
        className="absolute top-3.5 right-4 z-20 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-slate-600 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <RotateCcw className="h-3 w-3" />
        <span>Replay</span>
      </button>

      <svg
        key={replayCount}
        viewBox="0 0 460 246"
        className="h-48 w-full rounded-xl bg-gradient-to-b from-slate-50 to-slate-100 sm:h-60 lg:h-64"
        role="img"
        aria-label="Camera tracking a car driving across the road while emitting a microplastic tire wear plume"
      >
        <defs>
          <linearGradient id="twpCarBodySeq" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="twpHeadlightSeq" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="twpPlumeConeGrad" x1="100%" y1="60%" x2="0%" y2="20%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#e11d48" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0d9488" stopOpacity="0.02" />
          </linearGradient>

          <radialGradient id="twpAbrasionGlowSeq" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>

          <clipPath id="twpSceneClip">
            <rect x="0" y="0" width="460" height="246" rx="8" />
          </clipPath>

          <clipPath id="twpRoadClipSeq">
            <rect x="14" y="204" width="432" height="28" rx="6" />
          </clipPath>
        </defs>

        <g clipPath="url(#twpSceneClip)">
          {/* Camera-Panning World Layer */}
          <motion.g
            animate={staticMode ? { x: 0 } : { x: [22, -42] }}
            transition={
              staticMode
                ? { duration: 0 }
                : { duration: 5.4, repeat: Infinity, ease: "linear" }
            }
          >
            <g opacity="0.5">
              <line x1="-120" y1="196" x2="720" y2="196" stroke="#cbd5e1" strokeWidth="1" />
              {BG_MARKERS.map((mx) => (
                <g key={mx}>
                  <line x1={mx} y1="176" x2={mx} y2="196" stroke="#94a3b8" strokeWidth="1.4" />
                  <circle cx={mx} cy="174" r="2.2" fill="#d97706" />
                </g>
              ))}
            </g>

            {/* Clean Slate Asphalt Road Base */}
            <rect
              x="-80"
              y="200"
              width="620"
              height="36"
              rx="10"
              fill="#334155"
              stroke="#1e293b"
            />
            <line x1="-80" y1="200" x2="540" y2="200" stroke="#64748b" strokeWidth="1.8" />

            <g clipPath="url(#twpRoadClipSeq)">
              {ROAD_DASHES.map((xPos) => (
                <rect
                  key={xPos}
                  x={xPos}
                  y="216"
                  width="36"
                  height="3.5"
                  rx="1.75"
                  fill="#e2e8f0"
                />
              ))}
            </g>
          </motion.g>

          {/* Moving Vehicle Driving Continuously Across the Road */}
          <motion.g
            initial={staticMode ? { x: 0 } : { x: -370 }}
            animate={staticMode ? { x: 0 } : { x: [-370, 410] }}
            transition={
              staticMode
                ? { duration: 0 }
                : { duration: 5.4, repeat: Infinity, ease: "linear" }
            }
          >
            <motion.g
              animate={staticMode ? { y: 0 } : { y: [0, -1.4, 0.4, -1.0, 0] }}
              transition={
                staticMode
                  ? { duration: 0 }
                  : { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <path
                d="M 134 198 L 6 142 C 0 164, 2 186, 12 200 L 134 200 Z"
                fill="url(#twpPlumeConeGrad)"
              />

              <ellipse cx="132" cy="200" rx="22" ry="6" fill="url(#twpAbrasionGlowSeq)" />
              <ellipse cx="310" cy="200" rx="22" ry="6" fill="url(#twpAbrasionGlowSeq)" />

              <polygon points="366,148 478,124 478,196 366,162" fill="url(#twpHeadlightSeq)" />

              <path
                d="M 78 164 L 84 142 L 136 112 C 160 100, 224 98, 258 112 L 308 136 L 360 144 C 370 146, 374 156, 372 166 L 352 172 L 336 172 A 28 28 0 0 0 284 172 L 158 172 A 28 28 0 0 0 106 172 L 84 172 Z"
                fill="url(#twpCarBodySeq)"
                stroke="#0f172a"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M 142 134 L 164 114 C 186 106, 222 106, 246 115 L 288 134 Z"
                fill="#bae6fd"
                fillOpacity="0.65"
                stroke="#0284c7"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <line x1="214" y1="109" x2="210" y2="134" stroke="#334155" strokeWidth="1.2" />
              <rect x="81" y="145" width="7" height="5" rx="2" fill="#e11d48" />
              <rect x="360" y="148" width="9" height="4.5" rx="2" fill="#f59e0b" />

              <g transform="translate(132, 174)">
                <circle cx="0" cy="0" r="25" fill="#0f172a" stroke="#ea580c" strokeWidth="2.4" />
                <circle cx="0" cy="0" r="16" fill="#e2e8f0" stroke="#475569" strokeWidth="1.2" />
                <motion.g
                  animate={staticMode ? undefined : { rotate: 360 }}
                  transition={
                    staticMode
                      ? undefined
                      : { duration: 0.55, repeat: Infinity, ease: "linear" }
                  }
                >
                  <line x1="-14" y1="0" x2="14" y2="0" stroke="#334155" strokeWidth="1.8" />
                  <line x1="0" y1="-14" x2="0" y2="14" stroke="#334155" strokeWidth="1.8" />
                  <line x1="-10" y1="-10" x2="10" y2="10" stroke="#475569" strokeWidth="1.2" />
                  <line x1="-10" y1="10" x2="10" y2="-10" stroke="#475569" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="4" fill="#ea580c" />
                </motion.g>
              </g>

              <g transform="translate(310, 174)">
                <circle cx="0" cy="0" r="25" fill="#0f172a" stroke="#ea580c" strokeWidth="2.4" />
                <circle cx="0" cy="0" r="16" fill="#e2e8f0" stroke="#475569" strokeWidth="1.2" />
                <motion.g
                  animate={staticMode ? undefined : { rotate: 360 }}
                  transition={
                    staticMode
                      ? undefined
                      : { duration: 0.55, repeat: Infinity, ease: "linear" }
                  }
                >
                  <line x1="-14" y1="0" x2="14" y2="0" stroke="#334155" strokeWidth="1.8" />
                  <line x1="0" y1="-14" x2="0" y2="14" stroke="#334155" strokeWidth="1.8" />
                  <line x1="-10" y1="-10" x2="10" y2="10" stroke="#475569" strokeWidth="1.2" />
                  <line x1="-10" y1="10" x2="10" y2="-10" stroke="#475569" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="4" fill="#ea580c" />
                </motion.g>
              </g>

              {CONTINUOUS_PARTICLES.map((particle) =>
                staticMode ? (
                  <circle
                    key={particle.id}
                    cx={particle.startX + particle.driftX * 0.55}
                    cy={particle.startY + particle.driftY * 0.55}
                    r={particle.size}
                    fill={particle.color}
                  />
                ) : (
                  <motion.circle
                    key={particle.id}
                    cx={particle.startX}
                    cy={particle.startY}
                    r={particle.size}
                    fill={particle.color}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.55 }}
                    animate={{
                      opacity: [0, 0.95, 0.85, 0],
                      x: [0, particle.driftX * 0.45, particle.driftX],
                      y: [0, particle.driftY * 0.65, particle.driftY],
                      scale: [0.55, 1.15, 0.5],
                    }}
                    transition={{
                      delay: particle.delay,
                      duration: particle.duration,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )
              )}
            </motion.g>
          </motion.g>

          <text x="16" y="34" fill="#c2410c" fontSize="11" fontWeight="bold" fontFamily="monospace">
            MICROPLASTIC PLUME
          </text>
          <text x="165" y="232" fill="#f8fafc" fontSize="10" fontWeight="bold" fontFamily="monospace">
            TIRE WEAR ABRASION &amp; DISPERSION
          </text>
        </g>
      </svg>
    </ParticulateFrame>
  );
}