"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { formatSlideNumber } from "@/shared/lib/format";
import type { SceneDefinition } from "@/shared/types/presentation";
import { Button } from "@/shared/ui/Button";

interface SceneMapProps {
  isOpen: boolean;
  scenes: SceneDefinition[];
  currentSceneIndex: number;
  onSelectScene: (index: number) => void;
  onClose: () => void;
}

export function SceneMap({
  isOpen,
  scenes,
  currentSceneIndex,
  onSelectScene,
  onClose,
}: SceneMapProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Scene Map"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            className="glass-panel w-full max-w-4xl rounded-3xl bg-white/95 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  Navigation Overview
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  Scene Map
                </h2>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Close Scene Map"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {scenes.map((scene, index) => {
                const isActive = index === currentSceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => onSelectScene(index)}
                    className={cn(
                      "group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      isActive
                        ? "border-accent bg-accent-muted shadow-md"
                        : "border-slate-200 bg-slate-50/80 hover:border-slate-300 hover:bg-white"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-accent">
                        {formatSlideNumber(index)}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-600">
                        {scene.tag}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-accent transition-colors">
                        {scene.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                        {scene.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}