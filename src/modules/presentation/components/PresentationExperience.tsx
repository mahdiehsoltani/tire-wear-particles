"use client";

import { useCallback, useRef, type CSSProperties } from "react";
import { MotionConfig } from "framer-motion";
import type {
  PresentationMeta,
  PresentationTheme,
  SceneDefinition,
} from "@/shared/types/presentation";
import {
  SlideStageProvider,
  useSlideStageContext,
} from "../context/SlideStageContext";
import { useFullscreen } from "../hooks/useFullscreen";
import { useKeyboardNavigation } from "../hooks/useKeyboardNavigation";
import { usePresentationState } from "../hooks/usePresentationState";
import { PresentationHeader } from "./PresentationHeader";
import { ProgressBar } from "./ProgressBar";
import { SceneContainer } from "./SceneContainer";
import { SceneCounter } from "./SceneCounter";
import { SceneDots } from "./SceneDots";
import { SceneMap } from "./SceneMap";

interface PresentationExperienceProps {
  scenes: SceneDefinition[];
  theme?: PresentationTheme;
  meta?: PresentationMeta;
}

const THEME_ACCENT_VARS: Record<PresentationTheme, CSSProperties> = {
  "bio-cellular": {
    "--color-accent": "#0284c7",
    "--color-accent-muted": "rgba(2, 132, 199, 0.12)",
  } as CSSProperties,
  "eco-particulate": {
    "--color-accent": "#d97706",
    "--color-accent-muted": "rgba(217, 119, 6, 0.14)",
  } as CSSProperties,
};

function PresentationShell({
  scenes,
  theme = "bio-cellular",
  meta,
}: PresentationExperienceProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const stageContext = useSlideStageContext();

  const {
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
  } = usePresentationState({
    totalScenes: scenes.length,
  });

  const { isFullscreen, toggleFullscreen } = useFullscreen(shellRef);

  const handleForward = useCallback(() => {
    if (stageContext?.tryForward()) return;
    nextScene();
  }, [nextScene, stageContext]);

  const handleBackward = useCallback(() => {
    if (stageContext?.tryBackward()) return;
    prevScene();
  }, [prevScene, stageContext]);

  useKeyboardNavigation({
    onNext: nextScene,
    onPrev: prevScene,
    onForward: handleForward,
    onBackward: handleBackward,
    onToggleUi: toggleUiVisibility,
    onToggleFullscreen: toggleFullscreen,
    onToggleMap: toggleMap,
    onCloseMap: closeMap,
    isMapOpen,
  });

  return (
    <div
      ref={shellRef}
      style={THEME_ACCENT_VARS[theme]}
      className="relative h-screen h-dvh w-full overflow-hidden bg-canvas text-slate-900"
    >
      <ProgressBar progress={progressPercentage} visible={isUiVisible} />

      <PresentationHeader
        visible={isUiVisible}
        isFullscreen={isFullscreen}
        meta={meta}
        onToggleFullscreen={toggleFullscreen}
        onOpenMap={toggleMap}
      />

      <SceneDots
        scenes={scenes}
        currentSceneIndex={currentSceneIndex}
        visible={isUiVisible}
        onSelectScene={goToScene}
      />

      <SceneCounter
        currentIndex={currentSceneIndex}
        totalScenes={scenes.length}
        visible={isUiVisible}
      />

      <SceneMap
        isOpen={isMapOpen}
        scenes={scenes}
        currentSceneIndex={currentSceneIndex}
        onSelectScene={goToScene}
        onClose={closeMap}
      />

      <main
        ref={containerRef}
        className="presentation-scroll-container"
        aria-label="Presentation slides"
      >
        {scenes.map((scene, index) => {
          const SceneComponent = scene.component;
          return (
            <SceneContainer
              key={scene.id}
              ref={registerSlideRef(index)}
              sceneIndex={index}
              sceneId={scene.slug}
              theme={theme}
            >
              <SceneComponent
                isActive={currentSceneIndex === index}
                sceneIndex={index}
              />
            </SceneContainer>
          );
        })}
      </main>
    </div>
  );
}

export function PresentationExperience(props: PresentationExperienceProps) {
  return (
    <MotionConfig reducedMotion="user">
      <SlideStageProvider>
        <PresentationShell {...props} />
      </SlideStageProvider>
    </MotionConfig>
  );
}