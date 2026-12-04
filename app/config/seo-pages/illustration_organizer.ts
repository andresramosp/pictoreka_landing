import type { SEOPage } from "../seo";

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/illustration-organizer/`;

export interface PageFaq {
  question: string;
  answer: string;
  /** Optional internal link shown after the answer on the page. */
  link?: { to: string; label: string };
}

/**
 * FAQ of /illustration-organizer/. Read by the page (FaqSection) and by the
 * FAQPage JSON-LD below, so both say the same. Every claim must match
 * docs/landing-hechos.md.
 */
export const ORGANIZER_FAQS: PageFaq[] = [
  {
    question: "Is Pictoreka a DAM or a file manager?",
    answer:
      "Neither. Pictoreka is an AI library for illustrators: it reads your pieces and gives you ranking, search, a map and reports on top of them. It isn't a backup either—only a reduced copy of each image is uploaded (1,800 px on the long side), enough to analyze it and show it, and your originals stay wherever you keep them.",
  },
  {
    question: "Do I have to reorganize my folders first?",
    answer:
      "No. You upload files or whole folders as they are, and nothing on your drive is moved or renamed. Inside Pictoreka you only decide whether each piece is your work or a reference, and you can move it from one to the other later.",
  },
  {
    question: "How does Pictoreka organize illustration?",
    answer:
      "Each analyzed piece is read for its type (14 kinds, such as spread, cover, comic page, poster, lettering or social post), its finish (Finished, Colour rough, Linework or Sketch), its technique (17, from gouache and watercolor to ink, printmaking and digital paint), its style, framing, background, mood and audience, plus tags, up to five colors, its visible text and the characters in it. Filters, grouping, search and the Map all come from that reading, with no manual tagging.",
  },
  {
    question: "What does Rank by do?",
    answer:
      "It ranks your own work by one criterion, by several at once (averaged), or through a market lens: General, Picture book, Editorial, Covers, Comic, Concept art, or your own Custom weights. Best or worst first. By default pieces are grouped by type and finish, so a sketch never competes with a finished cover; you can turn grouping off, or sort by date or name instead. References are never ranked.",
    link: { to: "/illustration-scoring/", label: "How the scores work" },
  },
  {
    question: "Can I keep my references in the same library?",
    answer:
      "Yes, but apart. Your work and References are two separate tabs of the Library. References are analyzed too, so you can filter, search and compare them, and their scores start hidden: turn them on and references rank among themselves, never against your work. You can credit the artist and keep the link to where you found each one.",
    link: { to: "/reference-library/", label: "See the reference library" },
  },
  {
    question: "What is the Map and how are pieces placed on it?",
    answer:
      "The Map shows your analyzed pieces on a 2D plane where similar pieces sit together. Each piece is turned into a set of numbers that describes it, and UMAP, a dimensionality-reduction technique, lays those out so that neighbors really look alike. You choose what 'alike' means—General, Narrative, Contextual, Chromatic or Technical—show everything, only your work or only references, and let Map Guides name each zone.",
  },
  {
    question: "What does the Report show, and how many pieces do I need?",
    answer:
      "The Report covers only your own work. Scores shows averages, consistency, distribution and how your scores evolve; Technical, the piece types, finishes and techniques you work in; Tags, what your pieces are about, as a treemap. Patterns (Style & motifs, Narrative and Contextual) are read across your work once 100 of your own pieces are analyzed, and any pattern can be saved as a collection.",
  },
  {
    question: "Does Pictoreka find duplicate pieces?",
    answer:
      "Yes. After every upload Pictoreka checks for exact copies and visually similar pieces, and you can run «Check duplicates» yourself. You review each group and decide what to clean up or replace.",
  },
  {
    question: "Which files can I upload, and do I have to analyze everything?",
    answer:
      "JPEG, PNG, WebP, GIF, SVG and PSD, as single files or whole folders. SVG and PSD files are read in your browser and only a reduced copy is uploaded. Uploading is free; you pay to analyze, and you choose which pieces get analyzed and when. The Library shows the pieces that have been analyzed. New accounts get 100 analyses and 500 tool credits to start.",
  },
  {
    question: "Are collections shared with anyone?",
    answer:
      "No. Collections are private working sets: for a client, a series or a book. They're never published. The only thing that ever becomes public in Pictoreka is a portfolio of your own work that you decide to publish, and you can stop sharing it at any time.",
  },
];

const page: SEOPage = {
  title: "AI Illustration Organizer — Rank, Map & Search | Pictoreka",
  description:
    "Organize your illustration archive with AI: your work and references apart, ranked by 8 criteria, grouped by piece type and finish, mapped by similarity. Runs in the browser.",
  keywords:
    "AI illustration organizer, illustration organizer, organize illustrations, illustration library app, artwork organizer, art organizer app, organize digital art files, illustration archive, illustration management software, art library for illustrators, rank illustrations, sort artwork by quality, organize sketches and finals, find duplicate artwork, illustration catalog, illustration style map, illustration portfolio organizer, Adobe Bridge alternative for illustrators, Eagle app alternative, web based art organizer, organize art on Windows and Mac, illustration report",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Pictoreka AI Illustration Organizer",
      url: PAGE_URL,
      description:
        "AI library for illustrators that runs in the browser. Keeps your own work apart from the references you collect, analyzes every piece (type, finish, technique, style, palette, visible text, characters), ranks your work on 8 criteria through six market lenses, groups it by piece type and finish, maps it by similarity and reports on its patterns.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Windows, macOS, Linux (web browser)",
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
      featureList: [
        "Separate libraries for your work and your references",
        "Automatic analysis: piece type, finish, technique, style, palette, tags, visible text and characters",
        "Rank by 8 criteria or six market lenses, grouped by piece type and finish",
        "Filters by visual aspects, scores, file and quick tags",
        "Piece page with scores by lens, analysis, tags, notes and similar pieces",
        "Nested collections that mix work and references",
        "Duplicate check after every upload",
        "2D map by General, Narrative, Contextual, Chromatic or Technical similarity",
        "Report with scores, techniques, tags and patterns of your work",
        "Runs in the browser on Windows, macOS and Linux",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ORGANIZER_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "AI Illustration Organizer", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
