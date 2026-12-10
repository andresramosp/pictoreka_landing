<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="illustration_organizer_page" :links="navLinks" />

        <PageHero eyebrow="AI illustration organizer" showcase>
          <template #title>
            Organize your illustration archive
            <em class="lx-accent">by what's in every piece</em>
          </template>
          <p>
            Pictoreka is an <strong>AI library for illustrators</strong>. Upload
            your pieces and the references you collect, and it reads each one—
            <strong>piece type, finish, technique, palette, characters,
            lettering</strong>—so your archive can be ranked, searched, mapped
            and read as a body of work.
          </p>
          <ul class="lx-list org-notes">
            <li>
              <span class="lx-tick" aria-hidden="true" />
              <span
                >Your work and your references in two libraries, side by
                side.</span
              >
            </li>
            <li>
              <span class="lx-tick" aria-hidden="true" />
              <span
                >Upload for free, analyze only the pieces you choose, and
                keep your originals where they are.</span
              >
            </li>
          </ul>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #note>
            <span>Collecting references too?</span>
            <NuxtLink to="/reference-library/" class="lx-link">
              See the reference library
              <n-icon size="15"><ArrowForwardOutline /></n-icon>
            </NuxtLink>
          </template>
          <template #visual>
            <HeroRotatingShot :images="heroShots" />
          </template>
        </PageHero>

        <section id="approach" class="lx-section">
          <div class="lx-container lx-beside">
            <SectionIntro eyebrow="The approach" flush>
              <template #title>
                Your folders keep the files.
                <em class="lx-accent">They don't know what's in them.</em>
              </template>
              <p>
                A folder can't tell a cover from a spread, a sketch from a
                final, or your own pieces from the references saved beside
                them. Pictoreka reads every piece once and lets you organize by
                what's actually in it—without touching the files on your drive.
              </p>
            </SectionIntro>
            <ul v-reveal="120" class="lx-list lx-list--rich">
              <li v-for="item in pillars" :key="item.title">
                <span class="lx-icon-tile" :style="{ color: item.color }">
                  <n-icon size="18"><component :is="item.icon" /></n-icon>
                </span>
                <span class="lx-list__copy">
                  <strong>{{ item.title }}</strong>
                  <span>{{ item.description }}</span>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section id="library" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Your library" align="center">
              <template #title>
                One library,
                <em class="lx-accent">four ways in</em>
              </template>
              <p>
                Once analyzed, your archive stops being a grid you scroll. Rank
                your work, browse your references, open any piece to see what
                was read in it, and gather pieces into collections.
              </p>
            </SectionIntro>

            <div
              v-reveal="80"
              class="lx-tabs org-tabs"
              role="tablist"
              aria-label="Ways into your library"
            >
              <button
                v-for="view in views"
                :id="`org-tab-${view.key}`"
                :key="view.key"
                type="button"
                role="tab"
                class="lx-tab"
                :class="{ 'is-active': activeView === view.key }"
                :aria-selected="activeView === view.key"
                :aria-controls="`org-panel-${view.key}`"
                @click="selectView(view.key)"
              >
                <n-icon size="16"><component :is="view.icon" /></n-icon>
                {{ view.label }}
              </button>
            </div>

            <!-- Every panel stays in the DOM so all the copy is indexable. -->
            <div
              v-for="view in views"
              v-show="activeView === view.key"
              :id="`org-panel-${view.key}`"
              :key="view.key"
              role="tabpanel"
              :aria-labelledby="`org-tab-${view.key}`"
              class="lx-panel org-view"
            >
              <ShotFrame :shot="view.shot" ratio="16 / 10" />
              <div class="org-view__body">
                <div class="org-view__copy">
                  <h3 class="lx-title lx-title--md">
                    {{ view.title }}
                    <em class="lx-accent">{{ view.accent }}</em>
                  </h3>
                  <p class="org-view__text">{{ view.text }}</p>
                  <div class="org-view__actions">
                    <LxButton
                      variant="ghost"
                      icon="external"
                      @click="openViewDemo(view)"
                    >
                      {{ view.demoLabel }}
                    </LxButton>
                    <NuxtLink
                      v-if="view.link"
                      :to="view.link.to"
                      class="lx-link"
                    >
                      {{ view.link.label }}
                      <n-icon size="15"><ArrowForwardOutline /></n-icon>
                    </NuxtLink>
                  </div>
                </div>
                <ul class="lx-list org-view__points">
                  <li v-for="point in view.points" :key="point">
                    <span class="lx-tick" aria-hidden="true" />
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- Map and Report: their own sections, so /illustration-organizer/#atlas
             and #reports land on them (the home links there). -->
        <section
          v-for="block in showcases"
          :id="block.id"
          :key="block.id"
          class="lx-section"
        >
          <div class="lx-container">
            <SectionIntro :eyebrow="block.eyebrow" align="center">
              <template #title>
                {{ block.title }}
                <em class="lx-accent">{{ block.accent }}</em>
              </template>
              <p>{{ block.intro }}</p>
            </SectionIntro>
            <div v-reveal="80" class="org-view">
              <ShotFrame :shot="block.shot" ratio="16 / 10" />
              <div class="org-view__body">
                <div class="org-view__copy">
                  <p class="org-view__text">{{ block.text }}</p>
                  <div class="org-view__actions">
                    <LxButton
                      variant="ghost"
                      icon="external"
                      @click="openViewDemo(block)"
                    >
                      {{ block.demoLabel }}
                    </LxButton>
                    <NuxtLink
                      v-if="block.moreTo"
                      :to="block.moreTo"
                      class="lx-link"
                    >
                      {{ block.moreLabel }}
                      <n-icon size="15"><ArrowForwardOutline /></n-icon>
                    </NuxtLink>
                  </div>
                </div>
                <ul class="lx-list org-view__points">
                  <li v-for="point in block.points" :key="point">
                    <span class="lx-tick" aria-hidden="true" />
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                From a folder of files
                <em class="lx-accent">to a library that answers back</em>
              </template>
              <p>
                One analysis of the pieces you choose replaces years of
                renaming, tagging and sorting by hand.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="features" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Features" align="center">
              <template #title>
                Everything an illustration organizer
                <em class="lx-accent">should give you</em>
              </template>
              <p>
                Organizing isn't folders and file names. It's being able to
                find, rank and understand any part of your archive in seconds.
              </p>
            </SectionIntro>
            <PageGrid :items="features" :columns="3">
              <template #item="{ item }">
                <NuxtLink
                  v-if="item.link"
                  :to="item.link"
                  class="lx-link org-more"
                >
                  Learn more
                  <n-icon size="15"><ArrowForwardOutline /></n-icon>
                </NuxtLink>
              </template>
            </PageGrid>

            <div v-reveal="120" class="lx-card org-alt">
              <div class="org-alt__copy">
                <h3 class="lx-title lx-title--md">
                  Not a file browser.
                  <em class="lx-accent">A library that reads your work.</em>
                </h3>
                <p class="org-alt__text">
                  File browsers and asset managers such as Adobe Bridge or
                  Eagle keep files tidy with the folders, keywords and ratings
                  you add by hand. Pictoreka starts where they stop: it reads
                  every piece—type, finish, technique, palette, characters,
                  lettering—and treats your work as a body of work: how the
                  pieces relate, which ones carry it, and what runs through
                  them.
                </p>
                <p class="org-alt__note">
                  Keeping references next to your work?
                  <NuxtLink to="/reference-library/" class="lx-link"
                    >See how Pictoreka keeps them apart</NuxtLink
                  >
                </p>
              </div>
              <ul class="lx-list org-alt__list">
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    ><strong>Read the way illustrators work</strong>: by piece
                    type, finish and technique, so sketches and finals never
                    get mixed up</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    ><strong>8 criteria and six market lenses</strong> for your
                    own work—not one global score, and references are never
                    ranked</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    >Reads the archive as a whole:
                    <strong>the Map, patterns and the Report</strong>, plus a
                    Chat that tells your work from your references</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    ><strong>Private by default</strong>: nothing becomes public
                    unless you publish a portfolio of your own work</span
                  >
                </li>
              </ul>
            </div>
          </div>
        </section>

        <FaqSection :faqs="faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>What illustrators ask before organizing their archive with AI</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Your archive,
            <em class="lx-accent">finally answering back.</em>
          </template>
          <p>
            Upload a folder of pieces, analyze the ones you choose with the 100
            free analyses of the welcome pack, and open a library that knows
            what's in each of them. Your originals stay where they are.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Collecting references?
            <NuxtLink to="/reference-library/">See the reference library</NuxtLink>
            <span class="lx-sep" aria-hidden="true">·</span>
            Ready to show your best work?
            <NuxtLink to="/illustration-portfolio-builder/"
              >See the Portfolio Builder</NuxtLink
            >
          </template>
        </PageCta>
      </div>

      <RequestAccessDialog
        v-model:show="showRequestDialog"
        @success="onRequestSuccess"
      />
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import { markRaw } from "vue";
import {
  ArrowForwardOutline,
  SearchOutline,
  BarChartOutline,
  GitNetworkOutline,
  CopyOutline,
  AlbumsOutline,
  LayersOutline,
  PodiumOutline,
  DocumentTextOutline,
  FolderOpenOutline,
  PeopleOutline,
  GlobeOutline,
  FlashOutline,
  WalletOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { ORGANIZER_FAQS } from "~/config/seo-pages/illustration_organizer";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("illustration_organizer");

useHead({
  script: [
    {
      children: `(function(){try{const t=localStorage.getItem('pictoreka-theme-mode')||'light';document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`,
      tagPosition: "head",
      type: "text/javascript",
    },
  ],
});

const {
  naiveTheme: currentTheme,
  naiveThemeOverrides: themeOverrides,
  initTheme,
} = useTheme();

const smoothScroll = useSmoothScroll();

const showRequestDialog = ref(false);

const navLinks = [
  { label: "Approach", target: "approach" },
  { label: "Library", target: "library" },
  { label: "Map", target: "atlas" },
  { label: "Report", target: "reports" },
  { label: "Features", target: "features" },
  { label: "FAQ", target: "faq" },
];

// Keys of app/config/shots (organizer.ts).
const heroShots = ["organizer-ranked", "map-atlas", "piece-page"];

// Positioning pillars
const pillars = [
  {
    icon: markRaw(AlbumsOutline),
    title: "Your work and references, apart",
    description:
      "Two libraries side by side: Your work and References. Every piece belongs to one of them, and you can move it whenever you like. Your work is scored and ranked; reference scores stay hidden unless you turn them on.",
    color: "#2563eb",
  },
  {
    icon: markRaw(FlashOutline),
    title: "Analyze once, organized for good",
    description:
      "One analysis reads the piece type, finish, technique, style, palette, tags, visible text and characters of each piece. No manual tagging, and nothing to redo later.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(GlobeOutline),
    title: "Runs in the browser",
    description:
      "No app to download: the same library on Windows, macOS and Linux, and on tablets and phones. You can also install it from the browser as an app.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(WalletOutline),
    title: "Uploading is free",
    description:
      "You pay to analyze, not to store, and you choose which pieces get analyzed and when. New accounts start with 100 free analyses and 500 tool credits.",
    color: "#22c55e",
  },
];

// Library views (tabs). demoPath is a route of the app's demo account.
const views = [
  {
    key: "work",
    label: "Your work",
    icon: markRaw(PodiumOutline),
    shot: "organizer-ranked",
    title: "Your work,",
    accent: "ranked and grouped",
    text: "Rank by any of the 8 criteria, several at once, or through a market lens—General, Picture book, Editorial, Covers, Comic, Concept art, or your own Custom weights. Pieces are grouped by type and finish, so a sketch never competes with a finished cover.",
    points: [
      "Best or worst first, or sorted by date or name",
      "Grouped by piece type · finish, on by default and easy to turn off",
      "Filters for visual aspects with their counts, score per criterion, file name and type, your picked and rejected marks, and quick tags",
      "Square tiles or Whole image, in the size you like",
      "Download, add to a moodboard or a collection, send to the Chat, move or delete—one piece or a whole selection",
    ],
    demoLabel: "Open Your work in the demo",
    demoPath: "/demo/library/work",
    link: { to: "/illustration-scoring/", label: "How the scores work" },
  },
  {
    key: "references",
    label: "References",
    icon: markRaw(AlbumsOutline),
    shot: "library-references",
    title: "Your references,",
    accent: "kept apart",
    text: "The images you collect from other artists live in their own library. They're analyzed like your work, so the same filters and search reach them. Their scores start hidden; turn them on and references rank among themselves, never against your work.",
    points: [
      "The same visual filters as your work, without score filters",
      "Credit the artist and keep the link to the source",
      "Move a piece between Your work and References at any time",
      "Mixed with your work in Search, the Map, Collections and Moodboards whenever you want",
    ],
    demoLabel: "Open References in the demo",
    demoPath: "/demo/library/references",
    link: { to: "/reference-library/", label: "More on references" },
  },
  {
    key: "piece",
    label: "Piece page",
    icon: markRaw(DocumentTextOutline),
    shot: "piece-page",
    title: "Every piece,",
    accent: "read in full",
    text: "Open a piece to see everything the analysis found: its scores through each lens and its place in its group, its descriptors, palette, characters and visible text, its tags, your notes, and the pieces most like it.",
    points: [
      "Scores by lens, with the piece's place within its group",
      "Info: piece type, finish, technique, style, framing, mood, audience and palette",
      "The characters and the text found in the piece",
      "Tags, and notes of your own",
      "Similar pieces by General, Narrative, Context or Chromatic, with your work and your references in separate groups",
    ],
    demoLabel: "Open the library demo",
    demoPath: "/demo/library/work",
  },
  {
    key: "collections",
    label: "Collections",
    icon: markRaw(FolderOpenOutline),
    shot: "organizer-collection",
    title: "Collections,",
    accent: "for the way you work",
    text: "Gather pieces for a client, a series or a book. Collections nest in sets and show as cards or as a tree; one collection can hold your work and your references together, and «Suggest pieces» proposes more that fit.",
    points: [
      "Nest collections in sets; browse them as cards or as a tree",
      "Mix work and references—only your work is ranked inside",
      "«Suggest pieces» proposes up to 54 pieces that fit",
      "Private: collections are never published",
    ],
    demoLabel: "Open Collections in the demo",
    demoPath: "/demo/collections",
  },
];

// Map and Report, each in its own anchored section.
const showcases = [
  {
    id: "atlas",
    key: "map",
    eyebrow: "Map",
    title: "Your whole archive,",
    accent: "on one map",
    intro:
      "Every analyzed piece takes its place on a 2D map, next to the pieces most like it—not the folder it landed in.",
    shot: "map-video",
    text: "Each piece becomes a set of numbers that describes it, and UMAP lays them out so that neighbors really look alike. Dense zones are what you keep coming back to; the empty space between them is work you haven't made yet.",
    points: [
      "Lay it out by General, Narrative, Contextual, Chromatic or Technical similarity",
      "Show everything, only your work or only your references—references carry a dot",
      "Map Guides name each zone after its tag or its central piece",
      "Select a zone and Recluster it to map just that subset",
      "Turn on the patterns of your work and see where each one lives",
      "Send any piece to the Map to see it among its neighbors",
      "Publish your work's map as a link, or embed it on your website",
    ],
    moreLabel: "Share it as an interactive gallery",
    moreTo: "/interactive-illustration-gallery/",
    demoLabel: "Open the Map demo",
    demoPath: "/demo/map",
  },
  {
    id: "reports",
    key: "report",
    eyebrow: "Report & Patterns",
    title: "Your illustration,",
    accent: "seen from the outside",
    intro:
      "A report built from the analysis of your own work: what you're good at, what you work in, and what keeps coming back.",
    shot: "report-1",
    text: "Charts, your own pieces as examples and the patterns that run through your work, read from every piece you've analyzed. References never enter it.",
    points: [
      "Scores: averages, consistency, distribution and how they evolve, criterion by criterion",
      "Technical: the piece types, finishes and techniques you work in",
      "Tags: what your pieces are about, as a treemap",
      "Patterns—Style & motifs, Narrative and Contextual—once 100 of your own pieces are analyzed",
      "«Save as collection» keeps the pieces of any pattern together",
    ],
    demoLabel: "Open a sample report",
    demoPath: "/demo/report",
  },
];

// How it works steps
const steps = [
  {
    title: "Upload your pieces and references",
    description:
      "Drag files or whole folders—JPEG, PNG, WebP, GIF, SVG or PSD—and say whether they're your work or references. Only a reduced copy is uploaded, your originals stay where they are, and duplicates are checked right after.",
  },
  {
    title: "Choose what to analyze",
    description:
      "Uploaded pieces wait in To analyze until you pick them. Each analysis reads type, finish, technique, style, palette, text and characters, and scores your own work on 8 criteria.",
  },
  {
    title: "Your library becomes navigable",
    description:
      'Rank and filter your work, <a href="/illustration-search/">search by description</a>, open the Map or the Report. Every view comes from the analysis—no tags to type, no albums to build.',
    html: true,
  },
  {
    title: "Curate from there",
    description:
      'Gather pieces into collections, build a <a href="/illustration-moodboard/">moodboard</a> from a theme, or turn your best work into a portfolio with the <a href="/illustration-portfolio-builder/">Portfolio Builder</a>.',
    html: true,
  },
];

// Features
const features = [
  {
    icon: markRaw(SearchOutline),
    title: "Search by description",
    description:
      "Find any piece by describing it—subject, mood, technique or style—in your work, your references or both. Three modes: Broad, Adaptive and Precise.",
    color: "#06b6d4",
    link: "/illustration-search/",
  },
  {
    icon: markRaw(BarChartOutline),
    title: "Scores & market lenses",
    description:
      "Craft, Composition, Aesthetics and Originality, plus Story, Concept, Humor and Readability, weighed through six market lenses to rank your own work.",
    color: "#f59e0b",
    link: "/illustration-scoring/",
  },
  {
    icon: markRaw(LayersOutline),
    title: "Grouped by type and finish",
    description:
      "Book illustrations with book illustrations, covers with covers, sketches with sketches: the Library and the rankings respect what kind of piece each one is.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(AlbumsOutline),
    title: "A reference library",
    description:
      "The images you collect from other artists, analyzed and searchable but kept apart from your work, with the artist's credit and the source link.",
    color: "#2563eb",
    link: "/reference-library/",
  },
  {
    icon: markRaw(PeopleOutline),
    title: "Characters & texts",
    description:
      "Recurring characters are grouped across your pieces, and visible text—titles, captions, lettering—is read and made findable.",
    color: "#0e8fb3",
    link: "/characters-and-texts/",
  },
  {
    icon: markRaw(CopyOutline),
    title: "Duplicate check",
    description:
      "After every upload Pictoreka looks for exact copies and visually similar pieces, so you can review them, clean up or replace.",
    color: "#ec4899",
  },
];

const activeView = ref(views[0].key);

const faqs = ORGANIZER_FAQS;

// Runtime config
const config = useRuntimeConfig();

const { isOpenMode, joinButtonLabel } = useRegistrationMode();

// Navigation
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "illustration_organizer_page");
  window.open(`${config.public.appUrl}/demo/library/work`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", "illustration_organizer_page");
  if (isOpenMode.value) {
    window.open(`${config.public.appUrl}/auth`, "_blank");
  } else {
    showRequestDialog.value = true;
  }
};

const onRequestSuccess = () => {
  showRequestDialog.value = false;
};

const selectView = (key) => {
  activeView.value = key;
  trackUserAction("switch_library_view", "illustration_organizer_page", key);
};

const openViewDemo = (view) => {
  trackUserAction("navigate_to_demo", "illustration_organizer_page", view.key);
  window.open(`${config.public.appUrl}${view.demoPath}`, "_blank");
};

const onFaqToggle = (index, isOpen) => {
  trackEvent("faq_toggle", {
    page: "illustration_organizer",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  // Links such as /illustration-organizer/#references open their tab;
  // #atlas and #reports are sections of their own.
  const hashKey = window.location.hash.slice(1);
  if (views.some((view) => view.key === hashKey)) {
    activeView.value = hashKey;
    nextTick(() => smoothScroll.scrollTo("#library", -24));
  } else if (showcases.some((block) => block.id === hashKey)) {
    // The browser's own jump happens before the page settles; land again.
    nextTick(() => smoothScroll.scrollTo(`#${hashKey}`, -24));
  }
  trackEvent("page_view", {
    page: "illustration_organizer",
    page_title: "AI Illustration Organizer | Pictoreka",
  });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
.org-notes {
  margin-top: 0.25rem;
  font-size: var(--lx-fs-sm);
}

.org-notes > li {
  padding: 0.7rem 0;
  color: var(--lx-text-2);
}

/* Below 601px .lx-tabs becomes a scrolling row; centering it would clip the
   first tab. */
@media (min-width: 601px) {
  .org-tabs {
    justify-content: center;
  }
}

.org-view {
  display: grid;
  gap: clamp(28px, 3.5vw, 48px);
}

.org-view__body {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: start;
}

.org-view__copy {
  display: grid;
  gap: 1.25rem;
}

.org-view__text {
  font-size: var(--lx-fs-body);
  line-height: 1.75;
  color: var(--lx-text-2);
}

.org-view__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
}

.org-view__points {
  font-size: var(--lx-fs-sm);
}

.org-view__points > li {
  color: var(--lx-text-2);
}

.org-more {
  align-self: flex-start;
  margin-top: auto;
  font-size: var(--lx-fs-sm);
}

.org-alt {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  margin-top: clamp(40px, 5vw, 64px);
  padding: clamp(28px, 4.5vw, 64px);
}

.org-alt__copy {
  display: grid;
  gap: 1.25rem;
}

.org-alt__text {
  font-size: var(--lx-fs-body);
  line-height: 1.75;
  color: var(--lx-text-2);
}

.org-alt__note {
  padding-top: 1.1rem;
  border-top: 1px solid var(--lx-line);
  font-size: var(--lx-fs-sm);
  line-height: 1.7;
  color: var(--lx-text-3);
}

.org-alt__list strong {
  font-weight: 600;
}

@media (max-width: 1023px) {
  .org-alt,
  .org-view__body {
    grid-template-columns: 1fr;
  }
}
</style>
