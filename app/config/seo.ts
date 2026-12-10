/**
 * SEO for Pictoreka's landing.
 * Core pages (home, legal, blog) live here; each feature page keeps its entry
 * in ./seo-pages/<key>.ts (default export), keyed by file name.
 */

import { HOME_FAQS } from "../utils/homeFaqs";

export interface SEOPage {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  canonicalUrl?: string;
  robots?: string;
  jsonLd?: any | any[];
  // Article-specific fields (used when ogType === "article", e.g. blog posts)
  publishedTime?: string;
  modifiedTime?: string;
  articleAuthor?: string;
  articleSection?: string;
  articleTags?: string[];
}

const SITE_URL = "https://www.pictoreka.com";

// Every *.ts in ./seo-pages default-exports one SEOPage; its key is the file name.
const pageModules = import.meta.glob("./seo-pages/*.ts", { eager: true, import: "default" }) as Record<
  string,
  SEOPage
>;
const featurePages: Record<string, SEOPage> = Object.fromEntries(
  Object.entries(pageModules).map(([path, page]) => [path.split("/").pop()!.replace(/\.ts$/, ""), page]),
);

export const seoConfig = {
  siteName: "Pictoreka",
  siteUrl: SITE_URL,
  defaultLocale: "en",

  // Open Graph by default: shot "og-default" (app/config/shots/social.ts) once it
  // exists; served from /og-default.jpg in public/.
  defaultOgImage: "/og-default.jpg",
  defaultTwitterImage: "/og-default.jpg",

  social: {
    twitter: "",
    facebook: "",
    instagram: "",
  },

  pages: {
    home: {
      title: "Pictoreka | AI Curator for Illustrators, Digital Artists & AI Creators",
      description:
        "AI organizer for illustrators, digital artists and AI creators: find any piece by describing it, rank your work, build portfolios. It never trains AI on your art.",
      keywords:
        "AI app for illustrators, illustration organizer, AI organizer for artists, AI curation for artists, find my best illustrations, illustration portfolio builder, comic artist portfolio, concept art reference library, reference manager for artists, organize art references, search illustrations by description, illustrator portfolio tool, picture book illustration portfolio, moodboard for illustrators, character consistency illustration, illustration style analysis, organize logos and icons, graphic design reference library, organize AI generated images, curate Midjourney images, Stable Diffusion image manager, find best AI generations, AI image library organizer",
      ogType: "website",
      twitterCard: "summary_large_image",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Pictoreka",
          url: SITE_URL,
          description:
            "AI organization and curation app for illustrators, digital artists and AI creators. Reads your own work and the references you collect, finds any piece by description, scores your work on 8 criteria through six market lenses, and helps you map, compare and build portfolios. It never generates images and never trains AI on your work.",
          applicationCategory: "DesignApplication",
          operatingSystem: "Windows, macOS, Linux (web browser)",
          audience: {
            "@type": "Audience",
            audienceType: [
              "Illustrators",
              "Comic artists",
              "Concept artists",
              "Picture book illustrators",
              "Editorial illustrators",
              "Cover artists",
              "Graphic designers",
              "Digital artists",
              "AI creators",
            ],
          },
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
            // Sister app of Photoreka (AI curation for photographers).
            parentOrganization: {
              "@type": "Organization",
              name: "Photoreka",
              url: "https://www.photoreka.com",
            },
          },
          featureList: [
            "Natural-language search across work and references",
            "Separate libraries for your work and your references",
            "Scores on Craft, Composition, Aesthetics, Originality, Story, Concept, Humor and Readability",
            "Six market lenses: General, Picture book, Editorial, Covers, Comic, Concept art",
            "2D map of your archive by story, context, color or technique",
            "Recurring characters and lettering found across pieces",
            "Style and pattern reports",
            "Moodboards built from a theme with your own work and references",
            "AI portfolio builder with public portfolio pages",
            "Chat assistant for your library",
          ],
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.text },
          })),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }],
        },
      ],
    },

    terms: {
      title: "Terms of Service - Pictoreka",
      description:
        "Pictoreka's Terms of Service: your rights and responsibilities when using our AI library for illustrators, including intellectual property, prohibited content and liability.",
      keywords: "terms of service, user agreement, terms and conditions, legal",
      ogType: "website",
      twitterCard: "summary",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Terms of Service - Pictoreka",
        description: "Terms of Service for Pictoreka, the AI library for illustrators.",
      },
    },

    privacy: {
      title: "Privacy & Image Policy - Pictoreka",
      description:
        "How Pictoreka handles your data and images. You keep every right to your work; we only store reduced copies for analysis and never train AI models with your images.",
      keywords:
        "privacy policy, image policy, data protection, GDPR, image rights, copyright, illustration privacy, AI image processing, image ownership",
      ogType: "website",
      twitterCard: "summary",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Privacy & Image Policy - Pictoreka",
        description: "Privacy and Image Policy for Pictoreka.",
      },
    },

    blog: {
      title: "Pictoreka Journal — Notes on Illustration, Curation and AI",
      description:
        "Field notes on organizing an illustration archive, building a portfolio, finding your style and managing references—from the team building Pictoreka.",
      keywords:
        "illustration blog, illustration portfolio tips, illustrator workflow, art reference management, find your illustration style, AI for illustrators",
      ogType: "website",
      twitterCard: "summary_large_image",
    },

    ...featurePages,
  } as Record<string, SEOPage>,
};

export type SEOPageKey = string;
