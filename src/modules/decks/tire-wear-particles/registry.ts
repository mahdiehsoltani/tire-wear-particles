import type { DeckDefinition } from "@/shared/types/presentation";
import { TWP_META } from "./meta";
import { Scene01 } from "./Scene01";
import { Scene02 } from "./Scene02";
import { Scene03 } from "./Scene03";
import { Scene04 } from "./Scene04";
import { Scene05 } from "./Scene05";
import { Scene06 } from "./Scene06";

export const TWP_DECK: DeckDefinition = {
  id: "tire-wear-particles",
  theme: "eco-particulate",
  themeLabel: "Eco-Particulate (Light)",
  meta: TWP_META,
  scenes: [
    {
      id: "twp-01",
      slug: "opening",
      title: "Cover & Scope",
      subtitle: "Academic cover with animated vehicle tire abrasion plume.",
      tag: "Intro",
      component: Scene01,
    },
    {
      id: "twp-02",
      slug: "hidden-pollution",
      title: "The Hidden Pollution Beneath Our Wheels",
      subtitle:
        "Tire–road abrasion, particle detachment, and ~50/50 composite TRWP formation.",
      tag: "Formation",
      component: Scene02,
    },
    {
      id: "twp-03",
      slug: "environmental-fate",
      title: "Environmental Fate & Transport",
      subtitle: "From road surfaces to atmosphere, runoff, and aquatic sediment.",
      tag: "Fate",
      component: Scene03,
    },
    {
      id: "twp-04",
      slug: "ecotoxicity",
      title: "Ecotoxicity & Biological Effects",
      subtitle:
        "6PPD transformation to 6PPD-Q, coho salmon LC₅₀, and ecosystem responses.",
      tag: "Toxicology",
      component: Scene04,
    },
    {
      id: "twp-05",
      slug: "references",
      title: "Scientific References",
      subtitle: "Selected peer-reviewed studies and scientific sources.",
      tag: "Sources",
      component: Scene05,
    },
    {
      id: "twp-06",
      slug: "closing",
      title: "The Invisible Footprint",
      subtitle: "Closing cinematic sequence.",
      tag: "Final",
      component: Scene06,
    },
  ],
};