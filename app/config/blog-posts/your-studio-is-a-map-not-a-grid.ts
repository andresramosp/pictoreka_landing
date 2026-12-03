import type { BlogPost } from "../blog";

const post: BlogPost = {
  slug: "your-studio-is-a-map-not-a-grid",
  title: "Your Studio Is a Map, Not a Grid: The Case for the 2D Map",
  seoTitle: "Your Studio Is a Map, Not a Grid",
  excerpt:
    "Grids and folders show you a few dozen illustrations at a time, in the order you saved them. A body of work isn't a list: it has dense regions, empty regions and surprising neighbors. On laying out every piece and every reference on one map, and what you see when you finally look at your work from the outside.",
  description:
    "An essay on why grids and infinite scroll fail illustrators with large archives, how Pictoreka's 2D Map places your work and your references by similarity using AI embeddings and UMAP, and what the map reveals that a folder never could.",
  keywords:
    "illustration archive map, visualize illustration portfolio, umap illustration, ai image clustering for artists, organize illustrations by similarity, reference library map, illustrator body of work, visual similarity map",
  category: "Curation Philosophy",
  tags: ["2D Map", "Illustration Organization", "References", "Data Visualization"],
  coverPlaceholder: true,
  publishedAt: "2026-12-01",
  readingMinutes: 8,
  author: { name: "Pictoreka Team", role: "Product" },
  toc: true,
  content: [
    {
      type: "p",
      html: "Open almost any tool where illustrators keep their files and the interface makes the same quiet assumption: your archive is a list. A long one, paginated or infinite-scrolled, but structurally no different from a spreadsheet: a few dozen thumbnails per screen, scroll, a few dozen more. That interface is built for one job, retrieval. Find the file, open the file. It was never built for the other job a growing archive eventually asks of you, which is understanding what you've actually made and what you keep collecting. A scrollbar, however smooth, can't do that job for you.",
    },
    {
      type: "h2",
      text: "The Scrollbar Was Never a View",
      id: "the-scrollbar-was-never-a-view",
    },
    {
      type: "p",
      html: "Scroll far enough through a few thousand pieces and you stop seeing individual illustrations. You see a blur of thumbnails, interrupted now and then by one that catches your eye by accident. What sits next to what in that scroll is decided by file name or upload date, not by anything in the images. A gouache spread from three years ago and a digital cover from last spring might be the two most closely related pieces you've ever made, same staging, same muted greens, same quiet character looking out of the page, and a list will never put them side by side, because a list has no idea of 'side by side' beyond the order you saved things in.",
    },
    {
      type: "p",
      html: "References make it worse. The images you collect from other artists usually live somewhere else entirely: a board, a browser folder, a downloads directory. So the conversation that actually shapes your style, between what you draw and what you look at, never happens on one screen. This is the same failure as the folder, in different clothes. A folder makes you choose a category before you can find anything in it; a grid makes you choose an order before you can look at anything in it. Both flatten something that isn't linear at all. A body of work has shape: dense regions where you keep returning to the same kind of image, thin regions you've barely touched, groups that turn out to be closer to each other than you'd have guessed.",
    },
    {
      type: "h2",
      text: "A Body of Work Is a Space, Not a List",
      id: "a-body-of-work-is-a-space",
    },
    {
      type: "p",
      html: "Pictoreka's <a href='/illustration-organizer/#atlas'>Map</a> starts from a different premise: don't flatten the archive, map it. Every analyzed piece, yours and your references, gets an embedding, a numerical description of what it is: its subject, its palette, its technique, what happens in it. Those embeddings are then projected onto a flat 2D surface with UMAP (Uniform Manifold Approximation and Projection), a technique designed to keep relationships intact on the way down: pieces that are alike land near each other, pieces that aren't land far apart.",
    },
    {
      type: "callout",
      variant: "tip",
      title: "Why the empty space matters",
      html: "Dense patches on the map are places you keep coming back to: the same kind of character, the same light, the same palette, drawn again and again until it forms a landmass. The empty space between them is real too. It isn't a rendering gap; it's territory you haven't drawn yet. A map shows you the gaps in a body of work as clearly as its concentrations, and gaps are often where the next series is hiding.",
    },
    {
      type: "image",
      alt: "Pictoreka 2D Map overview on the demo account: several dense clusters of illustration thumbnails separated by empty space, with references marked by a small dot",
      caption:
        "A whole library as a map: dense clusters where the work concentrates, empty space where it doesn't. References carry a small dot.",
      placeholder: true,
      ratio: "16/9",
    },
    {
      type: "h2",
      text: "Five Ways to Read the Same Map",
      id: "five-ways-to-read-the-same-map",
    },
    {
      type: "p",
      html: "'Alike' means different things depending on what you're trying to see, so the Map can be rebuilt by five kinds of similarity. Switching between them rearranges the same pieces:",
    },
    {
      type: "list",
      items: [
        "General: the overall look and subject of each piece.",
        "Narrative: what happens in it, so scenes with the same kind of action or relationship gather together.",
        "Contextual: places, symbols and worlds, so the forest pieces, the city pieces and the folklore pieces find each other.",
        "Chromatic: the palette, regardless of subject.",
        "Technical: piece type, technique, style, finish and the other visual aspects, so sketches sit with sketches, linework with linework and watercolors with watercolors.",
      ],
    },
    {
      type: "p",
      html: "Above all of that sits a simpler switch: <strong>Everything, Your work or References</strong>. Seen alone, your work shows you its own shape. Seen together with what you collect, it shows something no folder can: where your references and your own pieces overlap, and where they don't.",
    },
    {
      type: "quote",
      text: "A grid asks you to look at your illustrations one at a time, in an order you didn't really choose. A map lets you decide where to go.",
    },
    {
      type: "cta",
      eyebrow: "See it live",
      title: "Explore a real illustration library",
      text: "Open the demo and move around a Map built from real work and references. No upload needed.",
      buttonLabel: "Try the Map",
      action: "demo",
    },
    {
      type: "h2",
      text: "What a Map Reveals That a List Never Could",
      id: "what-a-map-reveals",
    },
    {
      type: "p",
      html: "This is where the Map stops being a navigation trick and becomes something closer to a mirror. Switch to Everything and look at where your references cluster. Sometimes they sit right on top of your own work, which tells you what you're already absorbing. Sometimes a whole island of references sits far from anything you've drawn: a technique you admire and never try, a kind of composition you save over and over and never attempt. That distance is information, and it's the kind of thing you only notice when both halves of the archive share one space.",
    },
    {
      type: "p",
      html: "Switch to Technical and your finished pieces separate from your sketches and roughs; switch to Narrative and a commissioned spread may land next to a personal piece made years apart, because the same scene keeps finding its way into your work. When one region deserves a closer look, you can <strong>Explore</strong> that zone or <strong>Recluster</strong> a filtered subset into a new map of its own, and <strong>Map Guides</strong> label the zones with a tag or a central piece so you know where you are. None of that comes from scrolling. It needs every piece in the same space at the same time, so that distance itself means something.",
    },
    {
      type: "image",
      alt: "Pictoreka Map on the demo account, Everything view: a cluster of references, each marked with a dot, sitting apart from the illustrator's own work, with a Map Guide label naming the zone",
      caption:
        "References and work on the same map: the island on the right is something this illustrator collects but rarely draws.",
      placeholder: true,
      ratio: "16/9",
    },
    {
      type: "h2",
      text: "A Map, Not a Board",
      id: "a-map-not-a-board",
    },
    {
      type: "p",
      html: "Boards are wonderful, and most illustrators already use one. But a board is a layout you make by hand: it shows the decisions you've already taken about what goes where. A map is the opposite: nobody arranged it, so it can show you relationships you didn't know were there. The two work well together. In Pictoreka the <a href='/illustration-moodboard/'>Moodboard</a> is the place you arrange things on purpose; the Map is the place you discover what to put on it.",
    },
    {
      type: "p",
      html: "It's also worth saying what the Map is not. It's a flat, 2D map on purpose: easy to read on a laptop, a tablet or a phone, and fast enough to move around in. It only shows pieces that have been analyzed. And it's a way of seeing, not a verdict: two pieces landing close together means they're alike in the sense you chose, not that one should replace the other.",
    },
    {
      type: "h2",
      text: "From Region to Sequence",
      id: "from-region-to-sequence",
    },
    {
      type: "p",
      html: "For some illustrators, seeing the shape of the archive is the point. For others it's the start. Once a region reveals itself, a group of pieces that share a mood, a palette, a kind of character, it becomes raw material. Select it on the Map and send it to a moodboard, a collection or the <a href='/illustration-chat/'>Chat</a>; it can become a <a href='/blog/how-to-sequence-an-illustration-portfolio/'>portfolio sequence</a>, a series pitch or a body of work for a show, built from pieces that belong together because the space said so, not because a file name happened to put them in the same folder.",
    },
    {
      type: "p",
      html: "A folder can only tell you where you put something. A grid can only show you what comes next in line. Neither was built to answer the question that matters once an archive outgrows memory: not 'where is that piece,' but <strong>'what does all of this look like together, and what does it say about how I draw?'</strong> That's the question behind <a href='/blog/how-to-find-your-illustration-style/'>finding your illustration style</a>, and it starts with a map.",
    },
  ],
};

export default post;
