/**
 * Home FAQ. Read by HomeFaq.vue (the page) and by config/seo.ts (FAQPage
 * JSON-LD), so both say the same. `html` answers may carry links; `text` is
 * the plain version for structured data.
 *
 * Every claim here must match the app today (docs/landing-hechos.md).
 */

export interface HomeFaq {
  question: string;
  text: string;
  html?: string;
  /** The answer links "Terms and Image Policy" to /terms/. */
  termsLink?: boolean;
}

export const HOME_FAQS: HomeFaq[] = [
  {
    question: "What is Pictoreka and who is it for?",
    text: "Pictoreka is an AI organizer and curator for illustrators, digital artists and AI creators. It reads your whole archive—finals, sketches, generations and the references you save—so you can find any piece by describing what you remember, rank your own work on 8 criteria for the market you're after, see your archive on a map, find every character you've drawn and every word you've lettered, and build moodboards and portfolios from your own pieces. Hand-drawn, painted, digital or generated, it reads them all, and it never generates images itself. It's for anyone with an archive of pieces and a folder of references that has outgrown them, from picture books and editorial work to covers, comics, concept art and the thousands of images an AI generator leaves behind.",
  },
  {
    question: "How is Pictoreka different from PureRef, Eagle or Pinterest?",
    text: "Reference boards and asset managers are built to collect and display images: you drop them on a board, tag them or save them to folders. Pictoreka reads them. Each piece is analyzed—type, finish, technique, palette, visible text, characters—so you can find it by describing it, and your own work is scored and ranked. It also keeps your work and your references apart, which a board doesn't. Keep your board for the piece on your desk; Pictoreka is for the archive behind it.",
  },
  {
    question: "Are my references ranked like my work?",
    text: "Not unless you want them to be. References go through the same analysis as your work, so you can search them, compare them and see them on the Map. Their scores start hidden; turn them on and references are ranked among themselves, never against your work. Rankings, reports and portfolios only measure your own work. You can also credit the artist of a reference and keep the link to where you found it.",
  },
  {
    question: "How much does Pictoreka cost? Is there a free version?",
    text: "New accounts get a free welcome pack of 100 analyses and 500 tool credits, so you can try Pictoreka on your own work first. You pay to analyze pieces, not to store them, and you choose what gets analyzed and when. Search and the other tools have free daily uses on top. Paid analysis packs are on their way; until then, write to us if you need more.",
    html: "New accounts get a free welcome pack of <strong>100 analyses and 500 tool credits</strong>, so you can try Pictoreka on your own work first. You pay to analyze pieces, not to store them, and you choose what gets analyzed and when. Search and the other tools have free daily uses on top. Paid analysis packs are on their way; until then, <a href='mailto:hello@pictoreka.com' class='lx-inline-link'>write to us</a> if you need more.",
  },
  {
    question: "What kind of images can I bring?",
    text: "Pictoreka is made for everything that isn't photography: hand drawing, painting, digital illustration, 3D renders, AI generations, comics, lettering, concept art, diagrams, infographics—sketches and roughs as well as finals. Graphic design works too, such as logos, icons, patterns, posters and game assets: search, similar pieces, the Map and moodboards handle all of it, while the scores are tuned for illustration. That's for your own work; your references can be anything you draw from, photographs included.",
  },
  {
    question: "Does Pictoreka work with AI-generated images?",
    text: "Yes. If you create with Midjourney, Stable Diffusion, DALL·E, Flux or any other generator, your generations go into Your work like any other piece. Pictoreka is built for the volume they leave behind: Check duplicates finds exact copies and near-identical variations, the Map groups similar generations together, ranking puts the strongest first, and collections, moodboards and portfolios turn the keepers into coherent sets. Pictoreka reads your generations; it never makes new ones.",
  },
  {
    question: "How many pieces can my library hold?",
    text: "Up to 50,000 pieces per account, your work and your references together—room for years of finals, or for the keepers of thousands of generations. If you need more, write to us.",
    html: "Up to <strong>50,000 pieces</strong> per account, your work and your references together—room for years of finals, or for the keepers of thousands of generations. If you need more, <a href='mailto:hello@pictoreka.com' class='lx-inline-link'>write to us</a>.",
  },
  {
    question: "Does Pictoreka work on Windows, Mac and iPad?",
    text: "Pictoreka runs in the browser, so it works on Windows, macOS and Linux with nothing to install, and it adapts to tablets and phones. You can also install it from the browser as an app.",
  },
  {
    question: "How does Pictoreka analyze illustration?",
    text: "Pictoreka's analysis is written for illustration: it reads the type of piece (spread, cover, comic page, poster…), its finish (from sketch to final), its technique, style, palette, any visible text and the characters in it, and scores your own work on Craft, Composition, Aesthetics and Originality, plus Story, Concept, Humor and Readability where they apply. No manual tagging. For how images are handled, see our Terms and Image Policy.",
    termsLink: true,
  },
  {
    question: "Is Pictoreka a storage platform?",
    text: "No. Pictoreka is an AI organizer for understanding, searching and curating your work, not a backup. Only a reduced copy of each image is uploaded—enough to analyze it, search it and show it—and your originals stay where they are. That goes for PSD and SVG files too: they're read in your browser and only the reduced copy is uploaded. For details, see our Terms and Image Policy.",
    termsLink: true,
  },
  {
    question: "Does Pictoreka generate images or train AI on my work?",
    text: "No. Pictoreka uses AI to read your images so it can organize and curate them. It doesn't generate, alter or transform images, and it never trains AI models with yours. Your work and your references are analyzed for you, and for nothing else.",
  },
  {
    question: "Who can see my work?",
    text: "Only you. Your images are never shared or sold, and you keep every right to your work. The only thing that becomes public is a portfolio you decide to publish, and you can stop sharing it at any time. For complete details, please read our Terms and Image Policy.",
    termsLink: true,
  },
];
