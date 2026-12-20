"use client";

import { AnimatePresence, motion } from "framer-motion";
import { formatSlideNumber } from "@/shared/lib/format";

interface SceneCounterProps {
  currentIndex: number;
  totalScenes: number;
  visible: boolean;
}

export function SceneCounter({
  currentIndex,
  totalScenes,
  visible,
}: SceneCounterProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 left-4 sm:left-8 z-40 flex items-center gap-3"
        >
          <div className="glass-panel rounded-xl px-3.5 py-2 font-mono text-xs tracking-widest text-slate-700">
            <span className="text-accent font-bold">
              {formatSlideNumber(currentIndex)}
            </span>
            <span className="mx-1.5 text-slate-400">/</span>
            <span>{formatSlideNumber(totalScenes - 1)}</span>
          </div>

          <span className="hidden md:inline-block text-[11px] text-slate-500 font-mono">
            ESC to hide UI
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}