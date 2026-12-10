/**
 * Pages by field of illustration (/for/<slug>/), one per market lens of the app
 * (pictoreka_api/config/illustration_schema.ts → LENSES), plus one per audience that is
 * not a field: AI creators (2026-12-06), with the General lens. Rendered by
 * app/pages/for/[trade].vue; the visuals are keys of app/config/shots/trades.ts.
 *
 * Every claim must match docs/landing-hechos.md: the lens notes are the app's own
 * (`note` of each lens), and the example searches must be things the analysis can
 * describe (subject, mood, palette, technique, finish, piece type, text, space for text).
 */

export interface TradeLink {
  /** Ionicons5 component name, resolved in the page. */
  icon: string;
  title: string;
  text: string;
  to: string;
}

export interface TradeFaq {
  question: string;
  answer: string;
}

export interface Trade {
  slug: string;
  /** Short name for nav, footer and cross-links. */
  name: string;
  /** Lens of the app this field maps to. */
  lens: string;
  /** What the lens weighs, as the app explains it on a piece. */
  lensNote: string;
  eyebrow: string;
  titleBefore: string;
  titleAccent: string;
  lead: string[];
  heroShot: string;
  /** The jobs of this field Pictoreka helps with. */
  jobs: TradeLink[];
  search: {
    titleBefore: string;
    titleAccent: string;
    text: string;
    queries: string[];
    shot: string;
  };
  lensText: string;
  /** Title of the lens section; defaults to «Ranked the way / your market looks». */
  lensTitleBefore?: string;
  lensTitleAccent?: string;
  lensShot: string;
  faqs: TradeFaq[];
  seo: { title: string; description: string; keywords: string };
}

export const TRADES: Trade[] = [
  {
    slug: "picture-book-illustrators",
    name: "Picture books",
    lens: "Picture book",
    lensNote: "Aesthetics weighs more, and story counts too.",
    eyebrow: "For picture-book illustrators",
    titleBefore: "Every spread, every character,",
    titleAccent: "every reference in reach",
    lead: [
      "A picture book leaves dozens of spreads, roughs and character studies behind, and a folder of references you collected for its world.",
      "Pictoreka keeps them in one library, follows your characters from page to page, and ranks your spreads the way a children's publisher looks at them.",
    ],
    heroShot: "trade-picture-book",
    jobs: [
      {
        icon: "PeopleOutline",
        title: "Follow a character through the book",
        text: "Open your protagonist and see every spread it appears in side by side: outfit, colors and proportions, page after page.",
        to: "/characters-and-texts/",
      },
      {
        icon: "SearchOutline",
        title: "Find the spread you need",
        text: "Describe it—“bedtime scenes in deep blues”, “spreads with room for text at the top”—instead of scrolling through a project folder.",
        to: "/illustration-search/",
      },
      {
        icon: "TrophyOutline",
        title: "Choose samples for a publisher",
        text: "Rank your work through the Picture book lens, grouped by piece type and finish, so book pages compete with book pages and roughs with roughs.",
        to: "/illustration-scoring/",
      },
      {
        icon: "AlbumsOutline",
        title: "Gather references for the next book",
        text: "Keep the images you collect for a new world apart from your own work, and build a moodboard from a theme with both.",
        to: "/reference-library/",
      },
    ],
    search: {
      titleBefore: "Find any spread by",
      titleAccent: "describing it",
      text: "Pictoreka reads each piece—what happens in it, the mood, the palette, the technique, how finished it is, whether it leaves space for text—so you can ask for it the way you remember it. Search your work, your references or both.",
      queries: [
        "a fox reading under a lamp, gouache",
        "double spreads with space for text",
        "bedtime scenes in deep blues",
        "colour roughs of forest scenes",
        "children playing in the snow, watercolor",
      ],
      shot: "trade-picture-book-search",
    },
    lensText:
      "Rank by the Picture book lens and the pieces that would open a publisher's door come first. Each group—spreads, covers, character studies, sketches—keeps its own order, so a rough never competes with a final.",
    lensShot: "trade-picture-book-lens",
    faqs: [
      {
        question: "Can Pictoreka keep my characters consistent across a book?",
        answer:
          "It groups the figures that come back across your analyzed pieces into characters, so each one has a page with every spread it appears in, side by side. That makes changes in outfit, colors or proportions easy to spot—but it doesn't flag them for you. Recognition is new and can split a character in two or join two that look alike; you can merge, ungroup and fix it by hand.",
      },
      {
        question: "What does the Picture book lens change?",
        answer:
          "Every piece of your work is scored on Craft, Composition, Aesthetics and Originality, plus Story, Concept, Humor and Readability where they apply. The Picture book lens weighs aesthetics more and lets story count, which is closer to how a children's publisher reads a sample.",
      },
      {
        question: "Can I bring sketches, roughs and dummies, not just finals?",
        answer:
          "Yes. Each piece is read with its finish—Finished, Colour rough, Linework or Sketch—and its type, such as Book, Editorial, Concept & character design or Standalone. When you rank, pieces are grouped by type and finish, so your roughs are compared with roughs.",
      },
      {
        question: "Can I put together a portfolio for a picture-book publisher?",
        answer:
          "Yes. Build it by hand, with the Chat, or let AI pick 10 to 40 pieces of your work through the Picture book lens, then reorder them, export them as PDF or publish them on your own Pictoreka page.",
      },
    ],
    seo: {
      title: "AI Library for Picture-Book Illustrators | Pictoreka",
      description:
        "Keep your spreads, roughs and references in one library, follow your characters across the book, find any spread by describing it and rank your samples for children's publishers.",
      keywords:
        "picture book illustrator, children's book illustration portfolio, organize illustration spreads, character consistency picture book, children's book illustrator tools, picture book dummy, illustration references",
    },
  },
  {
    slug: "editorial-illustrators",
    name: "Editorial",
    lens: "Editorial",
    lensNote: "Originality weighs more; concept and readability count too.",
    eyebrow: "For editorial illustrators",
    titleBefore: "From the brief to the idea",
    titleAccent: "you already drew",
    lead: [
      "Editorial work is fast: a brief in the morning, roughs by lunch. Years of commissions, spots and unused ideas pile up in folders by publication.",
      "Pictoreka reads them by what they say, not by where you filed them, and ranks them the way an art director looks for an idea.",
    ],
    heroShot: "trade-editorial",
    jobs: [
      {
        icon: "SearchOutline",
        title: "Search by concept",
        text: "“A visual metaphor for burnout”, “a single figure lost in a crowd”: find the pieces, roughs included, that already speak to a new brief.",
        to: "/illustration-search/",
      },
      {
        icon: "TrophyOutline",
        title: "Rank by the idea",
        text: "The Editorial lens weighs originality more, and lets concept and readability count, so your sharpest ideas rise first.",
        to: "/illustration-scoring/",
      },
      {
        icon: "MapOutline",
        title: "See your range at a glance",
        text: "The Map groups your work by story, context, color or technique, showing where you have depth and where a gap is.",
        to: "/illustration-organizer/#atlas",
      },
      {
        icon: "LayersOutline",
        title: "Send a tailored portfolio",
        text: "Pick pieces for an art director by theme and lens, export a PDF or publish a page you can update between pitches.",
        to: "/illustration-portfolio-builder/",
      },
    ],
    search: {
      titleBefore: "Search your archive",
      titleAccent: "by what it says",
      text: "An editorial piece is an idea before it's an image. Pictoreka reads both: the subject and the story, the mood, the palette, the technique and whether the piece carries text. Ask in your own words, across your work, your references or both.",
      queries: [
        "a visual metaphor for burnout",
        "spot illustrations with a single figure",
        "limited palette, two colors",
        "politics and power, conceptual",
        "illustrations about climate and cities",
      ],
      shot: "trade-editorial-search",
    },
    lensText:
      "Rank by the Editorial lens and the pieces with the strongest idea come first: originality weighs more, and concept and readability count too. Spots, full pages and covers each keep their own order.",
    lensShot: "trade-editorial-lens",
    faqs: [
      {
        question: "How does Pictoreka read a conceptual piece?",
        answer:
          "Besides the subject, it writes what the piece is about—its story, context and visual accents—and scores Concept when the piece has one. That's what lets you search by an idea, not only by what's drawn.",
      },
      {
        question: "What does the Editorial lens change?",
        answer:
          "It weighs originality more and lets concept and readability count, on top of Craft, Composition and Aesthetics. You can also set your own weights and save them as a preset.",
      },
      {
        question: "Can I keep the work of illustrators I admire next to mine?",
        answer:
          "Yes, as references. They're analyzed and searchable like your work, and they appear next to it in similar pieces and on the Map, and their scores start hidden; even turned on, they're never ranked with your work.",
      },
    ],
    seo: {
      title: "AI Library for Editorial Illustrators | Pictoreka",
      description:
        "Search years of editorial illustration by concept, rank your pieces by the strength of the idea, see your range on a map and send art directors a tailored portfolio.",
      keywords:
        "editorial illustrator, editorial illustration portfolio, conceptual illustration, search illustrations by concept, illustration archive, art director portfolio",
    },
  },
  {
    slug: "cover-illustrators",
    name: "Covers",
    lens: "Covers",
    lensNote: "Composition and aesthetics weigh more; readability and concept count too.",
    eyebrow: "For book-cover illustrators",
    titleBefore: "Covers that read",
    titleAccent: "at a glance",
    lead: [
      "A cover has to work small, leave room for the title and sell the book in a second.",
      "Pictoreka reads your covers—and every other piece that could become one—by composition, mood and the space they leave for type, and ranks them the way a cover is judged.",
    ],
    heroShot: "trade-covers",
    jobs: [
      {
        icon: "SearchOutline",
        title: "Find pieces with room for a title",
        text: "Search for “space for the title at the top” or “one strong central shape”: the analysis notes whether a piece leaves space for text.",
        to: "/illustration-search/",
      },
      {
        icon: "TrophyOutline",
        title: "Rank by what a cover needs",
        text: "The Covers lens weighs composition and aesthetics more, and lets readability and concept count.",
        to: "/illustration-scoring/",
      },
      {
        icon: "AlbumsOutline",
        title: "Keep the covers you study",
        text: "Save covers by others as references: analyzed, searchable by description, and next to your own work in similar pieces.",
        to: "/reference-library/",
      },
      {
        icon: "GridOutline",
        title: "Pitch a direction",
        text: "Build a moodboard from a theme with your work and your references, then let Arrange lay it out.",
        to: "/illustration-moodboard/",
      },
    ],
    search: {
      titleBefore: "Find covers",
      titleAccent: "by their layout",
      text: "Ask for the genre, the mood, the composition or the space a piece leaves for type. Pictoreka reads lettering too, so covers with their title already in place can be found by its words.",
      queries: [
        "space for the title at the top",
        "dark fantasy, a centered figure",
        "minimal covers, one strong shape",
        "romance covers in warm colors",
        "covers with hand lettering",
      ],
      shot: "trade-covers-search",
    },
    lensText:
      "Rank by the Covers lens and the pieces that hold together as a cover come first: composition and aesthetics weigh more, and readability and concept count too. Finished covers, roughs and other pieces keep separate orders.",
    lensShot: "trade-covers-lens",
    faqs: [
      {
        question: "Does Pictoreka know where the title would go?",
        answer:
          "The analysis notes whether a piece has no text, leaves space for text or already has text, and reads any lettering in it. It doesn't place a title for you, but you can search and filter by it.",
      },
      {
        question: "What does the Covers lens change?",
        answer:
          "It weighs composition and aesthetics more and lets readability and concept count, on top of Craft and Originality.",
      },
      {
        question: "Can I find a cover by the words on it?",
        answer:
          "Yes. Lettering and titles are read and gathered in Characters & texts, and they can be found by their words there; in search they're matched through the piece's tags, not as an exact phrase.",
      },
    ],
    seo: {
      title: "AI Library for Book-Cover Illustrators | Pictoreka",
      description:
        "Rank your covers by composition and readability, find pieces that leave space for a title, keep the covers you study as references and pitch directions with AI moodboards.",
      keywords:
        "book cover illustrator, book cover illustration portfolio, cover design references, illustration with space for text, cover art library",
    },
  },
  {
    slug: "comic-artists",
    name: "Comics",
    lens: "Comic",
    lensNote: "Composition weighs more; story and readability count too.",
    eyebrow: "For comic artists",
    titleBefore: "Your cast, your pages,",
    titleAccent: "every line of lettering",
    lead: [
      "A comic is hundreds of pages, a recurring cast and thousands of words in balloons.",
      "Pictoreka follows your characters across pages, reads the lettering, finds any page by describing it, and ranks your samples the way an editor reads sequential work.",
    ],
    heroShot: "trade-comics",
    jobs: [
      {
        icon: "PeopleOutline",
        title: "Every appearance of every character",
        text: "Your cast grouped across pages automatically, each character with its own page. Name them, merge them, fix them by hand.",
        to: "/characters-and-texts/",
      },
      {
        icon: "ChatbubblesOutline",
        title: "Your lettering, read and gathered",
        text: "Balloons, captions and other lettering transcribed with their role and language; the same line lettered twice is joined, with “Also read as” for spellings that differ.",
        to: "/characters-and-texts/",
      },
      {
        icon: "SearchOutline",
        title: "Find a page by what happens in it",
        text: "“A night chase over rooftops”, “a quiet kitchen scene”: search your pages and your references by description.",
        to: "/illustration-search/",
      },
      {
        icon: "TrophyOutline",
        title: "Pick sample pages for an editor",
        text: "The Comic lens weighs composition more, and lets story and readability count. Comic pages are ranked against comic pages.",
        to: "/illustration-scoring/",
      },
    ],
    search: {
      titleBefore: "Find any page by",
      titleAccent: "what happens in it",
      text: "Pictoreka reads each page—the scene, the mood, the palette, the technique and whether it carries text—so you can find it by description across your whole archive and your references.",
      queries: [
        "a night chase over rooftops",
        "pages with lots of dialogue",
        "a quiet kitchen scene, ink",
        "black and white action pages",
        "the robot in the rain",
      ],
      shot: "trade-comics-search",
    },
    lensText:
      "Rank by the Comic lens and the pages that tell best come first: composition weighs more, and story and readability count too. Comic pages, covers and character studies keep separate orders.",
    lensShot: "trade-comics-lens",
    faqs: [
      {
        question: "Can Pictoreka read the text in my balloons?",
        answer:
          "Yes. Visible text is transcribed with its role and language and gathered in Characters & texts, where identical and nearly identical lines are joined and the different spellings are listed under “Also read as”.",
      },
      {
        question: "How reliable is character recognition?",
        answer:
          "It's new: it compares how each figure looks and its description, and it can split a character in two or join two that look alike. You can name, merge and ungroup characters, add or remove appearances, and accept or reject its suggestions. It works on pieces analyzed with the current analysis.",
      },
      {
        question: "What does the Comic lens change?",
        answer:
          "It weighs composition more and lets story and readability count, on top of Craft, Aesthetics and Originality.",
      },
    ],
    seo: {
      title: "AI Library for Comic Artists | Pictoreka",
      description:
        "Follow your cast across pages, read and gather your lettering, find any page by describing it and rank sample pages for editors.",
      keywords:
        "comic artist tools, comic pages archive, comic character consistency, comic lettering search, comic portfolio, sequential art library",
    },
  },
  {
    slug: "concept-artists",
    name: "Concept art",
    lens: "Concept art",
    lensNote: "Originality and craft weigh more; no bonus criteria.",
    eyebrow: "For concept artists",
    titleBefore: "Thousands of references,",
    titleAccent: "years of explorations",
    lead: [
      "Concept art runs on references and iterations: boards of creatures, environments, costumes and props, and your own studies by the hundred.",
      "Pictoreka keeps your references apart from your work, finds any of them by describing it, maps your explorations and ranks them by invention and craft.",
    ],
    heroShot: "trade-concept",
    jobs: [
      {
        icon: "AlbumsOutline",
        title: "A reference library you can search",
        text: "Collect references by the thousand and find them by description—no tagging, no folder hunting. Credit the artist and keep the source link.",
        to: "/reference-library/",
      },
      {
        icon: "MapOutline",
        title: "Map your explorations",
        text: "Group your studies by technique, context or color on the Map, and zoom into a set to map it again on its own.",
        to: "/illustration-organizer/#atlas",
      },
      {
        icon: "GridOutline",
        title: "Build a board for a world",
        text: "“Build from theme” gathers pieces from your work and references into a moodboard; Arrange lays them out with similar ones together.",
        to: "/illustration-moodboard/",
      },
      {
        icon: "TrophyOutline",
        title: "Rank by invention",
        text: "The Concept art lens weighs originality and craft more, so your strongest designs come first.",
        to: "/illustration-scoring/",
      },
    ],
    search: {
      titleBefore: "Find the reference",
      titleAccent: "you know you saved",
      text: "Describe the creature, the place, the light or the material. Pictoreka searches your references, your own studies or both, and shows what's similar to any piece.",
      queries: [
        "creature designs with insect features",
        "desert environments at dusk",
        "character studies in ink",
        "brutalist architecture in fog",
        "armor with organic shapes",
      ],
      shot: "trade-concept-search",
    },
    lensText:
      "Rank by the Concept art lens and the most inventive, best-crafted designs come first: originality and craft weigh more, and no bonus criterion counts. Concept art, character studies and sketchbook pages keep separate orders.",
    lensShot: "trade-concept-lens",
    faqs: [
      {
        question: "Can my references be photographs?",
        answer:
          "Yes. References can be anything you draw from—photos of places, materials and poses included. Your own work is everything that isn't photography.",
      },
      {
        question: "How many images can my library hold?",
        answer:
          "Up to 50,000 pieces per account, your work and your references together. If you need more, write to us.",
      },
      {
        question: "What does the Concept art lens change?",
        answer:
          "It weighs originality and craft more, and leaves out the bonus criteria (Story, Concept, Humor, Readability), which matter less for design work.",
      },
    ],
    seo: {
      title: "AI Reference Library for Concept Artists | Pictoreka",
      description:
        "Search thousands of references by description, map your explorations, build moodboards for a world and rank your designs by originality and craft.",
      keywords:
        "concept art references, concept artist tools, reference library for artists, concept art moodboard, organize art references, search references by description",
    },
  },
  {
    slug: "ai-creators",
    name: "AI creators",
    lens: "General",
    lensNote: "Only the four fundamentals count.",
    eyebrow: "For AI creators",
    titleBefore: "Thousands of generations,",
    titleAccent: "a few keepers",
    lead: [
      "Midjourney, Stable Diffusion, DALL·E or Flux can give you hundreds of variations in one session and thousands in one project. The downloads folder fills faster than anyone can look through it.",
      "Pictoreka reads every image, helps you clear out the near-copies, lays the rest out by likeness and ranks them, so the gems come to the top and you decide what stays.",
    ],
    heroShot: "trade-ai-creators",
    jobs: [
      {
        icon: "CopyOutline",
        title: "Clear out the near-copies",
        text: "Check duplicates finds exact copies and near-identical images as soon as they're uploaded, before anything is analyzed. Review them side by side and keep the one you want.",
        to: "/illustration-organizer/",
      },
      {
        icon: "MapOutline",
        title: "See every idea with its variations",
        text: "The Map lays out your generations by likeness, so each idea sits with its variations, and you can group them again by style, context or color.",
        to: "/illustration-organizer/#atlas",
      },
      {
        icon: "TrophyOutline",
        title: "Find the gems",
        text: "Rank thousands of images on craft, composition, aesthetics and originality and see the strongest first, grouped by type and finish.",
        to: "/illustration-scoring/",
      },
      {
        icon: "AlbumsOutline",
        title: "Turn the keepers into sets",
        text: "Gather them into collections and moodboards, or let AI pick a portfolio of 10 to 40 images that holds together by look, palette or story.",
        to: "/illustration-portfolio-builder/",
      },
    ],
    search: {
      titleBefore: "Find any image without",
      titleAccent: "remembering the prompt",
      text: "Pictoreka reads what each image shows—subject, mood, palette, style, technique, any text in it—so you can ask for it the way you remember it, not the way you prompted it. Search your generations, your references or both, and open any image to see the ones like it.",
      queries: [
        "a lighthouse in a storm, painterly",
        "portraits in teal and orange",
        "characters wearing masks",
        "wide scenes at dusk",
        "posters with space for a title",
      ],
      shot: "trade-ai-creators-search",
    },
    lensTitleBefore: "The strongest images",
    lensTitleAccent: "come first",
    lensText:
      "Rank by the General lens and only the four fundamentals count: craft, composition, aesthetics and originality. Images are grouped by type and finish, so a rough-looking sketch never competes with a polished final. Choosing for a client? Switch to a market lens such as Covers, Editorial or Concept art.",
    lensShot: "trade-ai-creators-lens",
    faqs: [
      {
        question: "Does Pictoreka generate, edit or upscale images?",
        answer:
          "No. Keep generating wherever you do; Pictoreka only reads what you bring so it can organize and curate it. It never generates, edits or upscales an image, and it never trains AI models on yours.",
      },
      {
        question: "Does it read my prompts?",
        answer:
          "No. Pictoreka reads the image itself, not the prompt or the settings that made it, so you find images by what they show. Two images from the same prompt land far apart if they came out different, and images from different prompts sit together when they look alike. It does notice when a file says it was made with AI, and with which tool, so you can filter by it.",
      },
      {
        question: "How many images can my library hold?",
        answer:
          "Up to 50,000 pieces per account, your work and your references together. You pay to analyze images, not to store them, and you choose which ones: upload a batch, clear out the duplicates and analyze what's left.",
      },
      {
        question: "Do my generations go in Your work or in References?",
        answer:
          "Your generations go in Your work, so they're ranked and can go into portfolios. Images by other people that you keep for inspiration go in References, where they're searched and mapped but never measured against your work.",
      },
    ],
    seo: {
      title: "AI Image Organizer for Midjourney & Stable Diffusion | Pictoreka",
      description:
        "Organize thousands of AI generations: clear out near-duplicates, see every idea with its variations, rank the strongest and build collections. Pictoreka reads your images; it never generates them.",
      keywords:
        "organize AI generated images, Midjourney image organizer, Stable Diffusion image manager, curate AI art generations, find best Midjourney images, AI image library, sort AI generations, AI creators tools",
    },
  },
];

export function getTrade(slug: string): Trade | undefined {
  return TRADES.find((trade) => trade.slug === slug);
}
