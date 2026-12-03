import type { SEOPage } from "../seo";

/**
 * /characters-and-texts/. The FAQ is shown on the page and sent as FAQPage
 * JSON-LD from this one array, so both always say the same.
 * Character recognition is real but its thresholds aren't calibrated yet:
 * describe what it does, never promise accuracy (docs/landing-hechos.md).
 */

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/characters-and-texts/`;

export interface PageFaq {
  question: string;
  answer: string;
}

export const CHARACTERS_FAQS: PageFaq[] = [
  {
    question: "How does Pictoreka find my characters?",
    answer:
      "When a piece is analyzed, Pictoreka notes up to eight figures in it (people, animals, creatures), each with its place in the image and a short description of what doesn't change from one piece to the next: species, age, hair, clothes and their colors, accessories. It then compares each figure with the figures in your other pieces, by how the crop looks and by its description, and groups the ones that are close enough into a character.",
  },
  {
    question: "Will it recognize my character in every piece?",
    answer:
      "Not always, and it doesn't decide for you. A character may be split into two groups, miss an appearance, or pick up a figure that isn't it. That's why every group can be named, merged, ungrouped and corrected, and why close calls come as “Could this be…?” suggestions rather than being added on their own. Your corrections are kept when new pieces are grouped.",
  },
  {
    question: "Why aren't two figures from the same piece grouped together?",
    answer:
      "Because a crowd, a row of riders or a page of fashion figures would otherwise turn into one “character”. Figures that share a piece are never grouped automatically; when they look alike, as on a character sheet, they're offered as suggestions and you decide.",
  },
  {
    question: "Which pieces does it work on?",
    answer:
      "Pieces analyzed with the current analysis, in Your work and in References alike. Pieces analyzed before characters and texts joined the analysis don't show them yet. You can filter both galleries to All, Your work or References.",
  },
  {
    question: "What texts does it read?",
    answer:
      "Any words that can be read in a piece: titles, lettering, captions, quotes, speech balloons, credits, or a sign or book spine inside the scene. Each block is transcribed with its role (Headline, Subheading, Quote, Body, Small print, In the scene) and its language.",
  },
  {
    question: "Can I check that a title or a name is lettered the same everywhere?",
    answer:
      "That's what the Texts gallery is for. Identical texts, and texts that are nearly identical, are gathered into one card; open it to see every piece the words appear in, and “Also read as” lists the other spellings that were joined to it. You can filter by words, by role and by language.",
  },
  {
    question: "Can I search for a character or a text?",
    answer:
      "The global search finds your characters by name or by the description of the figure. Texts aren't searched as exact phrases; the words read in a piece become part of its tags, so they help Search find it, and in the Texts gallery you can find any words directly.",
  },
  {
    question: "Does it cost anything extra?",
    answer:
      "No. Reading texts and figures is part of the analysis of each piece, and grouping characters, naming them and browsing both galleries don't use credits.",
  },
];

const page: SEOPage = {
  title: "Characters & Texts: Character Continuity for Illustrators | Pictoreka",
  description:
    "Find every appearance of a character across your illustrations and every word lettered in them. Recurring characters are grouped automatically for you to name and correct; titles, captions and lettering are read and gathered.",
  keywords:
    "character consistency illustration, character continuity picture book, find every appearance of a character, recurring character tracker, comic character continuity, organize character illustrations, character reference sheet organizer, lettering check illustration, find text in illustrations, comic lettering consistency, picture book text check, illustration text recognition, illustrator character library",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Characters & texts — Pictoreka",
      url: PAGE_URL,
      description:
        "Characters & texts gathers the figures and the words in an illustrator's pieces. Recurring characters are grouped across pieces automatically and can be named, merged, ungrouped and corrected, with one page per character; the texts read in the pieces (lettering, captions, titles) are grouped when they are identical or nearly identical, and can be filtered by words, role and language.",
      isPartOf: { "@type": "WebSite", name: "Pictoreka", url: SITE_URL },
      about: {
        "@type": "WebApplication",
        name: "Pictoreka",
        url: SITE_URL,
        applicationCategory: "DesignApplication",
        operatingSystem: "Windows, macOS, Linux (web browser)",
        featureList: [
          "Recurring characters grouped across pieces automatically",
          "Name, merge and ungroup characters; add or take out appearances",
          "“Could this be…?” suggestions to accept or turn down",
          "One page per character with every piece it appears in",
          "Texts read from the pieces with their role and language",
          "Identical and near-identical texts grouped, with “Also read as”",
          "Global search that finds characters",
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: CHARACTERS_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Characters & texts", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
