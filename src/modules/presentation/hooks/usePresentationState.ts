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

  // Sync currentSceneIndex with manual scrolling via IntersectionObserver
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const indexAttr = entry.target.getAttribute("data-scene-index");
            if (indexAttr !== null) {
              const parsed = Number(indexAttr);
              if (!Number.isNaN(parsed)) {
                setCurrentSceneIndex(parsed);
              }
            }
          }
        }
      },
      {
        root,
        threshold: [0.6],
      }
    );

    slideRefs.current.forEach((slide) => {
      if (slide) observer.observe(slide);
    });

    return () => observer.disconnect();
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