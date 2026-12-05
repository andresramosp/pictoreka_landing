import type { BlogPost } from "../blog";

const post: BlogPost = {
  slug: "your-studio-is-a-map-not-a-grid",
  title: "Years of Job Folders on One Screen: Mapping an Illustration Archive",
  seoTitle: "Mapping an Illustration Archive by Likeness",
  excerpt:
    "Most illustrators file by client and job, keep roughs somewhere else and references in a third app. That holds until an art director asks for 'snow, small figures, lots of cold blue' and the answer is spread across three client folders. On laying out every piece and every saved reference on one 2D map, and what the distances tell you.",
  description:
    "Why job folders and thumbnail views fail illustrators, comic artists and concept artists once an archive grows, how Pictoreka's 2D Map lays out your own work and your references by likeness, the five ways to cluster it, and how to turn a region into a pitch or a portfolio.",
  keywords:
    "illustration archive map, map illustrations by similarity, organize illustration files by client, illustrator reference library, umap illustration, find old illustrations, visual map of a portfolio, references vs own work",
  category: "Curation Philosophy",
  tags: ["2D Map", "Illustration Archive", "References", "Visual Similarity"],
  coverImage: "/blog/your-studio-is-a-map-not-a-grid.webp",
  publishedAt: "2026-12-01",
  readingMinutes: 8,
  author: { name: "Pictoreka Team", role: "Product" },
  toc: true,
  content: [
    {
      type: "p",
      html: "Ask an illustrator how their archive is organized and you usually get a list of clients. One folder per job, named the way the job was named on the invoice: the publisher, the title, a year, a FINAL that turned out not to be final. Thumbnails and roughs live in a scans folder or on a phone. References sit somewhere else again: a board, a bookmarks bar, a downloads folder nobody has opened since spring. Each system answers one question well, which is where the files for a given job are. None of them helps with the question that turns up halfway through a pitch.",
    },
    {
      type: "h2",
      text: "Filed by Client, Remembered by Image",
      id: "filed-by-client-remembered-by-image",
    },
    {
      type: "p",
      html: "An art director writes: do you have anything with snow, small figures and a lot of cold blue? You know you do. You can picture it: a double-page spread where the sled is tiny against the hill, a magazine piece with a skating rink at dusk, a cover rough that was better than the cover that ran. But you remember them by how they look, and your drive remembers them by who paid for them. So you open folder after folder, scanning previews in whatever order the system picked, hoping the rough was saved where you'd guess.",
    },
    {
      type: "p",
      html: "A thumbnail view only speeds up that paging. File browser, cloud drive or portfolio site, the screen shows a few dozen images sorted by name or date, and two pieces appear together only if they were saved together. The spread and the rink were made for different clients, three years apart; no sort order will ever bring them next to each other. Neither will it pair the character sheet from a pitch that never sold with the comic page where that character finally showed up under another name. The links between your pieces are visual, and every listing you have hides them.",
    },
    {
      type: "h2",
      text: "Laying Every Piece Out by Likeness",
      id: "laying-every-piece-out-by-likeness",
    },
    {
      type: "p",
      html: "Pictoreka's <a href='/illustration-organizer/#atlas'>Map</a> works the other way round. Instead of asking you where a piece belongs, it reads each analyzed piece, your own and the references you've saved, and records what's in it as an embedding: a set of numbers standing for subject, palette, technique and the scene it shows. UMAP (Uniform Manifold Approximation and Projection) then flattens those numbers onto a 2D surface while keeping neighbors as neighbors. The snowy spread and the dusk rink land a short drag apart on screen, whichever client folder they came from, and the abandoned cover rough sits right beside them.",
    },
    {
      type: "callout",
      variant: "tip",
      title: "Read the blank areas too",
      html: "Where the map is crowded, you've come back to an idea many times: the same small figure in a big landscape, the same warm kitchen at night. Where it's blank, you haven't been. For a comic artist that might be daylight exteriors; for a concept artist, interiors after years of landscapes. It's worth looking at those blanks before an agent asks what else you can do, because they show your range as it is, not as you remember it.",
    },
    {
      type: "image",
      src: "/blog/your-studio-is-a-map-not-a-grid-map.webp",
      alt: "Pictoreka 2D Map on the demo account in Everything view: 657 pieces, the illustrator's own work and saved references, laid out by likeness into separate zones, with Map Guides naming zones such as bookshelves, urban environment, hills and ocean",
      caption:
        "The demo archive as one map, in Everything view: 657 pieces, own work and references together. Crowded zones are subjects the illustrator keeps returning to; Map Guides name them.",
      ratio: "1600 / 922",
    },
    {
      type: "h2",
      text: "Five Questions to Ask the Same Pieces",
      id: "five-questions-to-ask-the-same-pieces",
    },
    {
      type: "p",
      html: "Likeness depends on what you're after, so the Map can be clustered five ways. Each is a different question put to the same archive:",
    },
    {
      type: "list",
      items: [
        "General: which pieces look and feel alike overall?",
        "Narrative: which pieces show the same kind of moment, a chase, a quarrel, a goodbye at a door?",
        "Contextual: which pieces share a setting or a world, the harbor town, the forest, the space station?",
        "Chromatic: which pieces share a palette, whatever they depict?",
        "Technical: which pieces share a type, technique, style or finish, so roughs and linework gather apart from finished color?",
      ],
    },
    {
      type: "p",
      html: "A second control decides whose pieces are shown: <strong>Everything, Your work or References</strong>. Your work alone shows the shape of what you've made. References alone show the shape of your taste. Everything puts the two on one surface, which is the view no folder tree and no hand-built board can give you.",
    },
    {
      type: "quote",
      text: "Your drive remembers who paid for each piece. You remember what it looks like. A map is organized the way you remember.",
    },
    {
      type: "cta",
      eyebrow: "Try it on the demo",
      title: "Move around an illustrator's archive",
      text: "The demo account has a Map built from real work and saved references. Switch between the five clusterings and open any piece. Nothing to upload.",
      buttonLabel: "Open the demo Map",
      action: "demo",
    },
    {
      type: "h2",
      text: "Your References, Measured Against Your Own Work",
      id: "references-measured-against-your-work",
    },
    {
      type: "p",
      html: "Switch to Everything and look at where the references fall. When they land on top of your own work, they're a record of influence already absorbed: the artists whose crowds or night skies you've been learning from, sitting among your pages. When a group of references sits alone, with none of your pieces nearby, it's usually one of two things. Either it's research for a job that ended long ago, or it's something you keep saving and never attempt: dense crosshatching, wide establishing shots, a palette you admire from a distance. Both are worth knowing; only the second is a project.",
    },
    {
      type: "p",
      html: "The other clusterings show other things. Technical pulls the roughs away from the finished pieces, a quick way to find the thumbnails that never went further. Narrative can set a commissioned spread beside a personal piece from years before, because you drew the same goodbye at the same doorway twice. When a zone deserves a closer look, <strong>Explore</strong> it or <strong>Recluster</strong> a filtered subset into a map of its own; <strong>Map Guides</strong> label each zone with a tag or its central piece, so a large archive stays legible as you zoom in.",
    },
    {
      type: "image",
      src: "/blog/your-studio-is-a-map-not-a-grid-guides.webp",
      alt: "Close-up of the Pictoreka Map on the demo account: four zones labelled by Map Guides (bookshelves, urban environment, foliage, hills), each with its central piece shown large above the label",
      caption:
        "Map Guides up close: each zone is named by a tag, with its central piece shown above the label, so a crowded map stays legible.",
      ratio: "710 / 610",
    },
    {
      type: "h2",
      text: "Arranged by You, or Arranged by Likeness",
      id: "arranged-by-you-or-by-likeness",
    },
    {
      type: "p",
      html: "A board is a layout you build by hand, and for a brief it's the right tool: you pick the references, place them, and the arrangement is your argument to the client. The Map has no author. Nobody decided where anything goes, which is exactly why it can surprise you. In Pictoreka the two sit side by side: the <a href='/illustration-moodboard/'>Moodboard</a> holds what you've chosen, and the Map is where you find what's worth choosing.",
    },
    {
      type: "p",
      html: "A few limits, stated plainly. The Map is flat, 2D only, so it reads well on a laptop, a tablet or a phone. Only analyzed pieces appear on it. Closeness describes, it doesn't rank: two pieces side by side are alike in the way you picked, which doesn't make either one redundant. And if you share your Map, visitors get a frozen copy with your work only; references never leave your account.",
    },
    {
      type: "h2",
      text: "Turning a Region Into a Pitch",
      id: "turning-a-region-into-a-pitch",
    },
    {
      type: "p",
      html: "Sometimes finding the region is the whole job: the snowy pieces are all there, you select them and download them for your reply. Other times it's a starting point. A cluster that shares a cast, a palette or a kind of scene can go to a moodboard, a collection or the <a href='/illustration-chat/'>Chat</a>, and from there become a series pitch for your agent, a section of a <a href='/blog/how-to-sequence-an-illustration-portfolio/'>portfolio sequence</a>, or the seed of a picture-book dummy built from images that already belong together.",
    },
    {
      type: "p",
      html: "Job folders will stay useful for invoices, deliveries and digging out the source file when a book goes to reprint. They just aren't how you remember your work, and they were never going to show you what it adds up to. Seeing every piece and every reference by likeness, on one surface, is the first step in <a href='/blog/how-to-find-your-illustration-style/'>finding your illustration style</a>: you can't name a pattern you've never been able to see all at once.",
    },
  ],
};

export default post;
