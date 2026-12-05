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
    kicker: "Overall resemblance",
    description:
      "Subject, composition and style weighed together. Your recurring characters and the style you're known for tend to form their own islands here, which makes it the best first view for most visitors.",
  },
  {
    key: "story",
    name: "Narrative",
    kicker: "The scene being told",
    description:
      "Groups pieces by what is going on in them: a farewell at a station, a pursuit across rooftops, a quiet breakfast. A spot for a magazine can end up beside a spread from a book drawn years apart.",
  },
  {
    key: "context",
    name: "Contextual",
    kicker: "The setting",
    description:
      "Groups by the world a piece is set in. Interiors, coastlines, spaceships and market streets each pull in work from unrelated commissions, which is how environment range becomes visible.",
  },
  {
    key: "color_histogram",
    name: "Chromatic",
    kicker: "Palette",
    description:
      "Groups by the colours on the page. Limited two-colour jobs, saturated covers and monochrome comic pages split apart, and a colourist can see which palettes you reach for.",
  },
  {
    key: "visual_aspects",
    name: "Technical",
    kicker: "Finish and technique",
    description:
      "Groups by kind of piece, finish, technique and style. Sketches, linework, colour roughs and finished art tend to separate, and so do comic pages, covers and lettering: the view a studio uses to read your process.",
  },
];

export const GALLERY_FAQS: PageFaq[] = [
  {
    question: "Will my reference images show up on the public map?",
    answer:
      "Never. Publishing takes only the pieces marked as Your work. Everything you saved as a reference, however it appears in your own Map, is left out of the copy that goes public.",
  },
  {
    question: "Does an art director need to sign up to open it?",
    answer:
      "No. The link opens straight in a browser on a desktop, a tablet or a phone. There is nothing to install and no sign-in.",
  },
  {
    question: "What can someone actually do once the map is open?",
    answer:
      "Move around and zoom, switch between the five clustering types (General, Narrative, Contextual, Chromatic and Technical), turn guides and patterns on, and open any piece to see it large with its title. Search, filters, scores, notes and collections are not part of the public copy.",
  },
  {
    question: "How do I put the map on my own website?",
    answer:
      "When you publish, the share dialog gives you an HTML snippet next to the link. It is a plain iframe, so it works on any site that lets you add an HTML embed. The map fills the space you give it, and a badge with its title and your name points back to the full page.",
  },
  {
    question: "I've finished new work. How does it reach the shared map?",
    answer:
      "Only when you say so. The public map is a frozen copy of your Map from the last time you published. Analyze the new pieces, then press Update with current map in the share dialog; the address and every embed carry on as before.",
  },
  {
    question: "What about commissions under NDA or embargo?",
    answer:
      "Because the public map is a frozen copy, work you add after publishing stays off it until you update. Before pressing Update, make sure your Map doesn't hold anything a client hasn't released yet; if it does, wait until the release before you update.",
  },
  {
    question: "Can visitors download my files?",
    answer:
      "There is no download button, and Pictoreka never stores your originals: only a copy reduced to 1800 px on the long side, which is the most a visitor can see. Any image on a public web page can still be captured by someone determined, so publish only work you're comfortable showing.",
  },
  {
    question: "Does Pictoreka train AI on the work I publish?",
    answer:
      "No. Pictoreka's AI reads your pieces in order to organize and lay them out; it never generates images and never trains on what you upload. Making the map public doesn't change that.",
  },
  {
    question: "Why can't I find the Share button on my phone?",
    answer:
      "Publishing is done from the Map on a desktop browser. Viewing is not limited: once the map is public, it opens on phones and tablets too.",
  },
  {
    question: "Do I still need a portfolio if I share the map?",
    answer:
      "Yes. A portfolio is a short sequence of strong pieces you put together for one kind of client, in the order you want them seen. The map is everything around that edit. Both appear on your public page under your username, so one link reaches either.",
  },
  {
    question: "How do I take the map down, and what does it cost?",
    answer:
      "Press Stop sharing: the map disappears from its link and from any site embedding it, and you're free to publish again later. Publishing, updating and stopping use no credits; the map only needs your pieces analyzed first.",
  },
];

const page: SEOPage = {
  title: "Interactive Illustration Gallery: Your Archive as One Link | Pictoreka",
  description:
    "Publish your illustration archive as a map art directors, editors and agents can explore without an account: five clustering types, guides, a link and an HTML embed. References stay private.",
  keywords:
    "interactive illustration gallery, embed illustration gallery on website, illustration portfolio iframe, share illustration archive with art director, illustrator website gallery, picture book illustrator online portfolio, comic artist portfolio website, concept art gallery online, show sketches and roughs online, explore artwork by similarity, visual map of illustrations, shareable art map, illustration archive link for pitches",
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Pictoreka shared map",
      alternateName: "Interactive illustration gallery",
      description:
        "Publishes an illustrator's own work as a frozen, explorable map laid out by resemblance. Viewers need no account; they can change the clustering type, follow guides and patterns and open pieces. Shared by link or HTML embed; references and private data are never included.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      creator: {
        "@type": "Organization",
        name: "Pictoreka",
        url: SITE_URL,
      },
      featureList: [
        "An illustration archive published as one explorable map",
        "Clustering types for viewers: General, Narrative, Contextual, Chromatic, Technical",
        "Map guides naming each zone, plus patterns highlighted with a halo",
        "Public link that opens without an account",
        "HTML iframe snippet for the artist's own website",
        "Frozen public copy, refreshed with Update with current map",
        "Own work only: references, scores, notes and collections stay private",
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
