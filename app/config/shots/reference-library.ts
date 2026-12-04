import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  "refs-hero": {
    file: "refs-hero.webp",
    frame: "1440 / 867",
    label: "Pictoreka — References",
    what: "Library → References on desktop, Whole image tiles, a varied set of references (different artists, techniques and piece types); no scores anywhere.",
    ratio: "16 / 10",
  },
  "refs-credit": {
    file: "refs-credit.webp",
    label: "Pictoreka — Reference",
    what: "A reference's piece page → Info: the «Source and credit» block with Artist and Source link filled in, plus descriptors and palette; no Scores tab.",
    ratio: "16 / 9",
  },
  "refs-search": {
    file: "refs-search.webp",
    label: "Pictoreka — Search",
    what: "Search with the scope on References and a descriptive query (e.g. «ink crosshatching, rooftops at night»): «Understood as» chips and the matching references.",
    ratio: "16 / 9",
  },
  "refs-similar": {
    file: "refs-similar.webp",
    label: "Pictoreka — Similar",
    what: "Piece page of one of your own pieces → Similar: your similar work first, then the similar references in their own group.",
    ratio: "16 / 9",
  },
  "refs-map": {
    file: "map-atlas.webp",
    frame: "1982 / 1142",
    label: "Pictoreka — Map",
    what: "Map with «Everything» selected: the legend Your work / References and the references carrying their dot badge among your pieces.",
    ratio: "16 / 9",
  },
  "refs-moodboard": {
    file: "moodboard-board.webp",
    label: "Pictoreka — Moodboard",
    what: "A moodboard built from a theme that mixes your work and references, after «Arrange».",
    ratio: "16 / 9",
  },
} satisfies Record<string, ShotSpec>;
