"use client";

import Link from "next/link";
import { ArrowLeft, Grid, Maximize2, Minimize2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { PresentationMeta } from "@/shared/types/presentation";
import { Button } from "@/shared/ui/Button";

interface PresentationHeaderProps {
  visible: boolean;
  isFullscreen: boolean;
  meta?: PresentationMeta;
  onToggleFullscreen: () => void;
  onOpenMap: () => void;
}

function getInitials(name: string): string {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "PR";
}

export function PresentationHeader({
  visible,
  isFullscreen,
  meta,
  onToggleFullscreen,
  onOpenMap,
}: PresentationHeaderProps) {
  const primaryPresenter = meta?.presenters[0] ?? "Presenter";
  const presenterDisplay =
    meta?.presenters?.length
      ? meta.presenters.join(" · ")
      : primaryPresenter;
  const initials = getInitials(primaryPresenter);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed top-3.5 inset-x-0 z-40 px-3 sm:px-8"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3">
            {/* Exit and full presenter names */}
            <div className="pointer-events-auto flex min-w-0 items-center gap-2 sm:gap-2.5">
              <Link href="/" className="shrink-0">
                <Button variant="glass" size="icon" aria-label="Exit presentation" title="Exit to Library">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>

              {meta && (
                <div className="glass-panel flex min-w-0 max-w-[min(66vw,440px)] items-center gap-2 rounded-xl px-2.5 py-2 sm:gap-2.5 sm:px-3 sm:py-1.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent-muted font-mono text-[11px] font-bold text-accent">
                    {initials}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="whitespace-normal break-words text-[11px] font-semibold leading-snug text-slate-900 sm:text-xs">
                      {presenterDisplay}
                    </p>
                    <p className="hidden truncate font-mono text-[10px] text-slate-600 sm:block">
                      {meta.course} · {meta.instructor}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Presentation controls */}
            <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
              <Button
                variant="glass"
                size="sm"
                onClick={onOpenMap}
                title="Open Scene Map (M)"
                aria-label="Open Scene Map"
              >
                <Grid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Map</span>
                <kbd className="hidden md:inline-block rounded bg-slate-900/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
                  M
                </kbd>
              </Button>

              <Button
                variant="glass"
                size="icon"
                onClick={onToggleFullscreen}
                title="Toggle Fullscreen (F)"
                aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
