import type { SEOPage } from "../seo";

/**
 * /interactive-illustration-gallery/: the Map published read-only (Photoreka's
 * /interactive_photo_gallery/). The product is pictoreka_web MapShareDialog /
 * PublicAtlas / PublicEmbedView and pictoreka_api PublicAtlasController: check
 * there before changing a claim. Only the owner's work is published; references
 * never leave the app.
 *
 * The FAQ is shown on the page and sent as FAQPage JSON-LD from this one array,
 * so both always say the same. Every claim must match the app today
 * (docs/landing-hechos.md).
 */

const SITE_URL = "https://www.pictoreka.com";
const PAGE_URL = `${SITE_URL}/interactive-illustration-gallery/`;

/** The live map, published from the demo account (username "pictodemo"). */
export const GALLERY_DEMO_URL = "https://app.pictoreka.com/pictodemo/map";

export interface PageFaq {
  question: string;
  answer: string;
}

/** The five clustering types a visitor can switch between (use2DPhotos chunks). */
export const GALLERY_READINGS = [
  {
    key: "general",
    name: "General",
    kicker: "What looks alike",
    description:
      "The overall look of each piece: subject, composition and style together. The closest reading to spreading your prints on a big table.",
  },
  {
    key: "story",
    name: "Narrative",
    kicker: "What's happening",
    description:
      "The story inside the piece. Quiet moments, chases, conversations and jokes find their kind, whatever the commission or the year.",
  },
  {
    key: "context",
    name: "Contextual",
    kicker: "Where it unfolds",
    description:
      "The world each piece is set in: forests, kitchens, cities, seas. Pieces from different books and briefs meet because they share a place.",
  },
  {
    key: "color_histogram",
    name: "Chromatic",
    kicker: "Colour",
    description:
      "The palette of each piece. Your muted greens, your warm nights and your black-and-white work each gather in their own region.",
  },
  {
    key: "visual_aspects",
    name: "Technical",
    kicker: "How it was made",
    description:
      "Type of piece, finish, technique and style. Finished covers, colour roughs and ink sketches sort themselves: a reading for art directors.",
  },
];

export const GALLERY_FAQS: PageFaq[] = [
  {
    question: "What goes on the shared map: my work, my references, or both?",
    answer:
      "Only your work. References never leave your account: even if your own Map shows everything, the published copy holds just the pieces you made.",
  },
  {
    question: "Do people need an account to see my map?",
    answer:
      "No. Anyone with the link can open it in a browser, on a computer or a phone, without signing up or installing anything.",
  },
  {
    question: "What can visitors do on a shared map?",
    answer:
      "They can pan and zoom, switch between the five clustering types (General, Narrative, Contextual, Chromatic and Technical) and watch the pieces rearrange, follow the guides and patterns, and open any piece to see it larger with its title. They can't search, filter, or see your scores, notes or collections.",
  },
  {
    question: "Can I embed it on my website?",
    answer:
      "Yes. Once the map is published, Pictoreka gives you an embed code: a standard iframe you can paste into Squarespace, WordPress, Wix, Webflow or any page that accepts HTML. The map fills the frame and refits when it changes size, and a small label shows its title and your name.",
  },
  {
    question: "Does the map update when I add new pieces?",
    answer:
      "Not on its own. A shared map is a copy of your Map at the moment you publish it, so nothing new appears until you decide. When you're ready, press Update with current map: the link and any embeds stay the same.",
  },
  {
    question: "Can visitors download my pieces?",
    answer:
      "There's no download button. Pictoreka only keeps a copy of each piece reduced to 1800 px on the long side, never your original files, so that's the largest a visitor can see. Still, anything shown on a public web page can be saved by a determined visitor: publish what you're happy to show.",
  },
  {
    question: "Is my work used to train AI?",
    answer:
      "No. Pictoreka reads your pieces to organize them and lay out the map; it never generates images and never trains on your work. Publishing the map doesn't change that.",
  },
  {
    question: "How is it different from a portfolio?",
    answer:
      "A portfolio is your 10 to 40 strongest pieces in a fixed order, chosen for one brief. The map is the whole body of work around them, organized by what the pieces are. They work together: your published portfolios and your map live side by side on your public page.",
  },
  {
    question: "Can I stop sharing it?",
    answer:
      "Yes, at any time. Stop sharing takes the map offline, and the link and every embed stop showing it. You can publish it again later.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Publishing and updating the map uses no credits. The map is built from your analyzed pieces, and analysis is the only part you pay for, as everywhere in Pictoreka.",
  },
];

const page: SEOPage = {
  title: "Interactive Illustration Gallery You Can Share & Embed | Pictoreka",
  description:
    "Turn your whole body of illustration into an interactive map organized by what's in each piece. Share a link or embed it on your website. Only your work, nothing to arrange by hand.",
  keywords:
    "interactive illustration gallery, interactive art gallery for website, embed art gallery on website, embed illustration portfolio, illustration gallery embed code, interactive art portfolio, share illustration archive, show body of work online, illustrator website gallery, comic artist portfolio website, concept art gallery online, art organized by visual similarity, visual map of artwork, explore artwork collection, shareable art map",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Pictoreka shared map",
      alternateName: "Interactive illustration gallery",
      description:
        "Publish your body of work as an interactive map where every piece sits next to the ones it resembles. Visitors explore it without an account, switch between five clustering types and open any piece. Share it as a link or embed it on a website. Only the artist's own work is published, never references.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      creator: {
        "@type": "Organization",
        name: "Pictoreka",
        url: SITE_URL,
      },
      featureList: [
        "Your whole body of work as one interactive map",
        "Five clustering types: General, Narrative, Contextual, Chromatic, Technical",
        "Guides and patterns that label each area of the map",
        "Shareable link, no account needed to view",
        "Embed code for any website",
        "A copy that updates only when the owner decides",
        "Only your own work is published, never references",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: GALLERY_FAQS.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Interactive Illustration Gallery", item: PAGE_URL },
      ],
    },
  ],
};

export default page;
