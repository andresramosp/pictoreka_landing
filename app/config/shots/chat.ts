import type { ShotSpec } from "./index";

// Captures used by this part of the landing. See shots/index.ts.
export default {
  // Chat (/illustration-chat/)
  "chat-conversation": {
    file: "chat-conversation.webp",
    frame: "1440 / 809",
    label: "Pictoreka — Chat",
    what: "Chat (desktop, mode Curator, «Talking about: everything») mid-conversation: a question about the library and the reply with its short text and pieces in two named groups, mixing Your work and References (reference tiles visibly framed as references).",
  },
  "chat-empty": {
    file: "chat-empty.webp",
    label: "Pictoreka — Chat",
    what: "Chat before the first message on the demo account: «Chat with your library» title, the suggestion cards and the composer, with the «Talking about» chip and the mode selector visible.",
  },
  "chat-video": {
    file: "chat.mp4",
    fallback: "chat-conversation",
    label: "Pictoreka — Chat",
    ratio: "16 / 9",
    what: "Desktop loop (16:9, ~15 s): typing an illustration question (e.g. «Find my finished spreads that leave clear space for text»), the reply arriving with grouped pieces, and ticking two of them into the basket.",
  },
  "chat-video-mobile": {
    file: "chat-mobile.mp4",
    fallback: "chat-conversation",
    label: "Pictoreka — Chat",
    ratio: "4 / 5",
    what: "Mobile loop (portrait, 4:5) of the same conversation as chat.mp4: question typed on the phone and the reply with grouped pieces scrolling in.",
  },
  "chat-actions": {
    file: "chat-actions.webp",
    frame: "1440 / 1000",
    label: "Pictoreka — Chat",
    ratio: "16 / 10",
    what: "One full Chat reply: text, pieces in named groups with Your work and References told apart, and the suggested action chips underneath (e.g. create a collection, lay them on a moodboard, view on the Map).",
  },
  "chat-portfolio-session": {
    file: "chat-portfolio-session.webp",
    label: "Pictoreka — Portfolio Builder · Chat assisted",
    ratio: "16 / 10",
    what: "A Chat-assisted portfolio session (desktop): a round of proposed pieces of own work grouped by the role they would play, some kept with ✓, and the «Show me more» / «Create your Portfolio» controls visible.",
  },
} satisfies Record<string, ShotSpec>;
