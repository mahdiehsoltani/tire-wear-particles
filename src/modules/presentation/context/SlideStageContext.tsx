"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

export interface SlideStageHandler {
  onForward: () => boolean;
  onBackward: () => boolean;
}

interface SlideStageContextValue {
  registerStageHandler: (handler: SlideStageHandler) => () => void;
  tryForward: () => boolean;
  tryBackward: () => boolean;
}

const SlideStageContext = createContext<SlideStageContextValue | null>(null);

export function SlideStageProvider({ children }: { children: ReactNode }) {
  const activeHandlerRef = useRef<SlideStageHandler | null>(null);

  const registerStageHandler = useCallback((handler: SlideStageHandler) => {
    activeHandlerRef.current = handler;
    return () => {
      if (activeHandlerRef.current === handler) {
        activeHandlerRef.current = null;
      }
    };
  }, []);

  const tryForward = useCallback(() => {
    return activeHandlerRef.current ? activeHandlerRef.current.onForward() : false;
  }, []);

  const tryBackward = useCallback(() => {
    return activeHandlerRef.current ? activeHandlerRef.current.onBackward() : false;
  }, []);

  return (
    <SlideStageContext.Provider
      value={{ registerStageHandler, tryForward, tryBackward }}
    >
      {children}
    </SlideStageContext.Provider>
  );
}

export function useSlideStageContext() {
  return useContext(SlideStageContext);
}

export function useSlideStageRegistration(
  isActive: boolean,
  onForward: () => boolean,
  onBackward: () => boolean
) {
  const context = useSlideStageContext();

  useEffect(() => {
    if (!context || !isActive) return;
    return context.registerStageHandler({ onForward, onBackward });
  }, [context, isActive, onBackward, onForward]);
}