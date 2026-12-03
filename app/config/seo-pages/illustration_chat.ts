import type { SEOPage } from "../seo";

/**
 * /illustration-chat/ — the Chat. CHAT_FAQS is read by the page (FAQ section)
 * and by the FAQPage JSON-LD below, so both say the same.
 *
 * Every claim must match the app today (docs/landing-hechos.md). The Chat's
 * tools are in pictoreka_api/app/services/chatlab/agent_tools_service.ts.
 */

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/illustration-chat/`;

export interface PageFaq {
  question: string;
  answer: string;
  link?: { to: string; label: string };
}

export const CHAT_FAQS: PageFaq[] = [
  {
    question: "What is the Pictoreka Chat?",
    answer:
      "It's an AI assistant that works on your own library: the pieces you made and the references you saved. You ask in plain language and it answers with a short text and the pieces it's talking about, grouped and named. It can search by description, read the analysis of any piece, rank your work through a market lens, look at your body of work as a whole, and go through your collections and portfolios.",
  },
  {
    question: "Does it know which pieces are mine and which are references?",
    answer:
      "Always. Every piece in Pictoreka is either your work or a reference, and the Chat is told which one each piece is. It labels them in its answers and never presents another artist's image as yours. When you ask for your best or strongest pieces, it ranks your own work. You can also limit a conversation with “Talking about”: everything, only your work, or only your references.",
  },
  {
    question: "What's the difference between Scout, Curator and Curator High?",
    answer:
      "They are the three modes of the Chat. Scout is the quick one and spends fewer credits, good for a first sweep. Curator is the default balance for curation and analysis. Curator High spends more time on aesthetic judgment and costs considerably more; keep it for the questions where the reasoning matters most.",
  },
  {
    question: "How is it different from Search?",
    answer:
      "Search finds pieces that match a description. The Chat decides what to look for, can run several searches and combine them with filters, reads the results and tells you what it found and why: which pieces fit a brief, what a set has in common, which one is the strongest. Use Search to browse; use the Chat when the question needs an opinion or a selection.",
    link: { to: "/illustration-search/", label: "See how Search works" },
  },
  {
    question: "Does it look at the pieces, or only at their data?",
    answer:
      "Both. It works from each piece's analysis (piece type, finish, technique, style, story, context, tags, palette, visible text and, for your own work, the scores), and it looks at the thumbnails of the pieces it is about to show you before it writes the answer.",
  },
  {
    question: "Can it change my library?",
    answer:
      "Not on its own. Under each answer it suggests a few actions, and nothing happens until you click one: create a collection from the pieces it showed, add them to an existing collection, lay them out on a new moodboard, or open a piece on the Map. It cannot delete anything, and it never draws, generates or edits images.",
  },
  {
    question: "Can it tell me how my work has changed over time?",
    answer:
      "It can sample your work period by period and compare the scores across time. It places each piece by the year you set on it, or else by the date you uploaded it, and it says so: if most pieces have no year, the timeline shows when they entered Pictoreka, not when you made them.",
  },
  {
    question: "What does it need to give useful answers?",
    answer:
      "Analyzed pieces: the Chat only sees what has been analyzed. Questions about one piece or a small set work from the start. Questions about your style, your recurring subjects or your progress need a body of work behind them, so they get better as more of your work is analyzed.",
  },
  {
    question: "What languages does it speak?",
    answer:
      "It replies in the language you write in. The rest of the app is in English.",
  },
  {
    question: "Does it remember previous conversations?",
    answer:
      "Every conversation is saved and you can go back to it, together with the pieces you kept in its basket. Each conversation is independent, though: the Chat doesn't carry what you said in one into another.",
  },
  {
    question: "What does it cost?",
    answer:
      "The Chat spends tool credits on each answer, more or fewer depending on the mode. Every new account gets a free welcome pack of 100 analyses and 500 tool credits. Uploading is free; you pay to analyze.",
  },
  {
    question: "Is my work private?",
    answer:
      "Yes. The Chat only reads your own library. Pictoreka keeps a reduced copy of each image for the analysis, never the original, and your images are never used to train AI, never shared and never sold.",
    link: { to: "/privacy/", label: "Read the privacy and image policy" },
  },
];

const page: SEOPage = {
  title: "Chat with Your Illustrations and References — AI Assistant | Pictoreka",
  description:
    "An AI assistant for illustrators that reads your own library: ask for pieces by description, the strongest work for a brief, or what your references have in common. It always tells your work from your references.",
  keywords:
    "AI assistant for illustrators, chat with my illustrations, ask AI about my artwork, ChatGPT for my art library, AI art curation, find my best illustrations, illustration portfolio feedback AI, search art references by description, AI for picture book illustrators, AI art library assistant, organize art references with AI, illustration curation tool",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Pictoreka Chat",
      description:
        "AI assistant for illustrators that works on their own library of work and references: search by description, lens-aware ranking of their own work, piece analysis, body-of-work insights, collections and portfolios, with actions the user confirms.",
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
        "Natural-language search across your work and your references",
        "Ranking of your own work through six market lenses",
        "Every piece labeled as your work or a reference",
        "“Talking about”: everything, your work or your references",
        "Three modes: Scout, Curator and Curator High",
        "Insights on your body of work: scores, descriptors, recurring patterns and subjects",
        "Reads your collections and portfolios",
        "Answers grouped into named selections, with a basket to keep pieces",
        "Suggested actions: create a collection, add to a collection, lay pieces on a moodboard, open a piece on the Map",
        "Replies in the language you write in",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: CHAT_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Chat", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
