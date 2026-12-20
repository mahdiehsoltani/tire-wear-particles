"use client";

import { useState } from "react";
import { ArrowLeft, RotateCcw, ZoomIn } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface Stage01TireInteractionProps {
  isActive: boolean;
}

interface AggregateSpec {
  id: string;
  points: string;
  tone: string;
}

const UNLOADED_TIRE_PATH =
  "M 0 -114 C 63 -114, 114 -63, 114 0 C 114 34, 100 62, 80 81 C 69 92, 58 99, 46 104.3 C 18 114, -18 114, -46 104.3 C -58 99, -69 92, -80 81 C -100 62, -114 34, -114 0 C -114 -63, -63 -114, 0 -114 Z";

const LOADED_TIRE_PATH =
  "M 0 -114 C 63 -114, 116 -62, 116 2 C 116 32, 108 56, 92 74 C 80 89, 64 103, 46 104 C 18 104, -18 104, -46 104 C -64 103, -80 89, -92 74 C -108 56, -116 32, -116 2 C -116 -62, -63 -114, 0 -114 Z";

const UNLOADED_PLY_PATH =
  "M 0 -88 C 48 -88, 88 -48, 88 0 C 88 26, 77 48, 62 62 C 53 71, 45 77, 36 80.5 C 14 88, -14 88, -36 80.5 C -45 77, -53 71, -62 62 C -77 48, -88 26, -88 0 C -88 -48, -48 -88, 0 -88 Z";

const LOADED_PLY_PATH =
  "M 0 -88 C 48 -88, 90 -47, 90 2 C 90 25, 83 44, 71 58 C 62 70, 50 79, 36 80 C 14 80, -14 80, -36 80 C -50 79, -62 70, -71 58 C -83 44, -90 25, -90 2 C -90 -47, -48 -88, 0 -88 Z";

const ASPHALT_AGGREGATES: AggregateSpec[] = [
  { id: "a1", points: "24,284 36,280 41,290 28,293", tone: "#94a3b8" },
  { id: "a2", points: "74,292 88,286 95,296 79,300", tone: "#cbd5e1" },
  { id: "a3", points: "126,279 139,276 144,286 129,288", tone: "#94a3b8" },
  { id: "a4", points: "176,294 192,289 197,300 180,303", tone: "#cbd5e1" },
  { id: "a5", points: "226,281 240,277 245,288 230,290", tone: "#94a3b8" },
  { id: "a6", points: "406,295 420,288 427,300 411,303", tone: "#94a3b8" },
  { id: "a7", points: "456,280 471,276 477,288 460,290", tone: "#cbd5e1" },
  { id: "a8", points: "510,292 526,287 532,299 514,302", tone: "#94a3b8" },
  { id: "a9", points: "564,281 580,277 586,289 568,291", tone: "#cbd5e1" },
  { id: "a10", points: "604,294 618,289 625,301 609,304", tone: "#94a3b8" },
];

const MICRO_AGGREGATES: AggregateSpec[] = [
  { id: "m1", points: "276,271 286,266.2 296,271 294,281 278,280", tone: "#94a3b8" },
  { id: "m2", points: "309,270 320,265.8 331,270.5 328,282 311,281", tone: "#cbd5e1" },
  { id: "m3", points: "343,271.5 352,266.8 362,272 359,282 345,281", tone: "#94a3b8" },
  { id: "m4", points: "248,274 263,270.5 271,278 265,289 249,286", tone: "#64748b" },
  { id: "m5", points: "368,274 380,270 391,278 386,288 370,287", tone: "#64748b" },
  { id: "m6", points: "282,284 297,282 302,292 286,294", tone: "#64748b" },
  { id: "m7", points: "312,285 327,283 332,294 316,295", tone: "#94a3b8" },
  { id: "m8", points: "344,285 360,283 366,293 348,295", tone: "#64748b" },
];

const TREAD_ANGLES = Array.from({ length: 24 }, (_, idx) => idx * 15);
const SPOKE_ANGLES = [0, 60, 120, 180, 240, 300];

const CONTACT_STRESS_BARS = [
  { x: 282, h: 3.5 },
  { x: 294, h: 5.5 },
  { x: 307, h: 7.0 },
  { x: 320, h: 8.2 },
  { x: 333, h: 7.0 },
  { x: 346, h: 5.5 },
  { x: 358, h: 3.5 },
];

export function Stage01TireInteraction({
  isActive,
}: Stage01TireInteractionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [replayCount, setReplayCount] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isHoveringPatch, setIsHoveringPatch] = useState(false);

  const immediate = Boolean(prefersReducedMotion);

  const handleOpenZoom = (event: React.MouseEvent | React.KeyboardEvent) => {
    event.stopPropagation();
    setIsHoveringPatch(false);
    setIsZoomed(true);
    if ("currentTarget" in event && event.currentTarget instanceof HTMLElement) {
      event.currentTarget.blur();
    }
  };

  const handleCloseZoom = (event: React.MouseEvent | React.KeyboardEvent) => {
    event.stopPropagation();
    setIsZoomed(false);
    if ("currentTarget" in event && event.currentTarget instanceof HTMLElement) {
      event.currentTarget.blur();
    }
  };

  return (
    <div
      key={replayCount}
      onClick={(event) => {
        if (isZoomed) {
          event.stopPropagation();
        }
      }}
      className="relative h-full w-full bg-slate-50"
    >
      {!isZoomed && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setReplayCount((prev) => prev + 1);
            event.currentTarget.blur();
          }}
          title="Replay Stage 01 Animation"
          aria-label="Replay Stage 01 tire-road interaction animation"
          className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-sm transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay Stage 01</span>
        </button>
      )}

      <AnimatePresence>
        {isZoomed && (
          <motion.button
            type="button"
            initial={immediate ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={immediate ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={immediate ? { duration: 0 } : { duration: 0.25 }}
            onClick={handleCloseZoom}
            className="absolute top-2.5 left-2.5 z-30 inline-flex items-center gap-1.5 rounded-lg border border-amber-500 bg-white/95 px-3 py-1.5 font-mono text-xs font-bold text-amber-800 shadow-md transition-colors hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO OVERVIEW</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isZoomed && isHoveringPatch && (
          <motion.div
            initial={immediate ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={immediate ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={immediate ? { duration: 0 } : { duration: 0.18 }}
            className="pointer-events-none absolute left-1/2 bottom-[36%] z-30 -translate-x-1/2 rounded-lg border border-amber-500 bg-white px-3 py-1 font-mono text-xs font-bold text-amber-800 shadow-md"
          >
            <span className="inline-flex items-center gap-1.5">
              <ZoomIn className="h-3.5 w-3.5" />
              Explore Contact Patch
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        role="img"
        aria-label={
          isZoomed
            ? "Magnified scientific cross-section of tire tread elastomer contacting irregular asphalt mineral aggregates and binder"
            : "Cross-sectional pneumatic tire approaching, contacting, and deforming realistically on rough asphalt under normal load, road reaction, and tangential friction"
        }
      >
        <defs>
          <clipPath id="s1DeformedTireClip">
            <motion.path
              initial={{ d: immediate ? LOADED_TIRE_PATH : UNLOADED_TIRE_PATH }}
              animate={{ d: LOADED_TIRE_PATH }}
              transition={
                immediate
                  ? { duration: 0 }
                  : { delay: 0.95, duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </clipPath>

          <linearGradient id="s1AsphaltGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="40%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="s1TireCarcassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <radialGradient id="s1ContactGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#f97316" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="s1MicroContactGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.7" />
            <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Clean White-to-Mist Scientific Background */}
        <rect x="0" y="0" width="640" height="268" fill="#f8fafc" />

        {/* CAMERA RIG */}
        <g transform="translate(320, 268)">
          <motion.g
            animate={{
              scale: isZoomed ? 3.2 : 1,
              y: isZoomed ? -24 : 0,
            }}
            transition={
              immediate
                ? { duration: 0 }
                : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <g transform="translate(-320, -268)">
              {/* Rigid Asphalt Road Base */}
              <rect x="0" y="268" width="640" height="132" fill="url(#s1AsphaltGrad)" />

              {/* Irregular Textured Asphalt Surface Profile */}
              <path
                d="M 0 268 L 16 269.2 L 32 267.4 L 50 268.8 L 68 267.2 L 88 269.4 L 108 267.6 L 128 268.8 L 148 267.1 L 168 269.0 L 188 267.5 L 210 268.9 L 232 267.4 L 254 268.6 L 274 267.9 L 294 268.4 L 314 267.9 L 334 268.5 L 354 267.8 L 374 268.9 L 396 267.3 L 418 269.1 L 440 267.6 L 462 268.8 L 484 267.2 L 506 269.3 L 528 267.5 L 550 268.9 L 572 267.4 L 594 269.0 L 616 267.6 L 640 268.4 L 640 274 L 0 274 Z"
                fill="#64748b"
              />
              <path
                d="M 0 268 L 16 269.2 L 32 267.4 L 50 268.8 L 68 267.2 L 88 269.4 L 108 267.6 L 128 268.8 L 148 267.1 L 168 269.0 L 188 267.5 L 210 268.9 L 232 267.4 L 254 268.6 L 274 267.9 L 294 268.4 L 314 267.9 L 334 268.5 L 354 267.8 L 374 268.9 L 396 267.3 L 418 269.1 L 440 267.6 L 462 268.8 L 484 267.2 L 506 269.3 L 528 267.5 L 550 268.9 L 572 267.4 L 594 269.0 L 616 267.6 L 640 268.4"
                fill="none"
                stroke="#1e293b"
                strokeWidth="1.6"
              />

              {/* Subtle Grey Mineral Aggregates */}
              {ASPHALT_AGGREGATES.map((agg) => (
                <polygon
                  key={agg.id}
                  points={agg.points}
                  fill={agg.tone}
                  fillOpacity="0.45"
                  stroke="#e2e8f0"
                  strokeOpacity="0.3"
                  strokeWidth="0.7"
                />
              ))}

              {/* Phase A -> B: Tire Approaching & Deforming */}
              <motion.g
                initial={immediate ? { y: 0, opacity: 1 } : { y: -22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  immediate
                    ? { duration: 0 }
                    : {
                        y: { duration: 1.25, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.45, ease: "easeOut" },
                      }
                }
              >
                <g transform="translate(320, 164)">
                  <motion.path
                    fill="url(#s1TireCarcassGrad)"
                    stroke="#ea580c"
                    strokeWidth={isZoomed ? 1.4 : 3.2}
                    initial={{
                      d: immediate ? LOADED_TIRE_PATH : UNLOADED_TIRE_PATH,
                    }}
                    animate={{ d: LOADED_TIRE_PATH }}
                    transition={
                      immediate
                        ? { duration: 0 }
                        : { delay: 0.95, duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                    }
                  />

                  <g clipPath="url(#s1DeformedTireClip)">
                    <motion.g
                      animate={immediate || !isActive ? undefined : { rotate: 360 }}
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
                          fillOpacity={isZoomed ? 0.35 : 0.95}
                          transform={`rotate(${angle})`}
                        />
                      ))}
                    </motion.g>
                  </g>

                  <motion.path
                    fill="none"
                    stroke="rgba(251, 146, 60, 0.4)"
                    strokeWidth="1.2"
                    strokeDasharray="6 6"
                    initial={{
                      d: immediate ? LOADED_PLY_PATH : UNLOADED_PLY_PATH,
                    }}
                    animate={{ d: LOADED_PLY_PATH }}
                    transition={
                      immediate
                        ? { duration: 0 }
                        : { delay: 0.95, duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                    }
                  />

                  <motion.g
                    animate={immediate || !isActive ? undefined : { rotate: 360 }}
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
              </motion.g>

              {/* Overview Contact Patch Highlight */}
              <motion.g
                initial={immediate ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: isZoomed ? 0 : 1 }}
                transition={
                  immediate
                    ? { duration: 0 }
                    : { delay: isZoomed ? 0 : 1.5, duration: 0.4, ease: "easeOut" }
                }
              >
                <ellipse cx="320" cy="268" rx="60" ry="13" fill="url(#s1ContactGlowGrad)" />
                <line
                  x1="274"
                  y1="268"
                  x2="366"
                  y2="268"
                  stroke="#ea580c"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                {CONTACT_STRESS_BARS.map((bar) => (
                  <line
                    key={bar.x}
                    x1={bar.x}
                    y1={268 - bar.h}
                    x2={bar.x}
                    y2={268}
                    stroke="#ea580c"
                    strokeWidth="1.8"
                  />
                ))}
              </motion.g>

              {/* MAGNIFIED INTERFACE MICRO-GEOMETRY */}
              <motion.g
                initial={false}
                animate={{ opacity: isZoomed ? 1 : 0 }}
                transition={
                  immediate
                    ? { duration: 0 }
                    : { delay: isZoomed ? 0.22 : 0, duration: 0.35 }
                }
                style={{ pointerEvents: "none" }}
              >
                <rect x="236" y="266.5" width="168" height="34" rx="3" fill="#334155" />
                <path
                  d="M 236 271 L 252 271 L 266 272.5 L 278 270 L 286 266.4 L 296 270.8 L 303 271.5 L 311 270 L 320 265.9 L 331 270.6 L 337 271.8 L 344 270.5 L 352 266.8 L 362 271.2 L 372 271.8 L 404 270.8 L 404 300 L 236 300 Z"
                  fill="#475569"
                  stroke="#1e293b"
                  strokeWidth="0.6"
                />

                {MICRO_AGGREGATES.map((agg) => (
                  <polygon
                    key={agg.id}
                    points={agg.points}
                    fill={agg.tone}
                    stroke="#f1f5f9"
                    strokeOpacity="0.65"
                    strokeWidth="0.55"
                  />
                ))}

                {/* Lower Tire Tread Elastomer Surface (Orange) */}
                <path
                  d="M 236 244 L 404 244 L 404 265.2 C 392 266.4, 378 267, 364 267 C 358 267, 355 266.7, 352 266.7 C 346 266.7, 342 265.4, 336 265.4 C 330 265.4, 326 265.9, 320 265.9 C 313 265.9, 309 265.2, 303 265.2 C 297 265.2, 292 266.2, 286 266.2 C 280 266.2, 274 266.9, 266 266.8 C 254 266.7, 244 266.0, 236 265.2 Z"
                  fill="rgba(234, 88, 12, 0.28)"
                  stroke="#ea580c"
                  strokeWidth="1.2"
                />

                <g stroke="#ea580c" strokeOpacity="0.4" strokeWidth="0.5">
                  <line x1="258" y1="248" x2="258" y2="263" />
                  <line x1="274" y1="248" x2="274" y2="262" />
                  <line x1="292" y1="248" x2="292" y2="262" />
                  <line x1="308" y1="248" x2="308" y2="261" />
                  <line x1="326" y1="248" x2="326" y2="261" />
                  <line x1="342" y1="248" x2="342" y2="262" />
                  <line x1="360" y1="248" x2="360" y2="263" />
                  <line x1="378" y1="248" x2="378" y2="263" />
                </g>

                {/* Non-Contact Micro-Gaps */}
                <ellipse
                  cx="303"
                  cy="268.5"
                  rx="7.5"
                  ry="2.2"
                  fill="#ffffff"
                  stroke="#0d9488"
                  strokeWidth="0.5"
                  strokeDasharray="1.5 1.2"
                />
                <ellipse
                  cx="336.5"
                  cy="268.8"
                  rx="7.5"
                  ry="2.3"
                  fill="#ffffff"
                  stroke="#0d9488"
                  strokeWidth="0.5"
                  strokeDasharray="1.5 1.2"
                />

                <ellipse cx="286" cy="266.3" rx="7" ry="2.6" fill="url(#s1MicroContactGlow)" />
                <ellipse cx="320" cy="265.9" rx="8.5" ry="3.0" fill="url(#s1MicroContactGlow)" />
                <ellipse cx="352" cy="266.7" rx="6.8" ry="2.5" fill="url(#s1MicroContactGlow)" />

                <g stroke="#c2410c" strokeWidth="1" fill="#c2410c">
                  <line x1="286" y1="256" x2="286" y2="263.2" />
                  <polygon points="284.4,262.2 287.6,262.2 286,264.8" />
                  <line x1="320" y1="254.5" x2="320" y2="262.8" />
                  <polygon points="318.2,261.6 321.8,261.6 320,264.6" />
                  <line x1="352" y1="256" x2="352" y2="263.4" />
                  <polygon points="350.4,262.4 353.6,262.4 352,265" />
                </g>

                <g stroke="#0d9488" strokeWidth="1.0" fill="#0d9488">
                  <line x1="308" y1="262.5" x2="332" y2="262.5" />
                  <polygon points="330.5,261 334.5,262.5 330.5,264" />
                </g>
              </motion.g>
            </g>
          </motion.g>
        </g>

        {/* SCREEN-SPACE OVERVIEW ANNOTATIONS (High-Contrast Dark Ink on White) */}
        <motion.g
          initial={false}
          animate={{ opacity: isZoomed ? 0 : 1 }}
          transition={immediate ? { duration: 0 } : { duration: 0.25 }}
          style={{ pointerEvents: isZoomed ? "none" : "auto" }}
        >
          {/* CONTACT PATCH */}
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={
              immediate ? { duration: 0 } : { delay: 1.5, duration: 0.55, ease: "easeOut" }
            }
          >
            <line x1="370" y1="266" x2="444" y2="236" stroke="#c2410c" strokeWidth="1.5" />
            <circle cx="370" cy="266" r="3" fill="#ea580c" />
            <rect
              x="448"
              y="220"
              width="142"
              height="26"
              rx="6"
              fill="#ffffff"
              stroke="#ea580c"
              strokeWidth="1.4"
            />
            <text
              x="519"
              y="237"
              textAnchor="middle"
              fill="#c2410c"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              CONTACT PATCH
            </text>
          </motion.g>

          {/* VEHICLE NORMAL LOAD */}
          <motion.g
            initial={immediate ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              immediate ? { duration: 0 } : { delay: 1.95, duration: 0.5, ease: "easeOut" }
            }
          >
            <line
              x1="320"
              y1="179"
              x2="320"
              y2="256"
              stroke="#ea580c"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            <line
              x1="320"
              y1="26"
              x2="320"
              y2="141"
              stroke="#ea580c"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <polygon points="313,135 327,135 320,148" fill="#ea580c" />
            <line x1="324" y1="40" x2="418" y2="40" stroke="#ea580c" strokeWidth="1.4" />
            <rect
              x="420"
              y="26"
              width="184"
              height="26"
              rx="6"
              fill="#ffffff"
              stroke="#ea580c"
              strokeWidth="1.2"
            />
            <text
              x="512"
              y="43"
              textAnchor="middle"
              fill="#c2410c"
              fontSize="11.5"
              fontWeight="bold"
              fontFamily="monospace"
            >
              VEHICLE NORMAL LOAD
            </text>
          </motion.g>

          {/* ROAD NORMAL REACTION */}
          <motion.g
            initial={immediate ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              immediate ? { duration: 0 } : { delay: 2.35, duration: 0.5, ease: "easeOut" }
            }
          >
            <line
              x1="320"
              y1="336"
              x2="320"
              y2="282"
              stroke="#f8fafc"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon points="314,286 326,286 320,274" fill="#f8fafc" />
            <line x1="324" y1="322" x2="408" y2="344" stroke="#e2e8f0" strokeWidth="1.3" />
            <rect
              x="410"
              y="330"
              width="192"
              height="26"
              rx="6"
              fill="#0f172a"
              stroke="#cbd5e1"
            />
            <text
              x="506"
              y="347"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="bold"
              fontFamily="monospace"
            >
              ROAD NORMAL REACTION
            </text>
          </motion.g>

          {/* TANGENTIAL FRICTION / SHEAR */}
          <motion.g
            initial={immediate ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={
              immediate ? { duration: 0 } : { delay: 2.75, duration: 0.5, ease: "easeOut" }
            }
          >
            <line
              x1="274"
              y1="277"
              x2="366"
              y2="277"
              stroke="#2dd4bf"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon points="362,271 375,277 362,283" fill="#2dd4bf" />
            <line x1="272" y1="277" x2="240" y2="308" stroke="#2dd4bf" strokeWidth="1.4" />
            <rect
              x="16"
              y="296"
              width="224"
              height="38"
              rx="6"
              fill="#0f172a"
              stroke="#2dd4bf"
            />
            <text
              x="128"
              y="312"
              textAnchor="middle"
              fill="#5eead4"
              fontSize="11"
              fontWeight="bold"
              fontFamily="monospace"
            >
              TANGENTIAL FRICTION / SHEAR
            </text>
            <text
              x="128"
              y="326"
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="9.5"
              fontFamily="monospace"
            >
              DRIVING TRACTION · CW ROLLING
            </text>
          </motion.g>

          {/* TIRE TREAD, ROLLING & ASPHALT Labels */}
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={immediate ? { duration: 0 } : { delay: 0.4, duration: 0.5 }}
          >
            <line x1="214" y1="114" x2="152" y2="84" stroke="#c2410c" strokeWidth="1.4" />
            <circle cx="214" cy="114" r="3" fill="#ea580c" />
            <text x="48" y="80" fill="#c2410c" fontSize="12.5" fontWeight="bold" fontFamily="monospace">
              TIRE TREAD
            </text>

            <path
              d="M 222 54 A 132 132 0 0 1 286 30"
              fill="none"
              stroke="#475569"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <polygon points="282,25 292,29 283,35" fill="#475569" />
            <text x="192" y="34" fill="#334155" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
              ROLLING (CW)
            </text>

            <text x="20" y="382" fill="#f8fafc" fontSize="12" fontWeight="bold" fontFamily="monospace">
              ASPHALT / ROAD SURFACE
            </text>
          </motion.g>

          {/* Clickable Contact Patch Interactive Hotspot */}
          <motion.g
            initial={immediate ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={immediate ? { duration: 0 } : { delay: 1.6, duration: 0.45 }}
          >
            <g
              role="button"
              tabIndex={0}
              aria-label="Explore Contact Patch"
              onClick={handleOpenZoom}
              onMouseEnter={() => setIsHoveringPatch(true)}
              onMouseLeave={() => setIsHoveringPatch(false)}
              onFocus={() => setIsHoveringPatch(true)}
              onBlur={() => setIsHoveringPatch(false)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleOpenZoom(event);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect x="266" y="252" width="108" height="32" rx="10" fill="transparent" />
              <rect
                x="270"
                y="255"
                width="100"
                height="26"
                rx="8"
                fill="rgba(234, 88, 12, 0.08)"
                stroke="#ea580c"
                strokeWidth={isHoveringPatch ? 1.8 : 1.2}
                strokeDasharray="4 4"
              />
              {!immediate && (
                <motion.circle
                  cx="362"
                  cy="261"
                  r="3.6"
                  fill="#ea580c"
                  animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.2, 0.9] }}
                  transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </g>
          </motion.g>
        </motion.g>

        {/* SCREEN-SPACE ZOOMED MODE LABELS & CAPTION */}
        <motion.g
          initial={false}
          animate={{ opacity: isZoomed ? 1 : 0 }}
          transition={
            immediate
              ? { duration: 0 }
              : { delay: isZoomed ? 0.35 : 0, duration: 0.35 }
          }
          style={{ pointerEvents: "none" }}
        >
          <rect
            x="418"
            y="14"
            width="206"
            height="24"
            rx="6"
            fill="#ffffff"
            stroke="#0d9488"
          />
          <text
            x="521"
            y="29.5"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="11"
            fontWeight="bold"
            fontFamily="monospace"
          >
            INTERFACE MAGNIFIED VIEW
          </text>

          <line x1="206" y1="96" x2="226" y2="188" stroke="#c2410c" strokeWidth="1.4" />
          <circle cx="226" cy="188" r="2.8" fill="#ea580c" />
          <rect x="16" y="74" width="190" height="26" rx="6" fill="#ffffff" stroke="#ea580c" />
          <text x="111" y="91" textAnchor="middle" fill="#c2410c" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            TIRE TREAD (ELASTOMER)
          </text>

          <line x1="418" y1="98" x2="326" y2="234" stroke="#c2410c" strokeWidth="1.4" />
          <circle cx="326" cy="234" r="2.8" fill="#ea580c" />
          <rect x="420" y="84" width="144" height="26" rx="6" fill="#ffffff" stroke="#ea580c" />
          <text x="492" y="101" textAnchor="middle" fill="#c2410c" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            CONTACT ZONES
          </text>

          <line x1="418" y1="148" x2="371" y2="246" stroke="#0d9488" strokeWidth="1.4" />
          <circle cx="371" cy="246" r="2.8" fill="#0d9488" />
          <rect x="420" y="134" width="176" height="26" rx="6" fill="#ffffff" stroke="#0d9488" />
          <text x="508" y="151" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            NON-CONTACT REGIONS
          </text>

          <line x1="184" y1="306" x2="162" y2="286" stroke="#e2e8f0" strokeWidth="1.4" />
          <circle cx="162" cy="286" r="2.8" fill="#e2e8f0" />
          <rect x="16" y="304" width="180" height="26" rx="6" fill="#0f172a" stroke="#94a3b8" />
          <text x="106" y="321" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            ASPHALT AGGREGATES
          </text>

          <line x1="418" y1="316" x2="378" y2="298" stroke="#cbd5e1" strokeWidth="1.4" />
          <circle cx="378" cy="298" r="2.8" fill="#cbd5e1" />
          <rect x="420" y="304" width="154" height="26" rx="6" fill="#0f172a" stroke="#94a3b8" />
          <text x="497" y="321" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            ASPHALT BINDER
          </text>

          <rect x="20" y="352" width="600" height="34" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="320" y="373" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600" fontFamily="sans-serif">
            Mechanical loading and friction act at the tire–road interface, contributing to material abrasion.
          </text>
        </motion.g>
      </svg>
    </div>
  );
}