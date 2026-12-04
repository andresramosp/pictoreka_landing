<template>
  <!-- All tools as scroll steps: the copy scrolls on the left while the
       active capture stays pinned on the right (stacked on phones). -->
  <ToolScrolly
    section-id="features"
    eyebrow="AI tools"
    title="AI tools to search, rank and curate your artwork"
    title-accent="curate your artwork"
    subtitle="One library for the work you make and the references you keep. Search by description, rank your own pieces, map your style and build portfolios, with AI that organizes and curates and never generates."
    :groups="groups"
    :tools="tools"
  />
</template>

<script setup>
import { markRaw } from "vue";
import {
  SearchOutline,
  ChatbubblesOutline,
  MapOutline,
  BarChartOutline,
  LayersOutline,
  AlbumsOutline,
  PeopleOutline,
  GridOutline,
} from "@vicons/ionicons5";
import Trophy20Regular from "@vicons/fluent/es/Trophy20Regular.js";
import { shotUrl } from "~/config/shots";

// Same groups as the footer columns.
const groups = ["Find & Organize", "Rank & Understand", "Create & Show"];

// Order = display order; the first tool opens on load. `images` take keys of
// app/config/shots; a tool's `video` is used once its capture exists.
// Demo links point at the app's demo account (/demo/…), which the app still
// has to get (see docs/landing-estado.md).
const tools = [
  {
    group: "Find & Organize",
    icon: markRaw(SearchOutline),
    title: "AI Search",
    panelTitle: "Find any piece by describing it",
    panelTitleAccent: "describing it",
    panelHtml:
      "Type what you remember and Pictoreka finds it—in your work, your references or both. <strong>Broad</strong> to explore, <strong>Adaptive</strong> for looser ideas, <strong>Precise</strong> for exact conditions.",
    video: shotUrl("search-video") || "",
    images: ["search-results"],
    videoRate: 1.5,
    color: "#2563eb",
    link: "/illustration-search/",
    demoLinks: [
      {
        label: "Try the Demo",
        link: "/demo/search",
        event: "navigate_to_search_demo",
      },
    ],
  },
  {
    group: "Find & Organize",
    icon: markRaw(AlbumsOutline),
    title: "Reference library",
    lead: "Keep the images you collect apart from the work you make.",
    bullets: [
      "References are analyzed and searchable like your work",
      "Their scores start hidden; turn them on to rank references among themselves",
      "Credit the artist and keep the link to the source",
    ],
    images: ["library-references", "piece-reference"],
    color: "#9a98a0",
    link: "/reference-library/",
    demoLinks: [{ label: "Try demo", link: "/demo/library/references" }],
  },
  {
    group: "Find & Organize",
    icon: markRaw(PeopleOutline),
    title: "Characters & texts",
    lead: "Every character you draw and every word you letter, gathered across pieces.",
    bullets: [
      "Recurring characters grouped automatically; name and merge them",
      "Lettering, captions and titles read and searchable",
      "One page per character with every piece it appears in",
    ],
    images: ["characters", "texts"],
    color: "#0e8fb3",
    link: "/characters-and-texts/",
    demoLinks: [{ label: "Try demo", link: "/demo/characters-texts" }],
  },
  {
    group: "Find & Organize",
    icon: markRaw(MapOutline),
    title: "Map",
    lead: "See your whole archive as one map, with similar pieces side by side.",
    bullets: [
      "Group by story, context, color or technique",
      "Map Guides name each area after what defines it",
      "Zoom into a set and map it again on its own",
    ],
    video: shotUrl("map-video") || "",
    images: ["map-atlas"],
    color: "#2f3fd8",
    link: "/illustration-organizer/#atlas",
    demoLinks: [{ label: "Try demo", link: "/demo/map" }],
  },
  {
    group: "Find & Organize",
    icon: markRaw(ChatbubblesOutline),
    title: "Chat",
    lead: "Talk to your library and get pieces back, from your work or your references.",
    bullets: [
      "Ask in plain language about your whole archive",
      "Get ranked selections through any market lens",
      "Let it build collections and moodboards for you",
    ],
    video: shotUrl("chat-video") || "",
    images: ["chat-conversation"],
    color: "#7c4dd8",
    link: "/illustration-chat/",
    demoLinks: [{ label: "Try demo", link: "/demo/chat" }],
  },
  {
    group: "Rank & Understand",
    icon: markRaw(Trophy20Regular),
    title: "Rankings & Scores",
    lead: "Score your own pieces on 8 criteria and rank them for the market you're after.",
    bullets: [
      "Craft, Composition, Aesthetics and Originality, plus Story, Concept, Humor and Readability",
      "Six lenses: General, Picture book, Editorial, Covers, Comic, Concept art",
      "Grouped by piece type and finish, so a sketch never competes with a final",
    ],
    images: ["scoring-ranking", "scoring-piece"],
    color: "#d9481f",
    link: "/illustration-scoring/",
    demoLinks: [{ label: "Try demo", link: "/demo/library/work" }],
  },
  {
    group: "Rank & Understand",
    icon: markRaw(BarChartOutline),
    title: "Report & Patterns",
    lead: "See your work from the outside: what you repeat, and how it's changing.",
    bullets: [
      "Recurring motifs, narratives and contexts across your work",
      "Your scores over time, by criterion",
      "Techniques, piece types and tags at a glance",
    ],
    images: ["report-1", "report-2"],
    color: "#f59e0b",
    link: "/illustration-organizer/#reports",
    demoLinks: [{ label: "Try demo", link: "/demo/report" }],
  },
  {
    group: "Create & Show",
    icon: markRaw(GridOutline),
    title: "Moodboard",
    panelTitle: "Build a moodboard from a theme",
    panelTitleAccent: "from a theme",
    lead: "Mix your own work and your references on a board: the AI arranges them, it never generates them.",
    panelHtml:
      "Give Pictoreka a <strong>theme</strong> and it gathers the pieces; <strong>Arrange</strong> lays them out with similar ones together.",
    bullets: [
      "Build a board from a theme, from work, references or both",
      "Expand any piece with related ones by story, context or color",
      "A chat that sees your board and splits it into collages",
    ],
    video: shotUrl("moodboard-video") || "",
    images: ["moodboard-board", "moodboard-chat"],
    color: "#8b5cf6",
    link: "/illustration-moodboard/",
    demoLinks: [{ label: "Try demo", link: "/demo/canvas" }],
  },
  {
    group: "Create & Show",
    icon: markRaw(LayersOutline),
    title: "Portfolio Builder",
    lead: "Turn your archive into a portfolio, and publish it.",
    bullets: [
      "AI picks 10 to 40 of your pieces for the lens and theme you choose",
      "Five coherence modes, from Visual to Narrative",
      "Publish it on your own Pictoreka page, or export it as PDF",
    ],
    images: ["portfolio-builder", "portfolio-public"],
    color: "#22c55e",
    link: "/illustration-portfolio-builder/",
    demoLinks: [{ label: "Try demo", link: "/demo/portfolios" }],
  },
];
</script>
