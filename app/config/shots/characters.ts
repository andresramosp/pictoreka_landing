import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
// Take them on the demo account with a recurring character that the app has
// really grouped (several pieces of the same book or comic).
export default {
  // Characters & texts (home and /characters-and-texts/)
  characters: {
    file: "characters.webp",
    frame: "1440 / 760",
    label: "Pictoreka — Characters",
    what: "Characters gallery: on top, characters grouped across pieces (mosaic of crops, name or «Unnamed character», number of pieces); below, the start of «On their own».",
  },
  "character-detail": {
    file: "character-detail.webp",
    label: "Pictoreka — Character",
    what: "One named character's page: the name, «Merge with…» and «Ungroup», the «Could this be …?» row with Add / Not this one, and the Appearances grid of crops from several pieces.",
  },
  texts: {
    file: "texts.webp",
    frame: "1440 / 857",
    label: "Pictoreka — Texts",
    what: "Texts gallery: cards of lettering, titles and captions read from the pieces, with the filters (Find words, All / Your work / References, language, roles) visible above.",
  },
  "characters-text-detail": {
    file: "characters-text-detail.webp",
    label: "Pictoreka — Text",
    what: "One text's page: the words, its roles and languages, «Also read as» with other spellings, and the grid of every piece it appears in.",
  },
  "characters-piece-outlined": {
    file: "characters-piece-outlined.webp",
    label: "Pictoreka — Piece",
    what: "A piece opened from a character's appearance: the figure outlined on the image (rest dimmed) and the Info panel's Characters list beside it.",
  },
  "characters-global-search": {
    file: "characters-global-search.webp",
    frame: "1440 / 875",
    label: "Pictoreka — Search",
    what: "The global search box with a character's name typed: the Characters group of results on top, with the character's crop and piece count.",
    ratio: "16 / 10",
  },
} satisfies Record<string, ShotSpec>;
