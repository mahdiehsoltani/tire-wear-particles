"use client";

import { ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { SceneComponentProps } from "@/shared/types/presentation";
import { TWP_REFERENCES } from "./references";

export function Scene05({ isActive }: SceneComponentProps) {
  const prefersReducedMotion = useReducedMotion();
  const immediate = Boolean(prefersReducedMotion);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 sm:space-y-7">
      <motion.header
        className="border-b border-slate-200 pb-3 sm:pb-4"
        initial={immediate ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 6 }}
        transition={immediate ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700">
          05 — SCIENTIFIC REFERENCES
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Selected peer-reviewed studies and scientific sources
        </h2>
      </motion.header>

      <ol className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2 md:gap-y-6">
        {TWP_REFERENCES.map((refItem, index) => (
          <motion.li
            key={refItem.number}
            initial={immediate ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 6 }}
            transition={
              immediate
                ? { duration: 0 }
                : { duration: 0.4, delay: 0.08 + index * 0.07, ease: "easeOut" }
            }
            className="flex items-start gap-3.5 border-b border-slate-200 py-3 sm:py-4"
          >
            <span className="mt-0.5 shrink-0 font-mono text-sm font-bold text-amber-700">
              {refItem.number}
            </span>

            <div className="min-w-0 space-y-1">
              <p className="text-sm font-bold text-slate-900 sm:text-base">
                {refItem.authorsAndYear}
              </p>

              <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                {refItem.title}
              </p>

              {refItem.publication && (
                <p className="text-xs italic text-slate-600 sm:text-sm">
                  {refItem.publication}
                </p>
              )}

              <a
                href={refItem.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open DOI link for reference ${refItem.number}`}
                className="inline-flex items-center gap-1.5 pt-0.5 font-mono text-xs font-medium text-sky-700 underline decoration-sky-500/40 underline-offset-4 transition-colors hover:text-sky-900 hover:decoration-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                <span className="break-all">{refItem.doiUrl}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}