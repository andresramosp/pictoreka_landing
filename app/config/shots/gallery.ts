import type { ShotSpec } from "./index";

// Captures used by /interactive-illustration-gallery/. See shots/index.ts.
// A shared map holds your work only: no reference may appear in any of these.
// Take them from the demo's published map (app.pictoreka.com/pictodemo/map);
// until then each one shows the Map capture.
export default {
  "gallery-public": {
    file: "gallery-public.webp",
    fallback: "map-atlas",
    label: "Pictoreka — Shared map",
    what: "The published map at /pictodemo/map on desktop: the author's name, the Portfolios and Map menu, and the whole map below with its guides on.",
  },
  "gallery-guides": {
    file: "gallery-guides.webp",
    fallback: "map-atlas",
    label: "Pictoreka — Shared map",
    what: "Close-up of the published map zoomed into two or three dense zones, each labelled by its guide (tag or central piece); a pattern turned on if it reads well.",
    ratio: "4 / 3",
  },
} satisfies Record<string, ShotSpec>;
