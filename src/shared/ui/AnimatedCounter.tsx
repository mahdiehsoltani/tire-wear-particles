"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  target: number;
  isActive: boolean;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({
  target,
  isActive,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.0,
}: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasPlayedRef = useRef(false);
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion ? target : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      hasPlayedRef.current = true;
      return;
    }

    if (!isActive || hasPlayedRef.current) return;

    hasPlayedRef.current = true;
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(latest);
      },
      onComplete: () => {
        setDisplayValue(target);
      },
    });

    return () => controls.stop();
  }, [duration, isActive, prefersReducedMotion, target]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString("en-US");

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}