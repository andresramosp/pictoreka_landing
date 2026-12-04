import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  // Search
  "search-results": {
    file: "search-results.webp",
    frame: "1440 / 830",
    label: "Pictoreka — Search",
    what: "Search, scope Everything, after a natural-language query (e.g. “a fox reading under a lamp, gouache”): the results grid mixing Your work and References, each tile with its Your work / Reference badge.",
  },
  "search-video": {
    file: "search.mp4",
    fallback: "search-results",
    label: "Pictoreka — Search",
    what: "Loop, 16:9: typing a description in Search (e.g. “spreads with lots of space for text”), the loader, then the results appearing with the “Understood as” chips above them.",
    ratio: "16 / 9",
  },
  "search-understood": {
    file: "search-understood.webp",
    label: "Pictoreka — Search",
    what: "Search results with the “Understood as” chips visible above the grid, the match stars on the tiles, the matched tags under a hovered tile and the Broad / Adaptive / Precise switch in view.",
    ratio: "16 / 10",
  },
  "search-similar": {
    file: "search-similar.webp",
    frame: "1440 / 873",
    label: "Pictoreka — Similar",
    what: "A piece page opened from “Find similar” in Search: the Similar section with its General / Narrative / Context / Chromatic switch and the similar pieces, your work and references shown apart.",
  },
} satisfies Record<string, ShotSpec>;
