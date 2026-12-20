"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface UsePresentationStateOptions {
  totalScenes: number;
  initialScene?: number;
}

export function usePresentationState({
  totalScenes,
  initialScene = 0,
}: UsePresentationStateOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const [currentSceneIndex, setCurrentSceneIndex] = useState(initialScene);
  const [isUiVisible, setIsUiVisible] = useState(true);
  const [isMapOpen, setIsMapOpen] = useState(false);

  const registerSlideRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      slideRefs.current[index] = el;
    },
    []
  );

  const goToScene = useCallback(
    (index: number) => {
      const clampedIndex = Math.max(0, Math.min(index, totalScenes - 1));
      const targetSlide = slideRefs.current[clampedIndex];

      if (targetSlide) {
        targetSlide.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }

      setCurrentSceneIndex(clampedIndex);
      setIsMapOpen(false);
    },
    [prefersReducedMotion, totalScenes]
  );

  const nextScene = useCallback(() => {
    if (currentSceneIndex < totalScenes - 1) {
      goToScene(currentSceneIndex + 1);
    }
  }, [currentSceneIndex, goToScene, totalScenes]);

  const prevScene = useCallback(() => {
    if (currentSceneIndex > 0) {
      goToScene(currentSceneIndex - 1);
    }
  }, [currentSceneIndex, goToScene]);

  const toggleUiVisibility = useCallback(() => {
    setIsUiVisible((prev) => !prev);
  }, []);

  const toggleMap = useCallback(() => {
    setIsMapOpen((prev) => !prev);
  }, []);

  const closeMap = useCallback(() => {
    setIsMapOpen(false);
  }, []);

  // Track the slide occupying the largest part of the viewport.
  // This also works when a mobile slide is taller than the viewport.
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const updateCurrentScene = () => {
      const rootRect = root.getBoundingClientRect();
      let bestIndex = -1;
      let bestVisibleHeight = 0;

      slideRefs.current.forEach((slide, index) => {
        if (!slide) return;

        const rect = slide.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, rootRect.bottom) -
            Math.max(rect.top, rootRect.top)
        );

        if (visibleHeight > bestVisibleHeight) {
          bestVisibleHeight = visibleHeight;
          bestIndex = index;
        }
      });

      if (bestIndex >= 0) {
        setCurrentSceneIndex((previous) =>
          previous === bestIndex ? previous : bestIndex
        );
      }
    };

    const observer = new IntersectionObserver(updateCurrentScene, {
      root,
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });

    slideRefs.current.forEach((slide) => {
      if (slide) observer.observe(slide);
    });

    root.addEventListener("scroll", updateCurrentScene, { passive: true });
    updateCurrentScene();

    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", updateCurrentScene);
    };
  }, [totalScenes]);

  const progressPercentage =
    totalScenes > 1 ? ((currentSceneIndex + 1) / totalScenes) * 100 : 100;

  return {
    containerRef,
    registerSlideRef,
    currentSceneIndex,
    progressPercentage,
    isUiVisible,
    isMapOpen,
    goToScene,
    nextScene,
    prevScene,
    toggleUiVisibility,
    toggleMap,
    closeMap,
  };
}
