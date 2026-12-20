"use client";

import { useEffect } from "react";

interface UseKeyboardNavigationOptions {
  onNext: () => void;
  onPrev: () => void;
  onForward?: () => void;
  onBackward?: () => void;
  onToggleUi: () => void;
  onToggleFullscreen: () => void;
  onToggleMap: () => void;
  onCloseMap: () => void;
  isMapOpen: boolean;
}

export function useKeyboardNavigation({
  onNext,
  onPrev,
  onForward,
  onBackward,
  onToggleUi,
  onToggleFullscreen,
  onToggleMap,
  onCloseMap,
  isMapOpen,
}: UseKeyboardNavigationOptions) {
  useEffect(() => {
    const handleForward = onForward ?? onNext;
    const handleBackward = onBackward ?? onPrev;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInteractiveInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (isInteractiveInput) return;

      // Ignore shortcuts when modifier keys are held
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      switch (event.code) {
        case "Space":
        case "ArrowRight": {
          if (isMapOpen) return;
          event.preventDefault();
          handleForward();
          break;
        }
        case "ArrowDown": {
          if (isMapOpen) return;
          event.preventDefault();
          onNext();
          break;
        }
        case "ArrowLeft": {
          if (isMapOpen) return;
          event.preventDefault();
          handleBackward();
          break;
        }
        case "ArrowUp": {
          if (isMapOpen) return;
          event.preventDefault();
          onPrev();
          break;
        }
        case "Escape": {
          event.preventDefault();
          if (isMapOpen) {
            onCloseMap();
          } else {
            onToggleUi();
          }
          break;
        }
        case "KeyF": {
          event.preventDefault();
          onToggleFullscreen();
          break;
        }
        case "KeyM": {
          event.preventDefault();
          onToggleMap();
          break;
        }
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isMapOpen,
    onBackward,
    onCloseMap,
    onForward,
    onNext,
    onPrev,
    onToggleFullscreen,
    onToggleMap,
    onToggleUi,
  ]);
}