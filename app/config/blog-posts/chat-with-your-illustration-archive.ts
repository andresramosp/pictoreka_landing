import type { BlogPost } from "../blog";

const post: BlogPost = {
  slug: "chat-with-your-illustration-archive",
  title: "A Conversation with Your Whole Illustration Archive",
  seoTitle: "Chat with Your Illustration Archive",
  excerpt:
    "Some questions about your work have no keyword and no folder: what do I keep drawing, which covers are my strongest, how far is my work from the references I collect? Pictoreka's Chat answers them with your whole library in hand, looking at the pieces themselves, and keeps your own work and your references apart.",
  description:
    "How Pictoreka's Chat works: an AI assistant that searches, ranks and compares your own illustrations and your references, looks at the actual pieces before answering, and turns its answers into collections and moodboards. Modes, scope and honest limits.",
  keywords:
    "chat with your illustrations, ai assistant for illustrators, ai art library chat, ai illustration curation, rank my illustrations, illustration portfolio ai, reference library ai, ai assistant for artists",
  category: "Inside Pictoreka",
  tags: ["Chat", "AI Assistant", "Curation", "References"],
  coverImage: "/blog/chat-with-your-illustration-archive.webp",
  publishedAt: "2026-12-01",
  readingMinutes: 6,
  author: { name: "Pictoreka Team", role: "Product" },
  toc: true,
  content: [
    {
      type: "p",
      html: "There are questions no image search can answer. <em>“What do I actually keep drawing?” “Which of my finished covers are strongest?” “How far is my own work from the references I keep saving?”</em> They have no keyword and they don't return a single image. They're questions about the whole body of work, and until now the only one who could answer them was a patient art director, a teacher or a friend with hours to spare and your entire archive in mind.",
    },
    {
      type: "p",
      html: "Pictoreka's <a href='/illustration-chat/'>Chat</a> exists for those questions. It's a conversation with your library as a whole: your own work and the images by other artists you keep as references, analyzed, searchable and, crucially, never mixed up.",
    },
    {
      type: "h2",
      text: "An Archive Is a Whole, Not a Folder of Files",
      id: "an-archive-is-a-whole",
    },
    {
      type: "p",
      html: "Your style isn't contained in any single illustration. It's a property of the collection: it lives in what you repeat without noticing, in the palettes you return to, in the gap between what you think you draw and what you actually draw. None of that is visible one piece, one folder or one search at a time, which is also why <a href='/blog/how-to-find-your-illustration-style/'>finding your style</a> is so hard to do alone.",
    },
    {
      type: "p",
      html: "The Chat works across the library. It can count and compare (<em>“Do I draw more animals or people?”</em>), read which techniques and piece types dominate, and combine all of that with the <a href='/illustration-scoring/'>scores</a> each of your pieces received on eight criteria. It can also rank by one of the six market lenses, General, Picture book, Editorial, Covers, Comic and Concept art, so “my strongest pieces” means something different when you're preparing a picture book pitch than when you're sending work to an editorial art director.",
    },
    {
      type: "image",
      src: "/blog/chat-with-your-illustration-archive-conversation.webp",
      alt: "Pictoreka Chat on the demo account, talking about everything: the question “Find my strongest night scenes with animals, and the references closest to them. Group them by mood.” and the answer, with a short text and a first named group of pieces, Enchanted Rituals",
      caption: "One question that combines a search, a ranking and a comparison with your references, answered in named groups.",
      ratio: "1600 / 898",
    },
    {
      type: "h2",
      text: "What You Can Ask It",
      id: "what-you-can-ask",
    },
    {
      type: "list",
      items: [
        "Compound requests: “my strongest finished spreads with two characters, ranked by the Picture book lens.” One sentence that would otherwise take a search, several filters and a ranking.",
        "Questions about the whole library: “What subjects dominate my work?”, “Which techniques show up in my finished pieces, and which only in sketches?”",
        "Your work against your references: “Which of my references are closest to my own linework?” or “What do I collect that I never draw?”",
        "Contradictions: pieces with high Aesthetics but low Originality, or the opposite: odd, original pieces that rarely get shown.",
        "Pieces you attach: add one or several to the message and ask how they compare, or where they stand among your other covers.",
      ],
    },
    {
      type: "h2",
      text: "Your Work and Your References, Never Confused",
      id: "work-and-references",
    },
    {
      type: "p",
      html: "Every conversation has a scope, set in <strong>Talking about</strong>: everything, only your work, or only your references. And whatever the scope, the Chat always knows which is which. “My best pieces” means your own work, never someone else's. Your references are analyzed so they can be searched and compared, and their scores stay hidden unless you turn them on, ranked only among themselves: the Chat brings them in when you ask about them, or when you ask how they compare with your own pieces. You can also point a request at one of your collections or portfolios to keep it focused.",
    },
    {
      type: "h2",
      text: "How It Works Under the Hood",
      id: "how-it-works",
    },
    {
      type: "p",
      html: "Internally, the Chat works in two stages: first it gathers evidence, then it judges. In the first stage it uses the same tools you'd use through the interface: search with ranking by lens, information about each piece, a walk through the library, tags, your collections and portfolios. It combines them until it has something solid to answer with. For <em>“my strongest finished spreads with two characters”</em>, that means a search by content, a filter by piece type and finish, and a final ranking: three tools, one answer.",
    },
    {
      type: "p",
      html: "Then the second stage looks at the actual pieces, as images and not just as data, compares them side by side and writes the answer, grouping the results and naming each group. It only talks about pieces those tools actually returned, so when nothing matches, it says so instead of inventing something.",
    },
    {
      type: "image",
      src: "/blog/chat-with-your-illustration-archive-two-stages.webp",
      alt: "Diagram of the Chat's two stages: first a researcher gathers pieces with the library's tools (search, ranking by lens, piece info, library walk, tags, collections, portfolios); then a curator looks at those same pieces and writes the answer in named groups, with your work and references marked apart",
      caption:
        "The mechanism, simplified: gather evidence with the library's own tools, then look at the pieces and judge.",
      ratio: "1600 / 1000",
    },
    {
      type: "h2",
      text: "Three Modes",
      id: "three-modes",
    },
    {
      type: "p",
      html: "Each conversation runs in one of three modes. <strong>Scout</strong> is quick and costs less, good for exploring and broad questions. <strong>Curator</strong> is the default balance for curation and analysis. <strong>Curator High</strong> is for requests that need deeper aesthetic judgment, and costs considerably more. Every message spends tool credits according to the mode, so it's worth starting in Scout and moving up when the question deserves it.",
    },
    {
      type: "h2",
      text: "From Answer to Action",
      id: "from-answer-to-action",
    },
    {
      type: "p",
      html: "An answer is only useful if you can do something with it. Keep the pieces you like with the ✓ button and they go into the conversation's basket; from there, or straight from a named group in the answer, you can create a collection or a <a href='/illustration-moodboard/'>moodboard</a>, or add the pieces to an existing collection. A single attached piece can be opened on the <a href='/illustration-organizer/#atlas'>Map</a> with “View piece in Map”, to see its neighbors. And for one bigger job there's a guided session: building a <a href='/illustration-portfolio-builder/'>portfolio</a> with the Chat, round by round, from your own work (on desktop).",
    },
    {
      type: "image",
      src: "/blog/chat-with-your-illustration-archive-actions.webp",
      alt: "A full Chat answer on the demo account: three named groups of pieces (Enchanted Rituals, Peaceful Slumber, Silent Watchers) mixing your work and references, and the suggested actions underneath, such as creating an “Enchanted Rituals” collection",
      caption: "Every named group can become something: here, the suggested actions under an answer, including a new “Enchanted Rituals” collection.",
      ratio: "1600 / 1111",
    },
    {
      type: "quote",
      text: "A search gives you what you asked for. A good conversation partner asks what you meant, and shows you why.",
    },
    {
      type: "callout",
      variant: "info",
      title: "What the Chat Isn't",
      html: "It only sees pieces that have been <strong>analyzed</strong>; anything still waiting to be analyzed is invisible to it. It shows a limited number of pieces per answer, with another round whenever you ask. Each conversation stands alone and doesn't remember the others. It can't draw, generate or edit images: it finds, compares and organizes them, and your work is never used to train AI.",
    },
    {
      type: "h2",
      text: "Also on the Moodboard",
      id: "also-on-the-moodboard",
    },
    {
      type: "p",
      html: "The Moodboard has a chat of its own, docked to the board. It sees the whole board as context, looks closely at the zone or pieces in focus, and can split the board into smaller collages when you ask it to. Same idea, smaller world: a conversation about the images in front of you.",
    },
    {
      type: "cta",
      eyebrow: "Try it on a real library",
      title: "Talk to a real illustration archive",
      text: "The demo includes the Chat running on a real library of work and references: ask questions, ask for selections, push back on its answers.",
      buttonLabel: "Try the Demo",
      action: "demo",
    },
    {
      type: "p",
      html: "No magic, just something more useful: a conversation partner that knows your whole archive, looks at the actual pieces, keeps your work and your references apart, and turns its answers into real work inside the app. When you're ready to choose what to show, it pairs well with <a href='/blog/how-to-choose-your-best-illustrations/'>choosing your best illustrations</a>.",
    },
  ],
};

export default post;
