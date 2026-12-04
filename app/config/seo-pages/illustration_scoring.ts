import type { SEOPage } from "../seo";

/**
 * Scoring & ranking page (/illustration-scoring/). The FAQ lives here so the
 * page (pages/illustration-scoring.vue) and the FAQPage JSON-LD say the same.
 * Every claim must match the app today (docs/landing-hechos.md); lens weights
 * are provisional, so they're only described, never given as numbers.
 */

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/illustration-scoring/`;

export interface PageFaq {
  question: string;
  answer: string;
}

export const SCORING_FAQS: PageFaq[] = [
  {
    question: "Can AI really judge an illustration?",
    answer:
      "It can judge it consistently, and that's what makes the scores useful. An AI vision model reads each piece of your work and scores it from 1 to 10 against a written definition of each criterion, the same definitions for every piece. That puts your whole archive on one scale: you see what you're strongest at, which pieces carry a market, and which ones to put forward for a portfolio or a pitch. What to send is still your call.",
  },
  {
    question: "Will a sketch be marked down for not being finished?",
    answer:
      "No. Craft is judged within the style you chose and for the stage the piece is at: a sketch is judged as a sketch. Rankings also group pieces by type and finish—Spread · Finished, Cover · Colour rough, Character study · Sketch—so a sketch never competes with a finished cover. You can turn grouping off to see one list.",
  },
  {
    question: "What if a piece doesn't tell a story or make a joke?",
    answer:
      "Then those criteria don't count for it. Story, Concept and Humor only add to a piece's overall score when the piece has them, so a quiet pattern or a character study is never marked down for what it doesn't try to do. Readability counts whenever a lens gives it weight.",
  },
  {
    question: "What are the market lenses?",
    answer:
      "A lens is a way of weighing the eight scores for a market. There are six: General (only the four fundamentals), Picture book, Editorial, Covers, Comic and Concept art. Each one shifts the weight of the fundamentals and adds the bonus criteria that matter there—Story for picture books and comics, Concept and Readability for editorial and covers. We keep refining the built-in weights. You can also set your own weights with Custom and save up to 20 presets.",
  },
  {
    question: "Can I rank by a single criterion?",
    answer:
      "Yes. Rank by one criterion, by several (Pictoreka ranks by their average) or by a lens, best first or worst first. You can also filter your work by score on any criterion.",
  },
  {
    question: "Are my references ranked too?",
    answer:
      "Not with your work. References go through the same analysis so you can search them, compare them and see them on the Map. Their scores start hidden; turn them on and references are ranked among themselves, never against your own work.",
  },
  {
    question: "Do scores change when I switch lens?",
    answer:
      "The scores themselves don't: they're stored with the analysis of each piece. A lens or a custom set of weights only changes how they're combined into an overall score, so switching re-ranks your work without analyzing anything again.",
  },
  {
    question: "Is scoring included?",
    answer:
      "Yes. Every piece of your work you analyze gets its scores as part of the analysis, and ranking, re-ranking and switching lenses cost nothing extra.",
  },
];

const page: SEOPage = {
  title: "AI Illustration Scoring & Ranking: Find Your Best Pieces | Pictoreka",
  description:
    "Score your own illustrations on Craft, Composition, Aesthetics and Originality, plus Story, Concept, Humor and Readability. Rank them for picture books, editorial, covers, comics or concept art.",
  keywords:
    "AI illustration scoring, rate my illustration, rate my art AI, rank my illustrations, best illustrations for portfolio, illustration portfolio selection, choose illustrations for portfolio, picture book portfolio, editorial illustration portfolio, cover illustration portfolio, comic portfolio, concept art portfolio, illustration feedback AI, illustration quality score, compare my illustrations, illustration ranking tool",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Pictoreka Scoring & Ranking",
      description:
        "Scores each piece of your own illustration work from 1 to 10 on eight criteria and ranks it through six market lenses or your own weights. References are never scored.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      creator: {
        "@type": "Organization",
        name: "Pictoreka",
        url: SITE_URL,
      },
      featureList: [
        "Four fundamentals: Craft, Composition, Aesthetics, Originality",
        "Four bonus criteria: Story, Concept, Humor, Readability",
        "Scores from 1 to 10; absent Story, Concept or Humor never count against a piece",
        "Six market lenses: General, Picture book, Editorial, Covers, Comic, Concept art",
        "Custom weights with up to 20 saved presets",
        "Rank by criteria or by lens, best or worst first",
        "Rankings grouped by piece type and finish",
        "Your work ranked on its own; reference scores hidden unless you turn them on",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SCORING_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Scoring & Ranking", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
