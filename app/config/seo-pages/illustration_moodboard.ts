import type { SEOPage } from "../seo";

/**
 * /illustration-moodboard/ — the Moodboard (the app's /canvas). MOODBOARD_FAQS
 * is read by the page (FAQ section) and by the FAQPage JSON-LD below, so both
 * say the same.
 *
 * Every claim must match the app today (docs/landing-hechos.md). Not built:
 * exporting a moodboard as an image or PDF, publishing it.
 */

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/illustration-moodboard/`;

export interface PageFaq {
  question: string;
  answer: string;
  link?: { to: string; label: string };
}

export const MOODBOARD_FAQS: PageFaq[] = [
  {
    question: "Is there a moodboard app that works with my own illustrations?",
    answer:
      "Yes. Pictoreka's Moodboard is an infinite board where your own pieces and the references you saved sit side by side. Everything on it comes from your library, already analyzed, so the board can be built from a theme, arranged by likeness and expanded with related pieces, and a chat docked to it can read what you laid out.",
  },
  {
    question: "Does it generate images?",
    answer:
      "No. Pictoreka never draws, generates or edits images. Every piece on a moodboard is one you made or one you saved as a reference, and a reference keeps the artist credit and source link you recorded for it.",
  },
  {
    question: "Can I mix my work and my references on one board?",
    answer:
      "Yes, that's what it's for. Add pieces from the Library, from Search or from a collection, whether they are your work or references. Build from theme also lets you choose where the pieces come from: Your work, References or both.",
  },
  {
    question: "How does Build from theme work?",
    answer:
      "Write a theme, choose how many pieces you want (2 to 60) and whether they come from Your work, References or both. Pictoreka picks the pieces that fit the theme best, keeps only one of each group of near-identical pieces, and lays them out in justified rows. It's a search, not a conversation: no chat is involved.",
  },
  {
    question: "What does Arrange do?",
    answer:
      "It lays out the pieces on the board, or only the ones you selected, in justified rows, with similar pieces placed next to each other. Undo puts everything back if you preferred your own mess.",
  },
  {
    question: "Can the AI split my moodboard into collages?",
    answer:
      "Yes. Ask the moodboard chat to split the board into groups that match in color, into even groups of nine, or by any criterion you describe. Each group gets a name, no piece ends up in two of them, and you can lay the groups out on the board from the reply.",
  },
  {
    question: "How do I tell the chat which pieces I'm asking about?",
    answer:
      "Three nested levels. The whole board is always the context. The focus is the pieces you pick (click them, drag a box) or the ones under the halo. The spotlight singles out specific pieces within or beyond the focus. You mark them on the board, and the chat reads the finest level as the subject of your question.",
  },
  {
    question: "Can I keep the chat inside the board?",
    answer:
      "Yes. With “Moodboard only” on, every search the chat runs stays within the pieces on this board. Off, it can bring in new pieces from your whole library, work and references.",
  },
  {
    question: "Can I export or publish a moodboard?",
    answer:
      "No. A moodboard stays private in your account; you can download the selected pieces or add them to a collection. When a selection of your own work is ready to show, the Portfolio Builder exports to PDF and can publish it.",
    link: { to: "/illustration-portfolio-builder/", label: "See the Portfolio Builder" },
  },
  {
    question: "Is my board saved?",
    answer:
      "Automatically, as you work, with undo and redo. You can keep several moodboards, rename and duplicate them, and take pieces off a board and put them back later.",
  },
  {
    question: "Is the conversation saved with the board?",
    answer:
      "Yes. Each moodboard keeps its own chat, stored with the board rather than in your general chat history. Reopen the board and the conversation about it is still there.",
  },
  {
    question: "What languages does the chat work in?",
    answer:
      "Write in the language you think in: the chat answers in the one you used. The rest of the app is in English.",
  },
];

const page: SEOPage = {
  title: "AI Moodboard for Illustrators — Your Work and References | Pictoreka",
  description:
    "A moodboard built from your own library: mix your illustrations with the references you saved, build a board from a theme, arrange it by likeness and let a chat split it into collages. No generated images.",
  keywords:
    "moodboard app for illustrators, AI moodboard, moodboard from my own artwork, illustration moodboard, reference board for artists, moodboard with references, visual development moodboard, picture book moodboard, infinite canvas for artists, color moodboard, organize art references on a board, PureRef alternative, moodboard maker for illustration, AI collage from references",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Pictoreka Moodboard",
      description:
        "An infinite moodboard for illustrators that mixes their own work with the references they saved, builds boards from a theme, arranges them by likeness, expands any piece with related ones and has a chat docked to the board.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        description: "Welcome pack: 100 analyses and 500 tool credits.",
      },
      creator: {
        "@type": "Organization",
        name: "Pictoreka",
        url: SITE_URL,
      },
      mainEntityOfPage: PAGE_URL,
      featureList: [
        "Infinite board mixing your work and your references",
        "Several moodboards, saved automatically, with undo and redo",
        "Build from theme: 2 to 60 pieces from your work, your references or both, without near-duplicates",
        "Arrange: justified rows with similar pieces together",
        "Related pieces by General, Narrative, Context, Chromatic or Tags",
        "Cluster a selection by similarity",
        "Moodboard chat that reads the board, the focus and the spotlight",
        "Split the board into collages, e.g. by matching color",
        "“Moodboard only” switch to keep the chat inside the board",
        "One conversation per board, kept with it",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MOODBOARD_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Moodboard", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
