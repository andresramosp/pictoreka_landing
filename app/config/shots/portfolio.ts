import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
// Portfolios hold your work only: no reference may appear in any of these.
export default {
  // Portfolios (home, hero rotation and /illustration-portfolio-builder/)
  "portfolio-builder": {
    file: "portfolio-builder.webp",
    label: "Pictoreka — Portfolios",
    what: "A portfolio open in Portfolios: header with Add pieces, Export, Share and Save; a justified grid of about 20 pieces of your work in 4 or 5 columns; the footer with fill, gap and the Columns selector visible.",
  },
  "portfolio-ai": {
    file: "portfolio-ai.webp",
    label: "Pictoreka — AI assisted",
    what: "New Portfolio → AI assisted, Coherence step: the five modes (Flexible, Visual, Chromatic, Narrative, Heterogeneous) with one chosen, and «Estimated cost» in the footer.",
  },
  "portfolio-public": {
    file: "portfolio-public.webp",
    frame: "1440 / 1107",
    label: "Pictoreka — Public portfolio",
    what: "A published portfolio at /<username>/<slug> on desktop: the author's name, the Portfolios menu, the saved grid and «Made with Pictoreka» at the bottom.",
  },
  "portfolio-public-mobile": {
    file: "portfolio-public-mobile.webp",
    what: "The same published portfolio on a phone (Portfolios menu closed, grid in one or two columns).",
    ratio: "9 / 19",
  },
  "portfolio-modes": {
    file: "portfolio-modes.webp",
    label: "Pictoreka — New Portfolio",
    what: "New Portfolio on desktop, first step: the three cards AI assisted, Chat assisted and Manual, with their «Uses credits» / «Free» tags.",
  },
  "portfolio-weights": {
    file: "portfolio-weights.webp",
    label: "Pictoreka — AI assisted",
    what: "New Portfolio → AI assisted, Weights step: the lens buttons (General, Picture book, Editorial, Covers, Comic, Concept art, Custom) with Picture book selected and the Fundamentals sliders below.",
  },
  "portfolio-filters": {
    file: "portfolio-filters.webp",
    label: "Pictoreka — AI assisted",
    what: "New Portfolio → AI assisted, Filters step: a couple of visual aspects chosen (e.g. a technique and a finish), the «Uploaded from / To» dates and one collection selected.",
  },
  "portfolio-chat": {
    file: "chat-portfolio-session.webp",
    label: "Pictoreka — Chat",
    what: "The Chat running the portfolio session (Chat assisted): a round of pieces of your work, some marked with ✓, and the selection panel filling up on the side. Desktop.",
  },
  "portfolio-share": {
    file: "portfolio-share.webp",
    label: "Pictoreka — Share Portfolio",
    what: "A portfolio's «Share Portfolio» dialog: the public link and the «Stop sharing» button.",
    ratio: "16 / 10",
  },
} satisfies Record<string, ShotSpec>;
