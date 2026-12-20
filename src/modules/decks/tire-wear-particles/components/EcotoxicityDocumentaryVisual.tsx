"use client";

import { useState } from "react";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import {
  SixPpdTransformationSvg,
  type MoleculeSelection,
} from "./SixPpdTransformationSvg";

export type Slide04Section = 1 | 2 | 3 | 4;
type ChemicalHighlight = "6PPD" | "Zinc" | "Benzothiazoles" | "PAHs";
type BioLevelId = 1 | 2 | 3;

interface EcotoxicityDocumentaryVisualProps {
  section: Slide04Section;
  onSelectSection: (section: Slide04Section) => void;
  isActive: boolean;
  isTheaterOpen: boolean;
  onToggleTheater: () => void;
  onCloseTheater: () => void;
  onAdvance: () => void;
}

const SECTION_TABS: Record<Slide04Section, string> = {
  1: "01 · Beyond Particle",
  2: "02 · 6PPD → 6PPD-Q",
  3: "03 · Coho Salmon",
  4: "04 · Ecosystem",
};

const CHEMICAL_NOTES: Record<ChemicalHighlight, string> = {
  "6PPD":
    "Antioxidant & antiozonant additive associated with tire rubber (main compound of interest; varies across TRWPs).",
  Zinc:
    "Vulcanization activator species (e.g., ZnO-derived) frequently associated with tire wear leachates.",
  Benzothiazoles:
    "Vulcanization accelerator compounds detected in some tire-derived environmental samples.",
  PAHs:
    "Polycyclic aromatic hydrocarbons potentially associated with extender oils and carbon-rich tire matrices.",
};

const BIO_LEVELS: Record<
  BioLevelId,
  { evidenceTag: string; detail: string }
> = {
  1: {
    evidenceTag: "OBSERVED IN EXPERIMENTAL STUDIES",
    detail:
      "Controlled exposure assays report species-specific differences in fish and invertebrate survival or growth.",
  },
  2: {
    evidenceTag: "CELLULAR & PHYSIOLOGICAL ASSAYS",
    detail:
      "Laboratory studies examine sub-lethal biomarkers, membrane stress, and oxidative stress (ROS) pathways.",
  },
  3: {
    evidenceTag: "OBSERVED IN MICROCOSMS · ECOLOGICAL HYPOTHESIS",
    detail:
      "Selected studies examine algal and microbial community shifts; broader ecosystem consequences remain under study.",
  },
};

const SALMON_WATER_MOLECULES = [
  { id: "q1", x: 328, y: 108, delay: 0 },
  { id: "q2", x: 404, y: 92, delay: 0.45 },
  { id: "q3", x: 486, y: 122, delay: 0.9 },
  { id: "q4", x: 562, y: 104, delay: 1.3 },
  { id: "q5", x: 356, y: 274, delay: 0.6 },
  { id: "q6", x: 528, y: 282, delay: 1.1 },
];

export function EcotoxicityDocumentaryVisual({
  section,
  onSelectSection,
  isActive,
  isTheaterOpen,
  onToggleTheater,
  onCloseTheater,
  onAdvance,
}: EcotoxicityDocumentaryVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedChem, setSelectedChem] = useState<ChemicalHighlight>("6PPD");
  const [selectedMolecule, setSelectedMolecule] =
    useState<MoleculeSelection>("6PPD-Q");
  const [selectedBioLevel, setSelectedBioLevel] = useState<BioLevelId>(1);
  const [caseReplay, setCaseReplay] = useState(0);

  const immediate = Boolean(prefersReducedMotion);

  return (
    <div
      onClick={(event) => {
        if (isTheaterOpen && event.target === event.currentTarget) {
          onCloseTheater();
        }
      }}
      className={cn(
        isTheaterOpen
          ? "fixed inset-0 z-[45] flex flex-col items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md sm:p-6"
          : "relative w-full"
      )}
    >
      <div
        onClick={(event) => {
          event.stopPropagation();
          onAdvance();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onAdvance();
          }
        }}
        aria-label={`Interactive ecotoxicology documentary, Section ${section} of 4. Click to advance.`}
        className={cn(
          "glass-panel relative cursor-pointer overflow-hidden rounded-2xl border bg-white/95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          isTheaterOpen
            ? "w-full max-w-[min(94vw,calc(82dvh*1.6))] border-rose-500/40 p-3.5 shadow-2xl sm:p-5"
            : "w-full border-slate-200 p-3 hover:border-slate-300 sm:p-4"
        )}
      >
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {isTheaterOpen ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                {([1, 2, 3, 4] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.currentTarget.blur();
                      onSelectSection(item);
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors",
                      section === item
                        ? "bg-rose-600 text-white"
                        : "text-slate-600 hover:bg-white hover:text-slate-900"
                    )}
                  >
                    {SECTION_TABS[item]}
                  </button>
                ))}
              </div>
            ) : (
              <span className="font-semibold text-slate-700">
                ADDITIVES → TRANSFORMATION → EXPOSURE → EFFECTS
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden text-slate-500 sm:inline">
              Section 0{section} / 04 · Click to advance
            </span>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                event.currentTarget.blur();
                onToggleTheater();
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                isTheaterOpen
                  ? "border-rose-500/40 bg-rose-500/15 text-rose-700"
                  : "border-slate-200 bg-slate-100 text-slate-700 hover:border-rose-500 hover:text-rose-700"
              )}
            >
              {isTheaterOpen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>Exit Theater</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Theater Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
          <AnimatePresence mode="wait">
            {/* SECTION 01: BEYOND THE PARTICLE */}
            {section === 1 && (
              <motion.div
                key="ecotox-sec-01"
                className="relative h-full w-full"
                initial={immediate ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={immediate ? { duration: 0 } : { duration: 0.35 }}
              >
                <svg
                  viewBox="0 0 640 400"
                  className="h-full w-full"
                  role="img"
                  aria-label="Irregular composite TRWP particle surrounded by associated chemical species"
                >
                  <defs>
                    <linearGradient id="s4eRealTrwp" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ea580c" />
                      <stop offset="55%" stopColor="#c2410c" />
                      <stop offset="100%" stopColor="#7c2d12" />
                    </linearGradient>
                  </defs>

                  <rect x="0" y="0" width="640" height="400" fill="#f8fafc" />
                  <text x="18" y="26" fill="#c2410c" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    01 · CHEMICAL COMPLEXITY OF TIRE WEAR
                  </text>

                  <ellipse cx="320" cy="182" rx="118" ry="78" fill="none" stroke="#cbd5e1" strokeDasharray="4 6" />

                  <line x1="154" y1="108" x2="246" y2="148" stroke="#d97706" strokeWidth={selectedChem === "6PPD" ? 2.2 : 1.3} strokeDasharray={selectedChem === "6PPD" ? "none" : "4 3"} />
                  <line x1="154" y1="254" x2="256" y2="212" stroke="#e11d48" strokeWidth={selectedChem === "PAHs" ? 2.2 : 1.3} strokeDasharray="4 3" />
                  <line x1="486" y1="108" x2="394" y2="152" stroke="#0284c7" strokeWidth={selectedChem === "Benzothiazoles" ? 2.2 : 1.3} strokeDasharray="4 3" />
                  <line x1="486" y1="254" x2="388" y2="214" stroke="#475569" strokeWidth={selectedChem === "Zinc" ? 2.2 : 1.3} strokeDasharray="4 3" />

                  <motion.g
                    transform="translate(320, 182)"
                    animate={immediate || !isActive ? { rotate: 0 } : { rotate: [-1.8, 1.8, -1.8] }}
                    transition={immediate ? { duration: 0 } : { duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ellipse cx="4" cy="64" rx="84" ry="10" fill="rgba(15,23,42,0.12)" />
                    <path
                      d="M -92 -8 C -98 -28, -76 -52, -46 -48 C -22 -45, -4 -62, 24 -56 C 52 -50, 82 -42, 92 -18 C 102 6, 86 38, 56 44 C 28 50, 2 62, -26 52 C -54 42, -84 26, -92 -8 Z"
                      fill="url(#s4eRealTrwp)"
                      stroke="#9a3412"
                      strokeWidth="2"
                    />
                    <path d="M -68 -18 C -46 -30, -18 -22, 6 -34" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M -52 16 C -22 28, 14 14, 48 26" fill="none" stroke="rgba(67, 20, 7, 0.7)" strokeWidth="2" strokeLinecap="round" />

                    <polygon points="-64,-28 -44,-38 -36,-22 -52,-12" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
                    <polygon points="18,-44 46,-46 54,-26 30,-20 14,-30" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
                    <polygon points="-28,18 -4,10 8,28 -14,38 -34,30" fill="#64748b" stroke="#1e293b" strokeWidth="1" />
                    <polygon points="48,4 74,-4 80,18 58,28 42,16" fill="#94a3b8" stroke="#334155" strokeWidth="1" />

                    <text x="0" y="80" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      PHYSICAL COMPOSITE PARTICLE (TRWP)
                    </text>
                  </motion.g>

                  <circle cx="246" cy="148" r="4.5" fill="#d97706" />
                  <circle cx="256" cy="212" r="4" fill="#e11d48" />
                  <circle cx="394" cy="152" r="4" fill="#0284c7" />
                  <circle cx="388" cy="214" r="4" fill="#475569" />

                  <rect x="18" y="332" width="604" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1" />
                  <text x="32" y="352" fill="#c2410c" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                    ASSOCIATED CHEMICAL SPECIES ·{" "}
                    {selectedChem === "6PPD" ? "6PPD (MAIN FOCUS)" : selectedChem.toUpperCase()}
                  </text>
                  <text x="32" y="372" fill="#0f172a" fontSize="11" fontWeight="600" fontFamily="sans-serif">
                    {CHEMICAL_NOTES[selectedChem]}
                  </text>
                </svg>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    setSelectedChem("6PPD");
                  }}
                  className={cn(
                    "absolute top-[22%] left-3 z-20 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold shadow-sm transition-all",
                    selectedChem === "6PPD"
                      ? "border-amber-600 bg-amber-600 text-white"
                      : "border-amber-500/40 bg-white text-amber-800 hover:border-amber-600"
                  )}
                >
                  6PPD
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    setSelectedChem("PAHs");
                  }}
                  className={cn(
                    "absolute bottom-[30%] left-3 z-20 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold shadow-sm transition-all",
                    selectedChem === "PAHs"
                      ? "border-rose-600 bg-rose-600 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-rose-500"
                  )}
                >
                  PAHs
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    setSelectedChem("Benzothiazoles");
                  }}
                  className={cn(
                    "absolute top-[22%] right-3 z-20 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold shadow-sm transition-all",
                    selectedChem === "Benzothiazoles"
                      ? "border-sky-600 bg-sky-600 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-sky-500"
                  )}
                >
                  Benzothiazoles
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    setSelectedChem("Zinc");
                  }}
                  className={cn(
                    "absolute bottom-[30%] right-3 z-20 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold shadow-sm transition-all",
                    selectedChem === "Zinc"
                      ? "border-slate-700 bg-slate-700 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-slate-500"
                  )}
                >
                  Zinc compounds
                </button>
              </motion.div>
            )}

            {/* SECTION 02 */}
            {section === 2 && (
              <motion.div
                key="ecotox-sec-02"
                className="h-full w-full"
                initial={immediate ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={immediate ? { duration: 0 } : { duration: 0.35 }}
              >
                <SixPpdTransformationSvg
                  selectedMolecule={selectedMolecule}
                  onSelectMolecule={setSelectedMolecule}
                  isActive={isActive}
                />
              </motion.div>
            )}

            {/* SECTION 03: COHO SALMON CASE STUDY */}
            {section === 3 && (
              <motion.div
                key={`ecotox-sec-03-${caseReplay}`}
                className="relative h-full w-full"
                initial={immediate ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={immediate ? { duration: 0 } : { duration: 0.4 }}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    setCaseReplay((prev) => prev + 1);
                  }}
                  className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-sm hover:border-sky-600 hover:text-sky-700"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Replay</span>
                </button>

                <svg
                  viewBox="0 0 640 400"
                  className="h-full w-full"
                  role="img"
                  aria-label="Freshwater river ecosystem with large realistic coho salmon and separated laboratory vs environmental 6PPD-Q data card"
                >
                  <defs>
                    <linearGradient id="s4eRiver" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f0f9ff" />
                      <stop offset="45%" stopColor="#e0f2fe" />
                      <stop offset="100%" stopColor="#bae6fd" />
                    </linearGradient>
                    <linearGradient id="s4eSalmonBack" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1e3a5f" />
                      <stop offset="45%" stopColor="#475569" />
                      <stop offset="78%" stopColor="#94a3b8" />
                      <stop offset="100%" stopColor="#f1f5f9" />
                    </linearGradient>
                  </defs>

                  <rect x="0" y="0" width="640" height="400" fill="url(#s4eRiver)" />
                  <path d="M 0 46 Q 160 38, 320 48 T 640 44" fill="none" stroke="#0284c7" strokeOpacity="0.4" strokeWidth="1.6" />

                  <motion.path
                    d="M 310 132 Q 410 124, 510 134 T 625 130"
                    fill="none"
                    stroke="#0284c7"
                    strokeOpacity="0.24"
                    strokeWidth="1.5"
                    strokeDasharray="8 8"
                    animate={immediate || !isActive ? undefined : { strokeDashoffset: [0, -32] }}
                    transition={immediate ? undefined : { duration: 3.5, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.path
                    d="M 300 286 Q 420 278, 540 288 T 630 284"
                    fill="none"
                    stroke="#0284c7"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                    animate={immediate || !isActive ? undefined : { strokeDashoffset: [0, -28] }}
                    transition={immediate ? undefined : { duration: 4.0, repeat: Infinity, ease: "linear" }}
                  />

                  <path d="M 0 344 Q 180 336, 360 346 T 640 340 L 640 400 L 0 400 Z" fill="#cbd5e1" />

                  <text x="18" y="26" fill="#0369a1" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    03 · FRESHWATER CASE STUDY · COHO SALMON
                  </text>

                  {/* LEFT UPPER-CORNER STATISTICS CARD */}
                  <motion.g
                    transform="translate(16, 46)"
                    initial={immediate ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={immediate ? { duration: 0 } : { delay: 0.9, duration: 0.5 }}
                  >
                    <rect x="0" y="0" width="272" height="288" rx="12" fill="#ffffff" stroke="#cbd5e1" />

                    <rect x="10" y="10" width="252" height="90" rx="8" fill="#fff1f2" stroke="#fda4af" />
                    <text x="20" y="27" fill="#be123c" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                      LABORATORY TOXICITY BIOASSAY
                    </text>
                    <text x="20" y="60" fill="#0f172a" fontSize="29" fontWeight="bold" fontFamily="monospace">
                      0.8 µg/L
                    </text>
                    <text x="20" y="77" fill="#334155" fontSize="10" fontWeight="600" fontFamily="sans-serif">
                      Reported LC₅₀ for coho salmon
                    </text>
                    <text x="20" y="92" fill="#be123c" fontSize="8.8" fontWeight="600" fontFamily="sans-serif">
                      * Not a universal threshold across species
                    </text>

                    <rect x="10" y="108" width="252" height="76" rx="8" fill="#f0f9ff" stroke="#7dd3fc" />
                    <text x="20" y="126" fill="#0369a1" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                      FIELD MEASUREMENTS (RUNOFF / CREEK)
                    </text>
                    <text x="20" y="152" fill="#0f172a" fontSize="19" fontWeight="bold" fontFamily="monospace">
                      &lt;0.3–19 µg/L
                    </text>
                    <text x="20" y="170" fill="#334155" fontSize="9.5" fontFamily="sans-serif">
                      6PPD-Q range measured in original study
                    </text>

                    <text x="14" y="204" fill="#334155" fontSize="9.2" fontFamily="sans-serif">
                      LC₅₀ is the concentration estimated to cause 50%
                    </text>
                    <text x="14" y="217" fill="#334155" fontSize="9.2" fontFamily="sans-serif">
                      mortality under specified test conditions.
                    </text>
                    <text x="14" y="234" fill="#475569" fontSize="9" fontFamily="sans-serif">
                      Environmental detections do not uniformly imply
                    </text>
                    <text x="14" y="247" fill="#475569" fontSize="9" fontFamily="sans-serif">
                      mortality; sensitivity varies across species.
                    </text>

                    <line x1="12" y1="258" x2="260" y2="258" stroke="#e2e8f0" />
                    <text x="14" y="276" fill="#b45309" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                      Tian et al., Science (2021)
                    </text>
                  </motion.g>

                  {/* LARGE REALISTIC COHO SALMON IN OPEN WATER */}
                  <motion.g
                    initial={immediate ? { opacity: 1 } : { opacity: 0, x: -12 }}
                    animate={
                      immediate || !isActive
                        ? { opacity: 1, x: 0, y: 0 }
                        : { opacity: 1, x: [0, 7, 0], y: [0, -3, 0] }
                    }
                    transition={
                      immediate
                        ? { duration: 0 }
                        : {
                            opacity: { duration: 0.6 },
                            x: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
                            y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
                          }
                    }
                  >
                    <g transform="translate(465, 198) scale(1.22)">
                      <path d="M -98 0 L -134 -30 C -122 -10, -122 10, -134 30 L -98 2 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
                      <path d="M -72 -18 L -62 -29 L -52 -19 Z" fill="#475569" stroke="#1e293b" strokeWidth="0.9" />
                      <path d="M -22 -28 L 8 -54 L 30 -27 Z" fill="#475569" stroke="#1e293b" strokeWidth="1.1" />
                      <path d="M -52 19 L -68 35 L -34 23 Z" fill="#64748b" />
                      <path d="M -6 26 L -22 40 L 6 27 Z" fill="#64748b" />
                      <path d="M 48 16 L 22 36 L 38 14 Z" fill="#94a3b8" stroke="#334155" strokeWidth="0.8" />

                      <path
                        d="M -100 0 C -72 -26, -14 -34, 48 -26 C 84 -21, 110 -8, 122 0 C 118 7, 108 11, 96 14 C 78 23, 46 28, 6 28 C -36 28, -74 20, -100 0 Z"
                        fill="url(#s4eSalmonBack)"
                        stroke="#1e293b"
                        strokeWidth="1.5"
                      />

                      <g fill="#0f172a" fillOpacity="0.55">
                        <circle cx="-36" cy="-16" r="1.4" />
                        <circle cx="-12" cy="-19" r="1.5" />
                        <circle cx="14" cy="-18" r="1.3" />
                        <circle cx="38" cy="-15" r="1.4" />
                        <circle cx="-54" cy="-12" r="1.2" />
                      </g>

                      <path d="M -86 1 C -34 -3, 24 -2, 68 2" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.1" />
                      <path d="M 68 -16 C 58 -2, 58 12, 68 21" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M 96 10 Q 108 8, 118 4" fill="none" stroke="#0f172a" strokeWidth="1.4" />
                      <circle cx="96" cy="-4" r="4.2" fill="#0f172a" stroke="#ffffff" strokeWidth="1" />
                      <circle cx="97.2" cy="-5" r="1.4" fill="#ffffff" />

                      <motion.circle
                        cx="69"
                        cy="2"
                        r="16"
                        fill="rgba(225, 29, 72, 0.14)"
                        stroke="#e11d48"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                        initial={immediate ? { opacity: 0.8 } : { opacity: 0 }}
                        animate={{ opacity: 0.8 }}
                        transition={immediate ? { duration: 0 } : { delay: 0.8, duration: 0.6 }}
                      />
                    </g>

                    <text x="465" y="274" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold" fontStyle="italic" fontFamily="sans-serif">
                      Coho salmon (Oncorhynchus kisutch)
                    </text>
                  </motion.g>

                  <motion.g
                    initial={immediate ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={immediate ? { duration: 0 } : { delay: 0.55, duration: 0.6 }}
                  >
                    {SALMON_WATER_MOLECULES.map((m) =>
                      immediate || !isActive ? (
                        <circle key={m.id} cx={m.x} cy={m.y} r="4.2" fill="#e11d48" stroke="#ffffff" strokeWidth="1" />
                      ) : (
                        <motion.circle
                          key={m.id}
                          cx={m.x}
                          cy={m.y}
                          r="4.2"
                          fill="#e11d48"
                          stroke="#ffffff"
                          strokeWidth="1"
                          animate={{ x: [0, 12, 0], y: [0, -5, 0], opacity: [0.6, 1, 0.6] }}
                          transition={{ delay: m.delay, duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )
                    )}
                    <text x="465" y="80" textAnchor="middle" fill="#be123c" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                      DISPERSED 6PPD-Q IN WATER COLUMN
                    </text>
                  </motion.g>

                  <rect x="18" y="348" width="604" height="38" rx="8" fill="#ffffff" stroke="#cbd5e1" />
                  <text x="320" y="371" textAnchor="middle" fill="#0f172a" fontSize="10.8" fontWeight="600" fontFamily="sans-serif">
                    Not a universal threshold: sensitivity differs widely among species, and detections do not uniformly imply mortality.
                  </text>
                </svg>
              </motion.div>
            )}

            {/* SECTION 04: BEYOND ONE SPECIES */}
            {section === 4 && (
              <motion.div
                key="ecotox-sec-04"
                className="relative h-full w-full"
                initial={immediate ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={immediate ? { duration: 0 } : { duration: 0.4 }}
              >
                <svg
                  viewBox="0 0 640 400"
                  className="h-full w-full"
                  role="img"
                  aria-label="Scientific progression across organism, cellular, and microbial ecosystem biological levels"
                >
                  <rect x="0" y="0" width="640" height="400" fill="#f8fafc" />

                  <text x="18" y="26" fill="#0f766e" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                    04 · BIOLOGICAL HIERARCHY: ORGANISM → CELLULAR → ECOSYSTEM
                  </text>

                  <line x1="204" y1="146" x2="222" y2="146" stroke="#0284c7" strokeWidth="2.2" />
                  <polygon points="219,141 227,146 219,151" fill="#0284c7" />

                  <line x1="413" y1="146" x2="431" y2="146" stroke="#0d9488" strokeWidth="2.2" />
                  <polygon points="428,141 436,146 428,151" fill="#0d9488" />

                  {/* COLUMN 1: ORGANISM */}
                  <g onClick={(e) => { e.stopPropagation(); setSelectedBioLevel(1); }} className="cursor-pointer">
                    <rect
                      x="18"
                      y="46"
                      width="186"
                      height="202"
                      rx="12"
                      fill={selectedBioLevel === 1 ? "#f0f9ff" : "#ffffff"}
                      stroke={selectedBioLevel === 1 ? "#0284c7" : "#cbd5e1"}
                      strokeWidth={selectedBioLevel === 1 ? 2 : 1.2}
                    />
                    <text x="30" y="66" fill="#0369a1" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                      01 · ORGANISM
                    </text>

                    <g transform="translate(111, 120)">
                      <path d="M -52 0 C -34 -16, 4 -20, 38 -10 C 52 -5, 62 0, 62 0 C 52 8, 34 15, 2 16 C -26 16, -46 8, -52 0 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
                      <path d="M -52 0 L -68 -14 L -64 0 L -68 14 Z" fill="#7dd3fc" stroke="#0369a1" strokeWidth="1.2" />
                      <circle cx="44" cy="-3" r="2.2" fill="#0f172a" />
                      <ellipse cx="-28" cy="34" rx="9" ry="6" fill="#e2e8f0" stroke="#475569" strokeWidth="1.2" />
                      <line x1="-22" y1="30" x2="-15" y2="24" stroke="#475569" strokeWidth="1" />
                      <line x1="-22" y1="32" x2="-14" y2="30" stroke="#475569" strokeWidth="1" />
                    </g>

                    <text x="111" y="194" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
                      Organism-level responses
                    </text>
                    <text x="111" y="211" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="sans-serif">
                      Survival &amp; growth endpoints
                    </text>
                    <rect x="34" y="222" width="154" height="18" rx="4" fill="#e0f2fe" />
                    <text x="111" y="234" textAnchor="middle" fill="#0369a1" fontSize="8" fontWeight="bold" fontFamily="monospace">
                      EXPERIMENTAL OBSERVATION
                    </text>
                  </g>

                  {/* COLUMN 2: CELLULAR */}
                  <g onClick={(e) => { e.stopPropagation(); setSelectedBioLevel(2); }} className="cursor-pointer">
                    <rect
                      x="227"
                      y="46"
                      width="186"
                      height="202"
                      rx="12"
                      fill={selectedBioLevel === 2 ? "#fffbeb" : "#ffffff"}
                      stroke={selectedBioLevel === 2 ? "#d97706" : "#cbd5e1"}
                      strokeWidth={selectedBioLevel === 2 ? 2 : 1.2}
                    />
                    <text x="239" y="66" fill="#b45309" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                      02 · CELLULAR
                    </text>

                    <g transform="translate(320, 122)">
                      <ellipse cx="0" cy="0" rx="54" ry="36" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" strokeDasharray="4 2" />
                      <circle cx="-18" cy="-4" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.3" />
                      <ellipse cx="22" cy="6" rx="17" ry="9" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.3" />
                      <path d="M 10 6 Q 16 1, 22 6 T 34 6" fill="none" stroke="#be123c" strokeWidth="1.1" />
                      <text x="22" y="27" textAnchor="middle" fill="#be123c" fontSize="8" fontWeight="bold" fontFamily="monospace">
                        ROS / STRESS
                      </text>
                    </g>

                    <text x="320" y="194" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
                      Cellular &amp; physiological
                    </text>
                    <text x="320" y="211" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="sans-serif">
                      Oxidative stress &amp; biomarkers
                    </text>
                    <rect x="243" y="222" width="154" height="18" rx="4" fill="#fef3c7" />
                    <text x="320" y="234" textAnchor="middle" fill="#b45309" fontSize="8" fontWeight="bold" fontFamily="monospace">
                      EXPERIMENTAL ASSAYS
                    </text>
                  </g>

                  {/* COLUMN 3: ECOSYSTEM */}
                  <g onClick={(e) => { e.stopPropagation(); setSelectedBioLevel(3); }} className="cursor-pointer">
                    <rect
                      x="436"
                      y="46"
                      width="186"
                      height="202"
                      rx="12"
                      fill={selectedBioLevel === 3 ? "#f0fdfa" : "#ffffff"}
                      stroke={selectedBioLevel === 3 ? "#0d9488" : "#cbd5e1"}
                      strokeWidth={selectedBioLevel === 3 ? 2 : 1.2}
                    />
                    <text x="448" y="66" fill="#0f766e" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                      03 · ECOSYSTEM
                    </text>

                    <g transform="translate(529, 122)">
                      <ellipse cx="-22" cy="-10" rx="22" ry="7" transform="rotate(-18 -22 -10)" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.3" />
                      <line x1="-38" y1="-5" x2="-6" y2="-15" stroke="#0f766e" strokeWidth="1" />
                      <rect x="10" y="-22" width="22" height="8" rx="4" transform="rotate(20 21 -18)" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
                      <rect x="-12" y="12" width="20" height="8" rx="4" transform="rotate(-12 -2 16)" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" />
                      <circle cx="28" cy="14" r="5" fill="#99f6e4" stroke="#0d9488" strokeWidth="1.1" />
                      <circle cx="38" cy="4" r="3.8" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.1" />
                    </g>

                    <text x="529" y="194" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
                      Microbial &amp; ecosystem
                    </text>
                    <text x="529" y="211" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="sans-serif">
                      Community-level responses
                    </text>
                    <rect x="448" y="222" width="162" height="18" rx="4" fill="#ccfbf1" />
                    <text x="529" y="234" textAnchor="middle" fill="#0f766e" fontSize="7.8" fontWeight="bold" fontFamily="monospace">
                      MICROCOSM / HYPOTHESIS
                    </text>
                  </g>

                  <rect x="18" y="262" width="604" height="44" rx="8" fill="#ffffff" stroke="#99f6e4" />
                  <text x="320" y="279" textAnchor="middle" fill="#0f766e" fontSize="9" fontWeight="bold" fontFamily="monospace">
                    {BIO_LEVELS[selectedBioLevel].evidenceTag}
                  </text>
                  <text x="320" y="296" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
                    {BIO_LEVELS[selectedBioLevel].detail}
                  </text>

                  <rect x="18" y="318" width="604" height="68" rx="10" fill="#0f172a" stroke="#e11d48" />
                  <text x="320" y="338" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                    KEY SCIENTIFIC CONCLUSION
                  </text>
                  <text x="320" y="357" textAnchor="middle" fill="#ffffff" fontSize="11.2" fontWeight="bold" fontFamily="sans-serif">
                    &ldquo;The environmental risk of tire wear is not defined by particles alone,
                  </text>
                  <text x="320" y="374" textAnchor="middle" fill="#ffffff" fontSize="11.2" fontWeight="bold" fontFamily="sans-serif">
                    but also by the chemicals they carry and the transformations they undergo.&rdquo;
                  </text>
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}