"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import type { SceneDefinition } from "@/shared/types/presentation";

interface SceneDotsProps {
  scenes: SceneDefinition[];
  currentSceneIndex: number;
  visible: boolean;
  onSelectScene: (index: number) => void;
}

export function SceneDots({
  scenes,
  currentSceneIndex,
  visible,
  onSelectScene,
}: SceneDotsProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Slide navigation"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.25 }}
          className="fixed left-4 sm:left-6 top-1/2 z-40 -translate-y-1/2 hidden sm:flex flex-col items-center gap-3 glass-panel rounded-full px-2 py-3"
        >
          {scenes.map((scene, index) => {
            const isActive = index === currentSceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onSelectScene(index)}
                aria-label={`Go to ${scene.title}`}
                aria-current={isActive ? "step" : undefined}
                className="group relative flex h-4 w-4 items-center justify-center focus:outline-none"
              >
                <span
                  className={cn(
                    "block rounded-full transition-all duration-300",
                    isActive
                      ? "h-3 w-3 bg-accent shadow-sm"
                      : "h-1.5 w-1.5 bg-slate-400 group-hover:bg-slate-700 group-hover:scale-125"
                  )}
                />
                <span className="pointer-events-none absolute left-7 whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                  {scene.title}
                </span>
              </button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}