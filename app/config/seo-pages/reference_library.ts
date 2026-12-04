import type { SEOPage } from "../seo";
import type { PageFaq } from "./illustration_organizer";

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/reference-library/`;

/**
 * FAQ of /reference-library/. Read by the page (FaqSection) and by the
 * FAQPage JSON-LD below, so both say the same. Every claim must match
 * docs/landing-hechos.md.
 */
export const REFERENCE_FAQS: PageFaq[] = [
  {
    question: "What is a reference library in Pictoreka?",
    answer:
      "It's the half of your Library that holds the images by other artists you collect to study and draw inspiration from. References live in their own tab, apart from your work, and each one is analyzed—piece type, finish, technique, style, palette, visible text, characters and tags—so you can find it again by describing it.",
  },
  {
    question: "How is Pictoreka different from PureRef, Eagle, Pinterest or Milanote?",
    answer:
      "Those tools are built to collect images and lay them out. Pictoreka is built to find them again, years later: every reference is analyzed, credited and searchable by description, sits next to the pieces of yours it resembles, and never gets mixed into your own work. And when you want references and your own pieces on one board, it has moodboards too.",
  },
  {
    question: "Are my references ranked like my work?",
    answer:
      "No. References go through the same analysis as your work, so they can be searched, filtered and compared, but their scores never appear—not in the Library, in search or on the Map—and there's no Rank by or score filter for them. Only your own work is scored and ranked.",
  },
  {
    question: "Can I credit the artist of a reference?",
    answer:
      "Yes. Each reference's page has a «Source and credit» block where you add the artist's name and the link where you found it. Both stay with the reference, so you always know whose work it is and where it came from.",
  },
  {
    question: "Can I search only my references?",
    answer:
      "Yes. Every search has a scope—Everything, Your work or References—and the three modes (Broad, Adaptive and Precise) work the same on all of them. You can also search by tags, including or excluding them, and use «Find similar» from any result.",
    link: { to: "/illustration-search/", label: "How search works" },
  },
  {
    question: "How do I add references?",
    answer:
      "Upload files or whole folders in Import and mark them as References. JPEG, PNG, WebP, GIF, SVG and PSD are supported; only a reduced copy is uploaded, and duplicates are checked right after. References appear in the Library once they've been analyzed.",
  },
  {
    question: "Do I have to analyze every reference?",
    answer:
      "No. Uploading is free and you pay to analyze, so you can upload a whole reference folder and analyze only the images you'll want to find again: the anatomy studies, the light you keep coming back to, the artists you learn from. The rest can wait.",
  },
  {
    question: "Can a reference become part of my work, or the other way round?",
    answer:
      "Yes. Any piece can be moved between Your work and References at any time.",
  },
  {
    question: "Where else do references show up?",
    answer:
      "On the Map, among your pieces, each with a dot so you can tell them apart. On every piece page, in their own group of similar pieces. In moodboards and collections, which can mix work and references. And in the Chat, which you can point at everything, only your work or only your references.",
  },
  {
    question: "Will my references ever be public?",
    answer:
      "No. Portfolios only take your own work, and collections and moodboards are never published. Your images are never shared or sold, and they're never used to train AI.",
  },
];

const page: SEOPage = {
  title: "Reference Library for Illustrators & Artists | Pictoreka",
  description:
    "Keep the references you collect apart from your own work. Pictoreka analyzes each one so you can find it by describing it and credit its artist. Its scores stay hidden unless you turn them on.",
  keywords:
    "reference library for illustrators, art reference organizer, reference manager for artists, organize art references, illustration reference library, reference image manager, image reference manager for artists, search references by description, find art references, reference board for illustrators, inspiration library for artists, credit artist references, PureRef alternative, Eagle app alternative, Pinterest alternative for artists, Milanote alternative for illustrators, AI reference organizer",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Pictoreka Reference Library",
      url: PAGE_URL,
      description:
        "Reference library for illustrators that runs in the browser. Keeps the images you collect from other artists apart from your own work, analyzes each one so it can be found by description, compared with your pieces and placed on a map, stores the artist credit and source link, and never shows reference scores.",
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
        "References kept in their own library, apart from your work",
        "Automatic analysis: piece type, finish, technique, style, palette, tags, visible text and characters",
        "Natural-language search scoped to Everything, Your work or References",
        "Similar pieces across your work and your references, in separate groups",
        "Artist credit and source link on every reference",
        "References on the 2D map, marked with a dot",
        "Moodboards and collections that mix work and references",
        "Reference scores hidden by default, and never ranked against your work",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: REFERENCE_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Reference Library", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
