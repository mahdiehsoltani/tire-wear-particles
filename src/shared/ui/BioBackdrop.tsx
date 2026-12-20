"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

interface BioBackdropProps {
  className?: string;
}

interface VesicleSpec {
  id: string;
  sizeClass: string;
  positionClass: string;
  tintClass: string;
  driftY: number;
  driftX: number;
  duration: number;
}

const VESICLES: VesicleSpec[] = [
  {
    id: "v1",
    sizeClass: "h-28 w-28 sm:h-36 sm:w-36",
    positionClass: "top-[10%] left-[6%]",
    tintClass: "border-sky-500/20 bg-sky-500/[0.04]",
    driftY: -18,
    driftX: 10,
    duration: 11,
  },
  {
    id: "v2",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
    positionClass: "top-[22%] right-[10%]",
    tintClass: "border-emerald-500/20 bg-emerald-500/[0.04]",
    driftY: 16,
    driftX: -12,
    duration: 9,
  },
  {
    id: "v3",
    sizeClass: "h-24 w-24 sm:h-32 sm:w-32",
    positionClass: "bottom-[14%] right-[16%]",
    tintClass: "border-sky-500/15 bg-sky-500/[0.03]",
    driftY: -14,
    driftX: -10,
    duration: 13,
  },
  {
    id: "v4",
    sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
    positionClass: "bottom-[24%] left-[14%]",
    tintClass: "border-amber-500/20 bg-amber-500/[0.04]",
    driftY: 12,
    driftX: 8,
    duration: 10,
  },
];

export function BioBackdrop({ className }: BioBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 bg-bio-confocal" />

      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-35"
      >
        <defs>
          <linearGradient id="membraneArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.24" />
            <stop offset="50%" stopColor="#059669" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path
          d="M -120 760 Q 420 520 1560 720"
          stroke="url(#membraneArcGrad)"
          strokeWidth="2"
          strokeDasharray="6 10"
        />
        <path
          d="M -120 782 Q 420 542 1560 742"
          stroke="url(#membraneArcGrad)"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
      </svg>

      {VESICLES.map((vesicle) => (
        <motion.div
          key={vesicle.id}
          className={cn(
            "bio-vesicle absolute",
            vesicle.sizeClass,
            vesicle.positionClass,
            vesicle.tintClass
          )}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, vesicle.driftY, 0],
                  x: [0, vesicle.driftX, 0],
                  scale: [1, 1.04, 1],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: vesicle.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}