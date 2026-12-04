import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  // Scoring
  "scoring-ranking": {
    file: "scoring-ranking.webp",
    frame: "1440 / 837",
    label: "Pictoreka — Ranking",
    what: "Library › Your work with Rank by on (a lens such as Picture book, or a criterion such as Composition), best first, grouped by piece type · finish (group headers like “Spread · Finished” visible), scores on the tiles.",
  },
  "scoring-panel": {
    file: "scoring-panel.webp",
    frame: "1490 / 971",
    label: "Pictoreka — Scores",
    what: "Composed from real captures of one piece's page (not a single screenshot): the piece, its Scores panel under the Picture book lens (overall, place in its group, fundamentals and bonus criteria) and the filmstrip below.",
  },
  "scoring-piece": {
    file: "scoring-piece.webp",
    label: "Pictoreka — Scores",
    what: "Close-up of one piece's Scores on its page: Craft, Composition, Aesthetics and Originality, the bonus criteria (one of Story/Concept/Humor absent), the overall score under each lens and the piece's place in its group.",
    ratio: "16 / 10",
  },
  "scoring-custom-lens": {
    file: "scoring-custom-lens.webp",
    frame: "1440 / 834",
    label: "Pictoreka — Custom lens",
    what: "The Custom lens dialog from Rank by: a slider per criterion (fundamentals and bonus), the Presets row with a saved preset loaded.",
    ratio: "4 / 3",
  },
  "scoring-report": {
    file: "scoring-report.webp",
    frame: "1440 / 1080",
    label: "Pictoreka — Report",
    what: "Report › Scores on the demo account (Your work): averages per criterion, consistency, distribution and evolution over time.",
  },
} satisfies Record<string, ShotSpec>;
