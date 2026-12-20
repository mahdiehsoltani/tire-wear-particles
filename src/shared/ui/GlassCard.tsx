import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-2xl p-6 shadow-lg shadow-slate-900/5",
        className
      )}
    >
      {children}
    </div>
  );
}