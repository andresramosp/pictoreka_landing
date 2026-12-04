<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="reference_library_page" :links="navLinks" />

        <PageHero eyebrow="Reference library for illustrators">
          <template #title>
            Keep your references
            <em class="lx-accent">apart from your work</em>
            and find any of them by describing it
          </template>
          <p>
            The images you collect from other artists deserve better than a
            folder called “refs”. Pictoreka keeps them in
            <strong>their own library</strong>, next to your work but never
            mixed into it, and reads every one—<strong>piece type, technique,
            style, palette, characters, lettering</strong>—so you can find it
            again by describing what you remember.
          </p>
          <p>
            References are analyzed, searchable and comparable with your own
            pieces, and you can credit the artist of each one. Their scores start
            hidden; turn them on and references rank only among themselves.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #note>
            <span>Organizing your own work too?</span>
            <NuxtLink to="/illustration-organizer/" class="lx-link">
              See the illustration organizer
              <n-icon size="15"><ArrowForwardOutline /></n-icon>
            </NuxtLink>
          </template>
          <template #visual>
            <ShotFrame shot="refs-hero" ratio="16 / 10" />
          </template>
        </PageHero>

        <section id="apart" class="lx-section">
          <div class="lx-container lx-beside">
            <SectionIntro eyebrow="Why apart" flush>
              <template #title>
                Your work and your references
                <em class="lx-accent">aren't the same thing</em>
              </template>
              <p>
                A reference you study and a piece you made answer different
                questions: one you learn from, the other you show and rank.
                Pictoreka keeps two libraries side by side and lets them meet
                only where it helps—in search, on the map, on your boards.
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

        <section id="uses" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Where they show up" align="center">
              <template #title>
                References that work
                <em class="lx-accent">alongside your pieces</em>
              </template>
              <p>
                Once analyzed, a reference is more than a thumbnail. It turns up
                in search, next to the pieces it resembles, on the map of your
                archive and on the boards you build.
              </p>
            </SectionIntro>

            <div
              v-reveal="80"
              class="lx-tabs refs-tabs"
              role="tablist"
              aria-label="Where references show up"
            >
              <button
                v-for="view in views"
                :id="`refs-tab-${view.key}`"
                :key="view.key"
                type="button"
                role="tab"
                class="lx-tab"
                :class="{ 'is-active': activeView === view.key }"
                :aria-selected="activeView === view.key"
                :aria-controls="`refs-panel-${view.key}`"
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
              :id="`refs-panel-${view.key}`"
              :key="view.key"
              role="tabpanel"
              :aria-labelledby="`refs-tab-${view.key}`"
              class="lx-panel refs-view"
            >
              <ShotFrame :shot="view.shot" ratio="16 / 10" />
              <div class="refs-view__body">
                <div class="refs-view__copy">
                  <h3 class="lx-title lx-title--md">
                    {{ view.title }}
                    <em class="lx-accent">{{ view.accent }}</em>
                  </h3>
                  <p class="refs-view__text">{{ view.text }}</p>
                  <div class="refs-view__actions">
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
                <ul class="lx-list refs-view__points">
                  <li v-for="point in view.points" :key="point">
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
                From a folder of saved images
                <em class="lx-accent">to a reference library</em>
              </template>
              <p>
                No boards to rebuild and no tags to type. Upload what you've
                collected and let the analysis do the sorting.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="features" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Features" align="center">
              <template #title>
                What a reference manager
                <em class="lx-accent">should do for you</em>
              </template>
              <p>
                Collecting is the easy part. The hard part is finding the right
                reference years later, and knowing whose it is.
              </p>
            </SectionIntro>
            <PageGrid :items="features" :columns="3">
              <template #item="{ item }">
                <NuxtLink
                  v-if="item.link"
                  :to="item.link"
                  class="lx-link refs-more"
                >
                  Learn more
                  <n-icon size="15"><ArrowForwardOutline /></n-icon>
                </NuxtLink>
              </template>
            </PageGrid>

            <div v-reveal="120" class="lx-card refs-alt">
              <div class="refs-alt__copy">
                <h3 class="lx-title lx-title--md">
                  Not another board.
                  <em class="lx-accent">A library that reads your references.</em>
                </h3>
                <p class="refs-alt__text">
                  PureRef and Milanote are boards: you lay images out around the
                  piece you're working on. Eagle collects and organizes files
                  with folders and tags, and Pinterest saves what you find
                  online. Pictoreka does something else: it reads every
                  reference, keeps references apart from your own work, credits
                  their artists and lets you find any of them by describing
                  it—next to the pieces of yours they resemble.
                </p>
                <p class="refs-alt__note">
                  Keep your board for the piece you're drawing today; Pictoreka
                  is for the archive behind it—and it has
                  <NuxtLink to="/illustration-moodboard/" class="lx-link"
                    >moodboards of its own</NuxtLink
                  >.
                </p>
              </div>
              <ul class="lx-list refs-alt__list">
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    ><strong>Every reference analyzed</strong>: type, finish,
                    technique, style, palette, visible text and characters</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    ><strong>Found by description</strong>, not by the tags you
                    remembered to add</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    ><strong>Kept apart from your work</strong>, with the
                    artist's credit and the source link, and its scores never
                    shown</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    ><strong>Seen next to your own pieces</strong> in Similar,
                    on the Map and on your moodboards</span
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
          <p>What illustrators ask about keeping their references in Pictoreka</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Every reference you saved,
            <em class="lx-accent">one sentence away.</em>
          </template>
          <p>
            Upload your reference folders, analyze the ones you choose with the
            100 free analyses of the welcome pack, and find them again by
            describing them.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Organizing your own work too?
            <NuxtLink to="/illustration-organizer/"
              >See the illustration organizer</NuxtLink
            >
            <span class="lx-sep" aria-hidden="true">·</span>
            Building a board?
            <NuxtLink to="/illustration-moodboard/">See the AI moodboard</NuxtLink>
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
  AlbumsOutline,
  EyeOutline,
  LinkOutline,
  LockClosedOutline,
  DocumentTextOutline,
  SearchOutline,
  GitCompareOutline,
  GitNetworkOutline,
  GridOutline,
  OptionsOutline,
  CopyOutline,
  ColorPaletteOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { REFERENCE_FAQS } from "~/config/seo-pages/reference_library";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("reference_library");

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
  { label: "Why apart", target: "apart" },
  { label: "Where they show up", target: "uses" },
  { label: "How it works", target: "how-it-works" },
  { label: "Features", target: "features" },
  { label: "FAQ", target: "faq" },
];

// Why keep references apart
const pillars = [
  {
    icon: markRaw(AlbumsOutline),
    title: "Two libraries, side by side",
    description:
      "Your work and References are separate tabs of the Library. Every piece belongs to one of them, and you can move it whenever you change your mind.",
    color: "#2563eb",
  },
  {
    icon: markRaw(EyeOutline),
    title: "Analyzed, scores hidden by default",
    description:
      "References go through the same analysis as your work, so they can be searched, filtered and compared. Their scores start hidden; turn them on to rank references among themselves, never against your work.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(LinkOutline),
    title: "Credit and source",
    description:
      "Add the artist's name and the link where you found a reference. Both stay on its page, so you always know whose work it is.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(LockClosedOutline),
    title: "Private by design",
    description:
      "References can't go into a portfolio, and collections and moodboards are never published. Your images are never shared, sold or used to train AI.",
    color: "#22c55e",
  },
];

// Where references show up (tabs). demoPath is a route of the app's demo account.
const views = [
  {
    key: "reference",
    label: "Reference page",
    icon: markRaw(DocumentTextOutline),
    shot: "refs-credit",
    title: "Every reference,",
    accent: "with its credit",
    text: "Open a reference to see what the analysis read in it—piece type, finish, technique, style, palette, characters and visible text—along with its tags and your notes. The «Source and credit» block holds the artist and the link to where you found it.",
    points: [
      "«Add a credit»: the artist's name and the source link",
      "Descriptors, palette and characters, as for your own work",
      "Tags, and notes of your own",
      "Scores only if you turn them on, ranked among your references",
    ],
    demoLabel: "Open References in the demo",
    demoPath: "/demo/library/references",
  },
  {
    key: "search",
    label: "Search",
    icon: markRaw(SearchOutline),
    shot: "refs-search",
    title: "Find a reference",
    accent: "by describing it",
    text: "Type what you remember—a subject, a mood, a technique, a style—and set the scope to References, Your work or Everything. Pictoreka shows how it understood your words and how closely each result matches.",
    points: [
      "Three modes: Broad, Adaptive and Precise",
      "Scope: Everything, Your work or References",
      "«Understood as» chips, and match stars on each result",
      "Search by tags, including and excluding them",
      "«Find similar» from any result",
    ],
    demoLabel: "Open the Search demo",
    demoPath: "/demo/search",
    link: { to: "/illustration-search/", label: "How search works" },
  },
  {
    key: "similar",
    label: "Similar",
    icon: markRaw(GitCompareOutline),
    shot: "refs-similar",
    title: "The references",
    accent: "next to each piece",
    text: "Every piece page lists the pieces most like it, with your work and your references in separate groups. From one of your pieces you see «In your references»; from a reference, «Your work that echoes it».",
    points: [
      "Similar by General, Narrative, Context or Chromatic",
      "Your work and your references in their own groups, never mixed",
      "Go from a reference to the pieces of yours that echo it, and back",
    ],
    demoLabel: "Open the library demo",
    demoPath: "/demo/library/references",
  },
  {
    key: "map",
    label: "Map",
    icon: markRaw(GitNetworkOutline),
    shot: "refs-map",
    title: "References on the map,",
    accent: "among your work",
    text: "On the Map, references take their place among your pieces, each with a dot so you can tell them apart. Show everything, only your work or only your references, and see which zones of your work have references nearby.",
    points: [
      "Laid out by General, Narrative, Contextual, Chromatic or Technical similarity",
      "Everything, Your work or References",
      "Map Guides name each zone after its tag or its central piece",
    ],
    demoLabel: "Open the Map demo",
    demoPath: "/demo/map",
    link: { to: "/illustration-organizer/#atlas", label: "More on the Map" },
  },
  {
    key: "boards",
    label: "Moodboards & collections",
    icon: markRaw(GridOutline),
    shot: "refs-moodboard",
    title: "Boards and collections",
    accent: "that mix both",
    text: "Pull references and your own pieces onto a moodboard, or let «Build from theme» gather them for you, then «Arrange» them with similar ones together. Collections hold both too.",
    points: [
      "«Build from theme»: 2 to 60 pieces from your work, your references or both",
      "Expand any piece on the board with related ones by story, context, color or tags",
      "Collections mix work and references; only your work is ranked inside",
      "The Chat can talk about everything, only your work or only your references",
    ],
    demoLabel: "Open the Moodboard demo",
    demoPath: "/demo/canvas",
    link: { to: "/illustration-moodboard/", label: "More on moodboards" },
  },
];

// How it works steps
const steps = [
  {
    title: "Upload them as References",
    description:
      "Drag files or whole folders into Import and mark them as References. JPEG, PNG, WebP, GIF, SVG or PSD; only a reduced copy is uploaded, and duplicates are checked right after.",
  },
  {
    title: "Analyze the ones you want",
    description:
      "Uploading is free. Pick the references to analyze, on their own or with your work; once analyzed, they appear in the Library.",
  },
  {
    title: "Credit them",
    description:
      "Add the artist's name and the source link on each reference's page, whenever you have them.",
  },
  {
    title: "Use them where you work",
    description:
      'Search them, compare them with your pieces, see them on the Map, and bring them into <a href="/illustration-moodboard/">moodboards</a>, collections and the <a href="/illustration-chat/">Chat</a>.',
    html: true,
  },
];

// Features
const features = [
  {
    icon: markRaw(SearchOutline),
    title: "Search by description",
    description:
      "Find a reference by what's in it—subject, mood, technique, style—without having tagged it. Scope the search to References, Your work or Everything.",
    color: "#06b6d4",
    link: "/illustration-search/",
  },
  {
    icon: markRaw(OptionsOutline),
    title: "Visual filters",
    description:
      "Filter your references by what the analysis found—piece type, finish, technique, style, mood and more—with the count for each value.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(GitCompareOutline),
    title: "Similar across work and references",
    description:
      "From any piece, see the most similar pieces in your work and in your references, each in its own group.",
    color: "#2563eb",
  },
  {
    icon: markRaw(LinkOutline),
    title: "Artist credit and source",
    description:
      "Every reference can carry the name of the artist who made it and the link to where you found it.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(ColorPaletteOutline),
    title: "Palette, text and characters",
    description:
      "Each reference is read like your own work: up to five colors, the text visible in it, and the characters it shows.",
    color: "#ec4899",
  },
  {
    icon: markRaw(CopyOutline),
    title: "Duplicate check",
    description:
      "The same reference saved twice? After every upload Pictoreka looks for exact copies and visually similar images for you to review.",
    color: "#22c55e",
  },
];

const activeView = ref(views[0].key);

const faqs = REFERENCE_FAQS;

const config = useRuntimeConfig();
const { isOpenMode, joinButtonLabel } = useRegistrationMode();

// Navigation
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "reference_library_page");
  window.open(`${config.public.appUrl}/demo/library/references`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", "reference_library_page");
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
  trackUserAction("switch_reference_view", "reference_library_page", key);
};

const openViewDemo = (view) => {
  trackUserAction("navigate_to_demo", "reference_library_page", view.key);
  window.open(`${config.public.appUrl}${view.demoPath}`, "_blank");
};

const onFaqToggle = (index, isOpen) => {
  trackEvent("faq_toggle", {
    page: "reference_library",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  // Links such as /reference-library/#map open their tab.
  const hashKey = window.location.hash.slice(1);
  if (views.some((view) => view.key === hashKey)) {
    activeView.value = hashKey;
    nextTick(() => smoothScroll.scrollTo("#uses", -24));
  }
  trackEvent("page_view", {
    page: "reference_library",
    page_title: "Reference Library for Illustrators | Pictoreka",
  });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
/* Below 601px .lx-tabs becomes a scrolling row; centering it would clip the
   first tab. */
@media (min-width: 601px) {
  .refs-tabs {
    justify-content: center;
  }
}

.refs-view {
  gap: clamp(28px, 3.5vw, 48px);
}

.refs-view__body {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: start;
}

.refs-view__copy {
  display: grid;
  gap: 1.25rem;
}

.refs-view__text {
  font-size: var(--lx-fs-body);
  line-height: 1.75;
  color: var(--lx-text-2);
}

.refs-view__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
}

.refs-view__points {
  font-size: var(--lx-fs-sm);
}

.refs-view__points > li {
  color: var(--lx-text-2);
}

.refs-more {
  align-self: flex-start;
  margin-top: auto;
  font-size: var(--lx-fs-sm);
}

.refs-alt {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  margin-top: clamp(40px, 5vw, 64px);
  padding: clamp(28px, 4.5vw, 64px);
}

.refs-alt__copy {
  display: grid;
  gap: 1.25rem;
}

.refs-alt__text {
  font-size: var(--lx-fs-body);
  line-height: 1.75;
  color: var(--lx-text-2);
}

.refs-alt__note {
  padding-top: 1.1rem;
  border-top: 1px solid var(--lx-line);
  font-size: var(--lx-fs-sm);
  line-height: 1.7;
  color: var(--lx-text-3);
}

.refs-alt__list strong {
  font-weight: 600;
}

@media (max-width: 1023px) {
  .refs-alt,
  .refs-view__body {
    grid-template-columns: 1fr;
  }
}
</style>
