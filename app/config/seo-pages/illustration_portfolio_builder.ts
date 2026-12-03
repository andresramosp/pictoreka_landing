import type { SEOPage } from "../seo";

/**
 * /illustration-portfolio-builder/. The FAQ is shown on the page and sent as
 * FAQPage JSON-LD from this one array, so both always say the same.
 * Every claim must match the app today (docs/landing-hechos.md).
 */

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/illustration-portfolio-builder/`;

export interface PageFaq {
  question: string;
  answer: string;
}

export const PORTFOLIO_FAQS: PageFaq[] = [
  {
    question: "What goes into a portfolio: my work, my references, or both?",
    answer:
      "Only your work. Portfolios are built from the pieces you made, never from the references you collect: references aren't offered when you add pieces, the AI never picks them, and the public pages only ever show your own work.",
  },
  {
    question: "What are the three ways to make a portfolio?",
    answer:
      "Manual: name it and pick every piece yourself; it's free. Chat assisted (on desktop): describe the direction and curate in conversation, ticking the pieces that earn their place; the selection becomes the portfolio. AI assisted: a short wizard (name and theme, size, filters, weights, coherence) after which Pictoreka evaluates your work and builds the selection. Chat and AI assisted use credits.",
  },
  {
    question: "How many pieces can an AI assisted portfolio have?",
    answer:
      "Between 10 and 40, in steps of 5. The builder evaluates more candidates than you asked for, removes near-duplicates and the weakest or most redundant pieces, and lands on the exact size you chose.",
  },
  {
    question: "How much analyzed work do I need?",
    answer:
      "The AI assisted builder needs about seven analyzed pieces of your work for every piece in the portfolio: around 70 for a portfolio of 10, 140 for 20, 280 for 40. The wizard checks it as you choose the size and again after your filters, and tells you when there aren't enough. Manual portfolios have no such minimum.",
  },
  {
    question: "What do the lenses and weights do?",
    answer:
      "They decide what “best” means for this portfolio. Pick one of the six market lenses (General, Picture book, Editorial, Covers, Comic, Concept art), each of which weighs Craft, Composition, Aesthetics, Originality, Story, Concept, Humor and Readability differently, or choose Custom and set each weight yourself.",
  },
  {
    question: "What do the five coherence modes do?",
    answer:
      "They decide how the selection holds together. Flexible selects on quality alone. Visual favors pieces with a similar visual style. Chromatic groups by color palette. Narrative looks for pieces that tell a story. Heterogeneous maximizes variety. The theme you write in the first step is a soft bias, not a filter: to restrict the pool, use collections, upload dates or visual aspects in the Filters step.",
  },
  {
    question: "Does it cost credits?",
    answer:
      "AI assisted and Chat assisted portfolios use credits; Manual portfolios are free. Before an AI assisted build starts, the wizard shows the estimated cost, which depends on the size and the coherence mode. New accounts get 500 tool credits with the welcome pack.",
  },
  {
    question: "Can I change the selection and the order?",
    answer:
      "Yes. Drag pieces to reorder them, remove the ones that don't belong (with undo), add others from your work, and set the grid from 1 to 6 columns with the gap you like. Save keeps the order and the layout. From an AI assisted portfolio you can also run Build Variant: the same settings, a new portfolio to compare.",
  },
  {
    question: "Can I export a portfolio?",
    answer: "Yes: as a PDF, as JPEG images, or as a ZIP with the pieces.",
  },
  {
    question: "How does publishing work?",
    answer:
      "Click Share. The first time, you choose a username; the portfolio then gets a public link under it (/your-name/portfolio-name), and /your-name opens your published portfolios with a menu to move between them. Visitors see the grid as you arranged it, open any piece in a lightbox, and find a small “Made with Pictoreka” at the bottom. Stop sharing takes it down whenever you want.",
  },
  {
    question: "Is Pictoreka a portfolio website builder?",
    answer:
      "Not really. Its job is choosing and arranging the pieces. The public page is a clean place to send a link to: your name, your portfolios and the grid, nothing to design. If you already have a site or a portfolio platform, export the selection and take it there.",
  },
];

const page: SEOPage = {
  title: "Illustration Portfolio Builder with AI | Pictoreka",
  description:
    "Build an illustration portfolio from your own work: by hand, with the Chat, or with an AI wizard that picks your strongest pieces for a market lens. Arrange it, export it as PDF or publish it.",
  keywords:
    "illustration portfolio builder, illustrator portfolio maker, AI portfolio builder for illustrators, how to choose pieces for an illustration portfolio, picture book portfolio, children's book illustration portfolio, editorial illustration portfolio, illustration agency submission, comic portfolio samples, concept art portfolio, illustration portfolio PDF, online illustration portfolio, curate illustration portfolio, best illustrations for portfolio",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Pictoreka Portfolio Builder",
      description:
        "Portfolio builder for illustrators. Makes portfolios from your own work by hand, in conversation with the Chat, or with an AI wizard that selects 10 to 40 pieces through a market lens and a coherence mode; arranges them in a justified grid, exports them as PDF, JPEG or ZIP, and publishes them on a public page under your username.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Windows, macOS, Linux (web browser)",
      url: PAGE_URL,
      creator: {
        "@type": "Organization",
        name: "Pictoreka",
        url: SITE_URL,
      },
      featureList: [
        "Portfolios built from your own work only, never from references",
        "Manual, Chat assisted and AI assisted portfolios",
        "AI assisted portfolios of 10 to 40 pieces",
        "Six market lenses (General, Picture book, Editorial, Covers, Comic, Concept art) or custom weights",
        "Five coherence modes: Flexible, Visual, Chromatic, Narrative, Heterogeneous",
        "Filters by visual aspects, upload dates and collections",
        "Near-duplicates left out of the selection",
        "Credit estimate before each build",
        "Build Variant with the same settings",
        "Justified grid from 1 to 6 columns, drag to reorder",
        "Export as PDF, JPEG or ZIP",
        "Public portfolio pages under your username, with a lightbox",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: PORTFOLIO_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Illustration Portfolio Builder", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
