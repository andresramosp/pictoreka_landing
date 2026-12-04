import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  // Moodboard (/illustration-moodboard/)
  "moodboard-board": {
    file: "moodboard-board.webp",
    label: "Pictoreka — Moodboard",
    ratio: "16 / 10",
    what: "A finished moodboard (desktop, chat closed) mixing own pieces and references on one theme, laid out in justified rows after «Arrange», with the toolbar (Add pieces, Build from theme, Arrange, Chat) visible.",
  },
  "moodboard-video": {
    file: "moodboard.mp4",
    fallback: "moodboard-board",
    label: "Pictoreka — Moodboard",
    ratio: "16 / 9",
    what: "Desktop loop (16:9, ~15 s): «Build from theme» filled in (theme, Pieces, From: Both), the board filling up, then a piece selected and two related pieces dragged up from the Related pieces strip, and «Arrange».",
  },
  "moodboard-video-mobile": {
    file: "moodboard-mobile.mp4",
    fallback: "moodboard-board",
    label: "Pictoreka — Moodboard",
    ratio: "4 / 5",
    what: "Mobile loop (portrait, 4:5) of the same board: «Build from theme» running and the board filling up, then «Arrange».",
  },
  "moodboard-chat": {
    file: "moodboard-chat.webp",
    frame: "1440 / 790",
    label: "Pictoreka — Moodboard + Chat",
    ratio: "16 / 11",
    what: "Moodboard with the moodboard chat open: a focus set (Halo on or a few pieces picked), one piece spotlighted, and a reply that split the board into named collages «that match in colour», with the «Lay this group out on the moodboard» button visible.",
  },
} satisfies Record<string, ShotSpec>;
