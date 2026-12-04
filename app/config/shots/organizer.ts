import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
// The unprefixed keys are shared with the home (HomeFeatures); keep them.
export default {
  // Library / organizer
  "library-work": {
    file: "library-work.webp",
    frame: "1440 / 875",
    label: "Pictoreka — Your work",
    what: "Library → Your work, Rank by bar visible, square tiles.",
  },
  "library-references": {
    file: "library-references.webp",
    frame: "1440 / 869",
    label: "Pictoreka — References",
    what: "Library → References with the filters panel open.",
  },
  "piece-page": {
    file: "piece-page.webp",
    label: "Pictoreka — Piece",
    what: "A piece page of your own work: scores, market lens, analysis (Info in two columns).",
  },
  "piece-reference": {
    file: "piece-reference.webp",
    frame: "1440 / 873",
    label: "Pictoreka — Reference",
    what: "A reference's piece page (no scores), with similar pieces.",
  },
  collections: {
    file: "collections.webp",
    label: "Pictoreka — Collections",
    what: "Collections screen with several collections and sets.",
  },
  import: {
    file: "import.webp",
    label: "Pictoreka — Import",
    what: "Import: the upload dialog with the choice between Your work and References (no connectors in view).",
  },
  "organizer-ranked": {
    file: "scoring-ranking.webp",
    frame: "1440 / 837",
    label: "Pictoreka — Your work",
    what: "Library → Your work ranked by a lens (e.g. Picture book), best first, grouped by piece type · finish: two or three group headers visible (e.g. Spread · Finished, Cover · Colour rough), square tiles, desktop.",
    ratio: "16 / 10",
  },
  "organizer-collection": {
    file: "organizer-collection.webp",
    label: "Pictoreka — Collection",
    what: "One collection open that mixes Your work and References (the References marked as such), with the «Suggest pieces» panel showing proposals.",
    ratio: "16 / 9",
  },
  "organizer-duplicates": {
    file: "organizer-duplicates.webp",
    label: "Pictoreka — Duplicates",
    what: "Import → «Check duplicates» review after an upload: a group with an exact copy and a visually similar piece, with the clean-up / replace choices visible.",
    ratio: "16 / 9",
  },
  // Map
  "map-atlas": {
    file: "map-atlas.webp",
    frame: "1982 / 1142",
    label: "Pictoreka — Map",
    what: "Map (2D atlas) of the whole library with zones named.",
  },
  "map-video": {
    file: "map.mp4",
    fallback: "map-atlas",
    label: "Pictoreka — Map",
    what: "Loop: zooming into a zone, switching criterion, the patterns halo.",
  },
  // Report
  "report-1": {
    file: "report-1.webp",
    frame: "1440 / 1074",
    label: "Pictoreka — Report",
    what: "Report: the style patterns of your work (top of the page).",
  },
  "report-2": {
    file: "report-2.webp",
    frame: "1440 / 1074",
    label: "Pictoreka — Report",
    what: "Report: a pattern opened with its pieces.",
  },
} satisfies Record<string, ShotSpec>;
