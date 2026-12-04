import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  // Home
  "home-hero": {
    file: "home-hero.webp",
    label: "Pictoreka — Home",
    what: "Home of the demo account on desktop: greeting, recent work, the global search bar.",
    ratio: "16 / 10",
  },
  "home-hero-mobile": {
    file: "home-hero-mobile.webp",
    label: "Pictoreka — Mobile",
    what: "Same Home on a phone (portrait, ~390 px wide).",
    ratio: "9 / 19",
  },
  "home-overview": {
    file: "home-overview.mp4",
    fallback: "moodboard-board",
    label: "Pictoreka — Moodboard",
    what: "Short loop (10–20 s): a moodboard being built from a theme and arranged.",
    ratio: "16 / 10",
  },
  "home-overview-mobile": {
    file: "home-overview-mobile.mp4",
    fallback: "moodboard-board",
    label: "Pictoreka — Moodboard",
    what: "The same moodboard loop recorded on a phone (portrait).",
    ratio: "4 / 5",
  },
  "home-workflow-sketch": {
    file: "home-workflow-sketch.webp",
    what: "Import screen with a batch of pieces uploaded and the To analyze queue.",
    ratio: "4 / 3",
  },
  "home-workflow-library": {
    file: "scoring-ranking.webp",
    frame: "1440 / 837",
    what: "Library → Your work ranked by Craft, grouped by type and finish.",
    ratio: "4 / 3",
  },
  "home-workflow-references": {
    file: "refs-hero.webp",
    frame: "1440 / 867",
    what: "Library → References grid (whole-image tiles).",
    ratio: "4 / 3",
  },
  "home-workflow-portfolio": {
    file: "portfolio-public.webp",
    frame: "1440 / 1107",
    what: "A published portfolio page (/username/slug) as a visitor sees it.",
    ratio: "4 / 3",
  },
} satisfies Record<string, ShotSpec>;
