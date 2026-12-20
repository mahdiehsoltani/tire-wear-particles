"use client";

import { CalendarDays, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import type { SceneComponentProps } from "@/shared/types/presentation";
import { AcademicMetaStrip } from "@/shared/ui/AcademicMetaStrip";
import { TireAbrasionHeroVisual } from "./components/TireAbrasionHeroVisual";
import { TWP_META } from "./meta";

export function Scene01({ isActive }: SceneComponentProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
      <motion.div
        className="space-y-4 lg:col-span-6"
        initial={{ opacity: 0, y: 16 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 8 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-amber-800">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
            {TWP_META.course}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700">
            <GraduationCap className="h-3.5 w-3.5 text-emerald-600" />
            {TWP_META.department}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-600">
            <CalendarDays className="h-3.5 w-3.5 text-amber-600" />
            {TWP_META.semester}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem]">
          {TWP_META.topic}
        </h1>

        <p className="max-w-xl text-base font-medium leading-relaxed text-amber-700 sm:text-lg">
          {TWP_META.subtitle}
        </p>

        <AcademicMetaStrip
          meta={TWP_META}
          theme="eco-particulate"
          variant="compact"
          className="pt-2"
        />
      </motion.div>

      <motion.div
        className="lg:col-span-6"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.99 }}
        transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
      >
        <TireAbrasionHeroVisual isActive={isActive} />
      </motion.div>
    </div>
  );
}