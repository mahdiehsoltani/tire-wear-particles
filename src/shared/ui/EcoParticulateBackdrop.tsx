"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

interface EcoParticulateBackdropProps {
  className?: string;
}

interface ParticleSpec {
  id: string;
  positionClass: string;
  sizeClass: string;
  colorClass: string;
  rotate: number;
  driftY: number;
  driftX: number;
  duration: number;
}

const MICRO_PARTICLES: ParticleSpec[] = [
  {
    id: "p1",
    positionClass: "top-[14%] left-[9%]",
    sizeClass: "h-4 w-5",
    colorClass: "border-amber-600/25 bg-amber-500/10",
    rotate: 22,
    driftY: 16,
    driftX: 8,
    duration: 10,
  },
  {
    id: "p2",
    positionClass: "top-[28%] right-[12%]",
    sizeClass: "h-3 w-4",
    colorClass: "border-slate-500/25 bg-slate-400/15",
    rotate: -18,
    driftY: 12,
    driftX: -10,
    duration: 12,
  },
  {
    id: "p3",
    positionClass: "bottom-[22%] left-[18%]",
    sizeClass: "h-5 w-4",
    colorClass: "border-teal-600/25 bg-teal-500/10",
    rotate: 40,
    driftY: -14,
    driftX: 10,
    duration: 11,
  },
  {
    id: "p4",
    positionClass: "bottom-[16%] right-[16%]",
    sizeClass: "h-3.5 w-3.5",
    colorClass: "border-rose-600/25 bg-rose-500/10",
    rotate: -30,
    driftY: -10,
    driftX: -8,
    duration: 9,
  },
];

export function EcoParticulateBackdrop({
  className,
}: EcoParticulateBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(217, 119, 6, 0.06), transparent 45%), radial-gradient(circle at 82% 76%, rgba(13, 148, 136, 0.06), transparent 50%)",
        }}
      />

      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-25"
      >
        <defs>
          <linearGradient id="ecoStrataGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d97706" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#0d9488" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e11d48" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <path
          d="M -60 640 C 320 590, 740 700, 1500 620"
          stroke="url(#ecoStrataGrad)"
          strokeWidth="1.8"
          strokeDasharray="8 8"
        />
        <path
          d="M -60 735 C 400 790, 960 675, 1500 755"
          stroke="url(#ecoStrataGrad)"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
      </svg>

      {MICRO_PARTICLES.map((particle) => (
        <motion.div
          key={particle.id}
          className={cn(
            "absolute border backdrop-blur-sm",
            particle.positionClass,
            particle.sizeClass,
            particle.colorClass
          )}
          style={{
            borderRadius: "42% 58% 64% 36% / 48% 36% 64% 52%",
            rotate: `${particle.rotate}deg`,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, particle.driftY, 0],
                  x: [0, particle.driftX, 0],
                  rotate: [particle.rotate, particle.rotate + 14, particle.rotate],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: particle.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}