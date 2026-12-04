import type { SEOPage } from "../seo";

/**
 * AI Search page (/illustration-search/). The FAQ lives here so the page
 * (pages/illustration-search.vue) and the FAQPage JSON-LD say the same.
 * Every claim must match the app today (docs/landing-hechos.md).
 */

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/illustration-search/`;

export interface PageFaq {
  question: string;
  answer: string;
}

export const SEARCH_FAQS: PageFaq[] = [
  {
    question: "What is AI search for illustrators?",
    answer:
      "It lets you find a piece by describing it instead of remembering its file name or folder. Pictoreka analyzes each piece you choose—what happens in it, its mood, technique, finish, palette, the text written in it—so a sentence like 'a fox reading under a lamp, gouache' finds it. It searches your own archive: the work you make and the references you collect, not images on the web.",
  },
  {
    question: "Does Pictoreka search the internet, Pinterest or stock sites?",
    answer:
      "No. Pictoreka only searches the pieces you've uploaded to your account: your work and your references. It never searches the web, social networks or stock libraries.",
  },
  {
    question: "Do I need to tag my pieces first?",
    answer:
      "No. The analysis describes and tags each piece for you. Search reads what the analysis found, so it covers the pieces you've analyzed: uploading is free, and you choose which pieces to analyze. If you prefer keywords, tag search uses those same tags, with tags to include and tags to exclude.",
  },
  {
    question: "Can I search only my work, or only my references?",
    answer:
      "Yes. Every search has a scope: Everything, Your work or References. When you search everything, each result says whether it's yours or a reference. Reference scores stay hidden unless you turn them on in your settings.",
  },
  {
    question: "What's the difference between Broad, Adaptive and Precise?",
    answer:
      "Broad is fast and associative: best for moods, color, composition and overall style, when you're exploring. Adaptive is for looser ideas, metaphors and cultural references: your query is enriched with the nuances and related concepts it implies. Precise is slower and stricter: a reasoning step checks each candidate against the conditions in your description, which suits concrete subjects and details.",
  },
  {
    question: "Why do some results have more stars than others?",
    answer:
      "Stars show how well a piece matches your search, from one to three. You can set a minimum rating to hide weaker matches. Each result also shows the tags or the passage of its analysis that matched, and 'Understood as' chips above the results show how Pictoreka read your query.",
  },
  {
    question: "Can it find the text written in a piece?",
    answer:
      "Partly. The analysis transcribes the text you can read in a piece—titles, lettering, speech balloons, signs in a scene—and search finds it through the tags it produces. There's no exact-phrase search. To browse every text you've lettered, use Characters & texts.",
  },
  {
    question: "Can I use a piece as the starting point?",
    answer:
      "Yes. 'Find similar' opens a piece's similar pieces, by General, Narrative, Context or Chromatic similarity, with your work and your references kept apart.",
  },
  {
    question: "What does search cost?",
    answer:
      "Search uses tool credits, and every day also comes with a few free searches: more in Broad and Adaptive than in Precise, which does more work. Search only reaches analyzed pieces, and analysis is what you pay for; uploading is free.",
  },
  {
    question: "Are my pieces private?",
    answer:
      "Yes. Only you can search your library, and your pieces never turn up in anyone else's results. Pictoreka keeps a reduced copy of each piece (1,800 px on the long side), never the original, and never uses your images to train AI.",
  },
];

const page: SEOPage = {
  title: "AI Search for Illustrators: Find Any Piece by Describing It | Pictoreka",
  description:
    "Search your illustration work and your references by describing them. Broad, Adaptive and Precise modes, tag search, and similar pieces. No tagging or folders needed.",
  keywords:
    "AI search for illustrators, search illustrations by description, find illustration by describing it, illustration reference search, search art references, search my illustrations, natural language image search for artists, semantic search illustration library, reference manager search, find similar illustrations, search references by mood, search references by technique, illustration archive search, art library search, Eagle alternative for illustrators, PureRef alternative search, search picture book spreads, find art references without tags",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Pictoreka AI Search",
      description:
        "Find any piece in your illustration archive—your own work or the references you collect—by describing it in plain English. No tagging required.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      creator: {
        "@type": "Organization",
        name: "Pictoreka",
        url: SITE_URL,
      },
      featureList: [
        "Natural language search over your work, your references or both",
        "Three search modes: Broad, Adaptive and Precise",
        "Tag search with tags to include and to exclude",
        "'Understood as' chips show how the query was read",
        "Match stars and matched tags for each result",
        "Find similar pieces by General, Narrative, Context or Chromatic similarity",
        "Visible text in a piece found through its tags",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SEARCH_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "AI Search", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
