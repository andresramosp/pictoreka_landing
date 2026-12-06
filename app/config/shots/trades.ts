import type { ShotSpec } from "./index";

// Pages by field (/for/<slug>/). Each needs demo pieces of that field in the demo account.
export default {
  "trade-picture-book": {
    file: "trade-picture-book.webp",
    frame: "1440 / 959",
    label: "Pictoreka — Your work",
    what: "Library → Your work with picture-book spreads and roughs, ranked by the Picture book lens, grouped by piece type · finish.",
  },
  "trade-picture-book-search": {
    file: "trade-picture-book-search.webp",
    label: "Pictoreka — Search",
    what: "Search for “double spreads with space for text” returning picture-book spreads.",
  },
  "trade-picture-book-lens": {
    file: "trade-picture-book-lens.webp",
    label: "Pictoreka — Picture book lens",
    what: "A spread's piece page showing its scores under the Picture book lens and its place in its group.",
  },
  "trade-editorial": {
    file: "trade-editorial.webp",
    frame: "1440 / 829",
    label: "Pictoreka — Your work",
    what: "Library → Your work with editorial pieces and spots, ranked by the Editorial lens.",
  },
  "trade-editorial-search": {
    file: "trade-editorial-search.webp",
    frame: "1440 / 1085",
    label: "Pictoreka — Search",
    what: "Search for a concept (e.g. “a visual metaphor for burnout”) returning editorial pieces, with the “Understood as” chips.",
  },
  "trade-editorial-lens": {
    file: "trade-editorial-lens.webp",
    label: "Pictoreka — Editorial lens",
    what: "An editorial piece's page with its scores under the Editorial lens (Concept visible).",
  },
  "trade-covers": {
    file: "trade-covers.webp",
    frame: "1440 / 834",
    label: "Pictoreka — Your work",
    what: "Library → Your work filtered to covers, ranked by the Covers lens.",
  },
  "trade-covers-search": {
    file: "trade-covers-search.webp",
    frame: "1440 / 1063",
    label: "Pictoreka — Search",
    what: "Search for “space for the title at the top” returning cover-like pieces with room for type.",
  },
  "trade-covers-lens": {
    file: "trade-covers-lens.webp",
    label: "Pictoreka — Covers lens",
    what: "A cover's piece page with its scores under the Covers lens (Readability visible) and its Info tab showing “Space for text”.",
  },
  "trade-comics": {
    file: "trade-comics.webp",
    label: "Pictoreka — a character and its appearances",
    what: "Characters & texts → one recurring character opened: every appearance across the pieces.",
  },
  "trade-comics-search": {
    file: "trade-comics-search.webp",
    frame: "1440 / 1015",
    label: "Pictoreka — Search",
    what: "Search for a scene (e.g. “a night chase over rooftops”) returning comic pages.",
  },
  "trade-comics-lens": {
    file: "trade-comics-lens.webp",
    label: "Pictoreka — Comic lens",
    what: "Library → Your work with comic pages ranked by the Comic lens, grouped by piece type · finish.",
  },
  "trade-concept": {
    file: "trade-concept.webp",
    label: "Pictoreka — References",
    what: "Library → References full of concept-art references (creatures, environments), whole-image tiles.",
  },
  "trade-concept-search": {
    file: "trade-concept-search.webp",
    label: "Pictoreka — Search",
    what: "Search in References for “creature designs with insect features”.",
  },
  "trade-concept-lens": {
    file: "trade-concept-lens.webp",
    frame: "1440 / 913",
    label: "Pictoreka — Concept art lens",
    what: "Library → Your work with concept-art designs and character studies ranked by the Concept art lens.",
  },
  // AI creators: reuses captures of other pages until it has its own (see `what`).
  "trade-ai-creators": {
    file: "map-atlas.webp",
    frame: "1982 / 1142",
    label: "Pictoreka — Map",
    what: "Map of a library of generations grouped by likeness: each idea with its variations around it, zones named.",
  },
  "trade-ai-creators-search": {
    file: "search-results.webp",
    frame: "1440 / 830",
    label: "Pictoreka — Search",
    what: "Search for a scene described in plain words, returning generations that match it.",
  },
  "trade-ai-creators-lens": {
    file: "scoring-piece.webp",
    label: "Pictoreka — Scores",
    what: "An image's page with its scores under the General lens and its place in its group.",
  },
} satisfies Record<string, ShotSpec>;
