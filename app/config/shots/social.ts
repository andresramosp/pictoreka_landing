import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  // Social / Open Graph
  "og-default": {
    file: "og-default.jpg",
    what: "Open Graph image 1200×630: logo + claim over a few pieces.",
    ratio: "1200 / 630",
  },
} satisfies Record<string, ShotSpec>;
