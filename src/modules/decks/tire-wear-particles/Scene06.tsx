"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { SceneComponentProps } from "@/shared/types/presentation";
import { ClosingFootprintVisual } from "./components/ClosingFootprintVisual";

export function Scene06({ isActive }: SceneComponentProps) {
  const prefersReducedMotion = useReducedMotion();
  const previousActive = useRef(false);
  const [animationCycle, setAnimationCycle] = useState(0);

  // Remount the animated scene on every inactive -> active transition.
  // This resets Framer Motion's initial states so the closing sequence replays.
  useEffect(() => {
    if (isActive && !previousActive.current) {
      setAnimationCycle((cycle) => cycle + 1);
    }

    previousActive.current = isActive;
  }, [isActive]);

  const immediate = Boolean(prefersReducedMotion);
  const reveal = immediate || isActive;

  return (
    <div
      key={animationCycle}
      className="relative mx-auto flex h-[74dvh] max-h-[600px] min-h-[420px] w-full max-w-6xl flex-col items-center justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-xl sm:px-12 sm:py-10"
    >
      <ClosingFootprintVisual hasStarted={reveal} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.35)_55%,rgba(248,250,252,0.75)_100%)]"
      />

      <motion.div
        className="relative z-10 text-center"
        initial={immediate ? { opacity: 1 } : { opacity: 0, y: -6 }}
        animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
        transition={
          immediate ? { duration: 0 } : { delay: 3.6, duration: 0.7, ease: "easeOut" }
        }
      >
        <p className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-amber-700">
          FINAL — THE INVISIBLE FOOTPRINT
        </p>
      </motion.div>

      <div className="relative z-10 my-auto max-w-4xl text-center">
        <motion.h2
          className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          initial={
            immediate
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 14, letterSpacing: "0.04em" }
          }
          animate={
            reveal
              ? { opacity: 1, y: 0, letterSpacing: "-0.02em" }
              : { opacity: 0, y: 14 }
          }
          transition={
            immediate
              ? { duration: 0 }
              : { delay: 4.0, duration: 0.95, ease: [0.22, 1, 0.36, 1] }
          }
        >
          THE ROAD DOESN&apos;T END AT THE ROAD.
        </motion.h2>

        <motion.p
          className="mt-4 text-lg font-medium tracking-wide text-slate-700 sm:mt-5 sm:text-2xl"
          initial={immediate ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={
            immediate
              ? { duration: 0 }
              : { delay: 4.85, duration: 0.85, ease: "easeOut" }
          }
        >
          Every journey leaves something behind.
        </motion.p>
      </div>

      <motion.div
        className="relative z-10 text-center"
        initial={immediate ? { opacity: 1 } : { opacity: 0 }}
        animate={reveal ? { opacity: 1 } : { opacity: 0 }}
        transition={
          immediate ? { duration: 0 } : { delay: 5.4, duration: 0.7, ease: "easeOut" }
        }
      >
        <p className="font-mono text-sm font-bold uppercase tracking-[0.42em] text-slate-600">
          THANK YOU
        </p>
      </motion.div>
    </div>
  );
}