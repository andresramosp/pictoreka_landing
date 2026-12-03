import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  // Scoring
  "scoring-ranking": {
    file: "scoring-ranking.webp",
    label: "Pictoreka — Ranking",
    what: "Library › Your work with Rank by on (a lens such as Picture book, or a criterion such as Composition), best first, grouped by piece type · finish (group headers like “Spread · Finished” visible), scores on the tiles.",
  },
  "scoring-piece": {
    file: "scoring-piece.webp",
    label: "Pictoreka — Scores",
    what: "Close-up of one piece's Scores on its page: Craft, Composition, Aesthetics and Originality, the bonus criteria (one of Story/Concept/Humor absent), the overall score under each lens and the piece's place in its group.",
    ratio: "4 / 3",
  },
  "scoring-custom-lens": {
    file: "scoring-custom-lens.webp",
    label: "Pictoreka — Custom lens",
    what: "The Custom lens dialog from Rank by: a slider per criterion (fundamentals and bonus), the Presets row with a saved preset loaded.",
    ratio: "4 / 3",
  },
  "scoring-report": {
    file: "scoring-report.webp",
    label: "Pictoreka — Report",
    what: "Report › Scores on the demo account (Your work): averages per criterion, consistency, distribution and evolution over time.",
  },
} satisfies Record<string, ShotSpec>;
