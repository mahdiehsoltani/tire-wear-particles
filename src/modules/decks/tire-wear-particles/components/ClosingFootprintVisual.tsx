"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ClosingFootprintVisualProps {
  hasStarted: boolean;
}

const ROAD_PARTICLES = [
  { id: "cp1", x: 342, y: 392, r: 2.3, color: "#ea580c" },
  { id: "cp2", x: 388, y: 374, r: 2.0, color: "#cbd5e1" },
  { id: "cp3", x: 422, y: 388, r: 2.4, color: "#ea580c" },
  { id: "cp4", x: 446, y: 364, r: 1.9, color: "#e2e8f0" },
  { id: "cp5", x: 518, y: 378, r: 2.1, color: "#cbd5e1" },
  { id: "cp6", x: 548, y: 396, r: 2.5, color: "#ea580c" },
  { id: "cp7", x: 592, y: 382, r: 2.0, color: "#e2e8f0" },
  { id: "cp8", x: 626, y: 404, r: 2.3, color: "#ea580c" },
  { id: "cp9", x: 312, y: 416, r: 2.4, color: "#cbd5e1" },
  { id: "cp10", x: 404, y: 424, r: 2.2, color: "#ea580c" },
  { id: "cp11", x: 564, y: 428, r: 2.3, color: "#cbd5e1" },
];

export function ClosingFootprintVisual({
  hasStarted,
}: ClosingFootprintVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const immediate = Boolean(prefersReducedMotion);

  return (
    <svg
      viewBox="0 0 960 540"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="s6SkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>

        <linearGradient id="s6AsphaltGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="45%" stopColor="#475569" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        <linearGradient id="s6SweepLight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
          <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="s6FocalHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ea580c" stopOpacity="0.16" />
          <stop offset="60%" stopColor="#94a3b8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="s6TrwpBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#ea580c" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#9a3412" stopOpacity="0.65" />
        </linearGradient>

        <clipPath id="s6RoadClip">
          <polygon points="365,248 595,248 960,540 0,540" />
        </clipPath>
      </defs>

      <rect x="0" y="0" width="960" height="540" fill="url(#s6SkyGrad)" />

      <g transform="translate(480, 355)">
        <motion.g
          initial={immediate ? { scale: 2.7, y: -90 } : { scale: 1, y: 0 }}
          animate={
            immediate
              ? { scale: 2.7, y: -90 }
              : hasStarted
                ? { scale: 2.7, y: -90 }
                : { scale: 1, y: 0 }
          }
          transition={
            immediate
              ? { duration: 0 }
              : { delay: 2.3, duration: 2.1, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <g transform="translate(-480, -355)">
            <motion.g
              initial={immediate ? { opacity: 0.14 } : { opacity: 0 }}
              animate={
                immediate
                  ? { opacity: 0.14 }
                  : hasStarted
                    ? { opacity: [0, 1, 1, 0.14] }
                    : { opacity: 0 }
              }
              transition={
                immediate
                  ? { duration: 0 }
                  : { duration: 4.3, times: [0, 0.22, 0.62, 1], ease: "easeInOut" }
              }
            >
              <polygon points="365,248 595,248 960,540 0,540" fill="url(#s6AsphaltGrad)" />
              <line x1="365" y1="248" x2="0" y2="540" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="595" y1="248" x2="960" y2="540" stroke="#94a3b8" strokeWidth="1.5" />

              <line x1="480" y1="254" x2="480" y2="266" stroke="#e2e8f0" strokeWidth="1.5" />
              <line x1="480" y1="278" x2="480" y2="298" stroke="#e2e8f0" strokeWidth="2.2" />
              <line x1="480" y1="316" x2="480" y2="348" stroke="#e2e8f0" strokeWidth="3" />
              <line x1="480" y1="378" x2="480" y2="426" stroke="#e2e8f0" strokeWidth="4" />
              <line x1="480" y1="462" x2="480" y2="528" stroke="#e2e8f0" strokeWidth="5.5" />

              {!immediate && hasStarted && (
                <g clipPath="url(#s6RoadClip)">
                  <motion.rect
                    y="248"
                    width="240"
                    height="292"
                    fill="url(#s6SweepLight)"
                    initial={{ x: -240, opacity: 0 }}
                    animate={{ x: 960, opacity: [0, 1, 1, 0] }}
                    transition={{ delay: 0.75, duration: 1.65, ease: "easeInOut" }}
                  />
                </g>
              )}

              <motion.g
                initial={immediate ? { opacity: 0.22 } : { opacity: 0 }}
                animate={
                  immediate
                    ? { opacity: 0.22 }
                    : hasStarted
                      ? { opacity: [0, 0.95, 0.22] }
                      : { opacity: 0 }
                }
                transition={
                  immediate
                    ? { duration: 0 }
                    : { delay: 1.35, duration: 2.6, times: [0, 0.45, 1], ease: "easeOut" }
                }
              >
                {ROAD_PARTICLES.map((p) => (
                  <circle key={p.id} cx={p.x} cy={p.y} r={p.r} fill={p.color} />
                ))}
              </motion.g>
            </motion.g>

            {/* Focal Microscopic Composite TRWP Particle */}
            <motion.g
              transform="translate(480, 355)"
              initial={immediate ? { opacity: 0.42, scale: 1 } : { opacity: 0, scale: 0.45 }}
              animate={
                immediate
                  ? { opacity: 0.42, scale: 1 }
                  : hasStarted
                    ? { opacity: [0, 0.75, 0.42], scale: [0.45, 1, 1] }
                    : { opacity: 0, scale: 0.45 }
              }
              transition={
                immediate
                  ? { duration: 0 }
                  : { delay: 1.6, duration: 2.8, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }
              }
            >
              <circle cx="0" cy="0" r="88" fill="url(#s6FocalHalo)" />
              <path
                d="M -46 -4 C -50 -16, -38 -28, -22 -25 C -10 -23, -2 -32, 12 -28 C 28 -24, 42 -18, 46 -6 C 50 8, 40 22, 24 25 C 10 28, -2 33, -16 27 C -30 22, -42 14, -46 -4 Z"
                fill="url(#s6TrwpBody)"
                stroke="#c2410c"
                strokeWidth="0.9"
              />
              <polygon points="-32,-14 -20,-20 -16,-10 -25,-4" fill="#64748b" stroke="#334155" strokeWidth="0.45" />
              <polygon points="10,-22 26,-23 30,-12 16,-8 8,-14" fill="#94a3b8" stroke="#475569" strokeWidth="0.45" />
              <polygon points="-14,10 0,6 6,16 -6,21 -18,16" fill="#475569" stroke="#1e293b" strokeWidth="0.45" />
              <polygon points="24,2 38,-2 41,10 29,15 21,9" fill="#64748b" stroke="#334155" strokeWidth="0.45" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </svg>
  );
}