"use client";

import type { ReactNode } from "react";
import { forwardRef } from "react";
import { cn } from "@/shared/lib/cn";
import type { PresentationTheme } from "@/shared/types/presentation";
import { BioBackdrop } from "@/shared/ui/BioBackdrop";
import { EcoParticulateBackdrop } from "@/shared/ui/EcoParticulateBackdrop";

interface SceneContainerProps {
  sceneIndex: number;
  sceneId: string;
  theme?: PresentationTheme;
  children: ReactNode;
  className?: string;
}

export const SceneContainer = forwardRef<HTMLElement, SceneContainerProps>(
  function SceneContainer(
    { sceneIndex, sceneId, theme = "bio-cellular", children, className },
    ref
  ) {
    return (
      <section
        ref={ref}
        id={sceneId}
        data-scene-index={sceneIndex}
        className={cn(
          "presentation-slide relative flex w-full items-start justify-center bg-canvas px-4 pt-24 pb-24 sm:px-8 lg:items-center lg:px-16 lg:py-14",
          className
        )}
      >
        {/* Subtle Precision Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cinematic-grid bg-grid-md opacity-35"
        />

        {/* Deck-Specific Ambient Backdrop */}
        {theme === "eco-particulate" ? (
          <EcoParticulateBackdrop />
        ) : (
          <BioBackdrop />
        )}

        {/* Centered Wider Content Frame */}
        <div className="relative mx-auto w-full max-w-7xl">
          {children}
        </div>
      </section>
    );
  }
);
