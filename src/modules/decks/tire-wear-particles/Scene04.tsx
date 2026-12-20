"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useSlideStageRegistration } from "@/modules/presentation";
import { cn } from "@/shared/lib/cn";
import type { SceneComponentProps } from "@/shared/types/presentation";
import {
  EcotoxicityDocumentaryVisual,
  type Slide04Section,
} from "./components/EcotoxicityDocumentaryVisual";

interface SectionStep {
  section: Slide04Section;
  heading: string;
  subtitle: string;
  text: string;
}

const SECTION_STEPS: SectionStep[] = [
  {
    section: 1,
    heading: "Beyond the Particle",
    subtitle: "Chemical Complexity of Tire Wear",
    text: "Tire wear particles can carry a complex mixture of additives and associated chemicals. Their environmental impact is not limited to the physical particles themselves.",
  },
  {
    section: 2,
    heading: "The 6PPD → 6PPD-Q Transformation",
    subtitle: "6PPD — Ozone exposure / Oxidation → 6PPD-Q",
    text: "6PPD is used as an antioxidant and antiozonant in tire rubber. Its reaction with ozone can generate 6PPD-quinone, a transformation product associated with aquatic toxicity.",
  },
  {
    section: 3,
    heading: "A Toxicological Breakthrough",
    subtitle: "Coho Salmon Case Study",
    text: "Tian et al. (Science, 2021) identified 6PPD-Q as the transformation product linked to acute mortality in sensitive coho salmon at 0.8 µg/L (LC₅₀).",
  },
  {
    section: 4,
    heading: "Beyond One Species",
    subtitle: "Organism → Cellular → Ecosystem",
    text: "Research has investigated a range of biological responses to tire-derived particles and chemicals, including effects on survival, growth, oxidative stress, and microbial communities.",
  },
];

export function Scene04({ isActive }: SceneComponentProps) {
  const [section, setSection] = useState<Slide04Section>(1);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);

  useEffect(() => {
    if (!isActive && isTheaterOpen) {
      setIsTheaterOpen(false);
    }
  }, [isActive, isTheaterOpen]);

  const handleForward = useCallback(() => {
    if (section < 4) {
      setSection((prev) => (prev < 4 ? ((prev + 1) as Slide04Section) : prev));
      return true;
    }
    return false;
  }, [section]);

  const handleBackward = useCallback(() => {
    if (section > 1) {
      setSection((prev) => (prev > 1 ? ((prev - 1) as Slide04Section) : prev));
      return true;
    }
    return false;
  }, [section]);

  useSlideStageRegistration(isActive, handleForward, handleBackward);

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
      <motion.div
        className="space-y-4 lg:col-span-4"
        initial={{ opacity: 0, y: 12 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 8 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-rose-700">
            04 — ECOTOXICITY &amp; BIOLOGICAL EFFECTS
          </span>
          <h2 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            From Tire Additives to Biological Effects
          </h2>
          <p className="mt-1.5 font-mono text-[11px] font-medium text-slate-500">
            Additives → Transformation → Exposure → Effects
          </p>
        </div>

        <div className="space-y-2 border-l-2 border-slate-200 pl-4">
          {SECTION_STEPS.map((item) => {
            const isCurrent = item.section === section;
            const isPast = item.section < section;

            return (
              <button
                key={item.section}
                type="button"
                onClick={() => setSection(item.section)}
                className={cn(
                  "block w-full rounded-xl px-3 py-2 -ml-2 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isCurrent
                    ? "bg-white shadow-sm border border-slate-200"
                    : "opacity-65 hover:opacity-95"
                )}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "font-mono text-xs font-bold",
                      isCurrent
                        ? "text-rose-600"
                        : isPast
                          ? "text-sky-600"
                          : "text-slate-400"
                    )}
                  >
                    0{item.section}
                  </span>
                  <span
                    className={cn(
                      "text-base font-bold",
                      isCurrent ? "text-slate-900" : "text-slate-600"
                    )}
                  >
                    {item.heading}
                  </span>
                </div>

                {isCurrent && (
                  <div className="mt-1.5 space-y-1">
                    <p className="font-mono text-[11px] font-semibold text-amber-700">
                      {item.subtitle}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {item.text}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleBackward}
              disabled={section === 1}
              aria-label="Previous toxicology section"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:text-slate-950 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleForward}
              disabled={section === 4}
              aria-label="Next toxicology section"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:text-slate-950 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <span className="font-mono text-xs text-slate-500">
            Space / ← → to step
          </span>
        </div>
      </motion.div>

      <motion.div
        className="lg:col-span-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0.4 }}
        transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
      >
        <EcotoxicityDocumentaryVisual
          section={section}
          onSelectSection={setSection}
          isActive={isActive}
          isTheaterOpen={isTheaterOpen}
          onToggleTheater={() => setIsTheaterOpen((prev) => !prev)}
          onCloseTheater={() => setIsTheaterOpen(false)}
          onAdvance={() => {
            handleForward();
          }}
        />
      </motion.div>
    </div>
  );
}