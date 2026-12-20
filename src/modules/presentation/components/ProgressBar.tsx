"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number;
  visible: boolean;
}

export function ProgressBar({ progress, visible }: ProgressBarProps) {
  return (
    <div
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-50 h-[3px] bg-slate-900/10 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <motion.div
        className="h-full bg-accent"
        initial={false}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />
    </div>
  );
}