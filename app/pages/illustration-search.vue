<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="illustration_search_page" :links="navLinks" />

        <PageHero eyebrow="AI search for illustrators · Your work and your references">
          <template #title>
            Find any piece in
            <em class="lx-accent">your own archive</em>
            just by describing it
          </template>
          <p>
            Upload <strong>the work you make and the references you
            collect</strong>, and Pictoreka reads what's inside every piece.
            Then stop scrolling through folders trying to remember where
            something is. Just type what you remember—
            <em>"a fox reading under a lamp, gouache"</em>,
            <em>"spreads with lots of space for text"</em>,
            <em>"limited palette posters"</em>—and it finds it, in your work,
            your references or both.
          </p>
          <p>
            No tagging. No folders. No file names to remember. Search built on
            what the analysis reads in each piece: subject, story, mood,
            technique, finish, palette, and the text written in it.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #visual>
            <ShotFrame
              shot="search-video"
              alt="Pictoreka search: typing a description and finding matching pieces in your work and references"
              ratio="16 / 9"
              :playback-rate="0.8"
            />
          </template>
        </PageHero>

        <section id="examples" class="lx-section">
          <div class="lx-container search-examples">
            <SectionIntro
              eyebrow="Search examples"
              flush
              class="search-examples__intro"
            >
              <template #title>
                Search your archive
                <em class="lx-accent">the way you think</em>
              </template>
              <p>
                Pictoreka reads every piece you analyze—what happens in it, its
                mood, technique, finish and palette, the space left for text—and
                understands plain English. If you can describe it, you can find
                it, whether it's yours or a reference.
              </p>
            </SectionIntro>
            <ul class="search-examples__list">
              <li
                v-for="(group, i) in searchExamples"
                :key="group.title"
                v-reveal="i * 60"
                class="search-examples__row"
              >
                <h3 class="search-examples__label">
                  <span
                    class="search-examples__icon"
                    :style="{ color: group.color }"
                  >
                    <n-icon size="16"><component :is="group.icon" /></n-icon>
                  </span>
                  {{ group.title }}
                </h3>
                <ul class="search-queries">
                  <li v-for="query in group.queries" :key="query">
                    “{{ query }}”
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </section>

        <section id="modes" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Search modes" align="center">
              <template #title>
                Three search modes,
                <em class="lx-accent">for three kinds of question</em>
              </template>
              <p>
                Some searches are a mood, some are a reference, some are a
                checklist. Pictoreka has a mode for each, and you switch between
                them with one click.
              </p>
            </SectionIntro>

            <div class="search-modes">
              <div v-reveal class="search-modes__side">
                <div class="lx-tabs" role="tablist" aria-label="Search modes">
                  <button
                    v-for="(mode, i) in searchModes"
                    :id="`search-tab-${i}`"
                    :key="mode.kicker"
                    type="button"
                    role="tab"
                    class="lx-tab"
                    :class="{ 'is-active': activeMode === i }"
                    :aria-selected="activeMode === i"
                    :aria-controls="`search-panel-${i}`"
                    @click="activeMode = i"
                  >
                    <span
                      class="lx-tab__dot"
                      :style="{ background: mode.color }"
                    />
                    {{ mode.kicker }}
                  </button>
                </div>

                <!-- Every panel stays in the DOM so all the copy is indexable. -->
                <div
                  v-for="(mode, i) in searchModes"
                  v-show="activeMode === i"
                  :id="`search-panel-${i}`"
                  :key="mode.kicker"
                  class="lx-panel"
                  role="tabpanel"
                  :aria-labelledby="`search-tab-${i}`"
                >
                  <h3 class="search-panel__title">{{ mode.title }}</h3>
                  <p class="search-panel__text">{{ mode.description }}</p>
                  <p class="search-mode-example">
                    <span>Example</span>
                    <em>“{{ mode.example }}”</em>
                  </p>
                </div>
              </div>

              <div
                v-reveal="{ variant: 'scale', delay: 120 }"
                class="search-modes__shot"
              >
                <ShotFrame
                  shot="search-understood"
                  alt="Pictoreka search results with the Understood as chips, match stars and the tags that matched"
                  ratio="16 / 10"
                  fit="cover"
                  focus="100% 50%"
                />
              </div>
            </div>

            <div v-reveal="120" class="lx-card search-alt">
              <div class="search-alt__copy">
                <h3 class="lx-title lx-title--md">
                  Not another
                  <em class="lx-accent">folder of tags</em>
                </h3>
                <p class="search-alt__text">
                  Folders, file names and hand-typed tags only find what you
                  remembered to write down. A board shows what you pinned, but
                  it can't tell you which of last year's spreads left room for
                  text, or where that fox in the snow ended up.
                </p>
                <p class="search-alt__text">
                  Pictoreka reads every piece you analyze, yours and other
                  people's, and keeps the two apart. Search everything at once,
                  only <strong>Your work</strong> or only
                  <strong>References</strong>—each result carries its label, and
                  a reference's score stays hidden unless you turn it on.
                </p>
                <p class="search-alt__note">
                  Coming from <strong>Eagle</strong>, <strong>PureRef</strong>
                  or a <strong>Pinterest</strong> board? Bring the images you
                  want to find again, and see how the
                  <NuxtLink to="/reference-library/" class="lx-link"
                    >reference library</NuxtLink
                  >
                  works.
                </p>
              </div>
              <ul class="lx-list search-alt__list">
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    >Plain English—no operators, no keyword lists</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    >Three modes for three kinds of search: Broad, Adaptive and
                    Precise</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    >“Understood as” shows how your query was read, and each
                    result shows <em>why</em> it surfaced</span
                  >
                </li>
                <li>
                  <span class="lx-tick" aria-hidden="true" />
                  <span
                    >Send results to a moodboard, a collection or the
                    <NuxtLink to="/illustration-chat/" class="lx-inline-link"
                      >Chat</NuxtLink
                    ></span
                  >
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                How it <em class="lx-accent">works</em>
              </template>
              <p>
                No black box. Here's what happens between your sentence and the
                results.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="features" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Features" align="center">
              <template #title>
                More than <em class="lx-accent">keyword search</em>
              </template>
              <p>
                Pictoreka's search understands subject, story, mood and
                technique—not just the words in a file name.
              </p>
            </SectionIntro>
            <PageGrid :items="features" :columns="3" />
          </div>
        </section>

        <!-- Same layout as MediaSplitSection, with a shot key for the capture. -->
        <section id="similar" class="lx-section">
          <div class="lx-container lx-split lx-split--media lx-split--reverse">
            <div class="lx-split__copy">
              <SectionIntro eyebrow="Find similar" flush>
                <template #title>
                  Start from a piece,
                  <em class="lx-accent">find its relatives</em>
                </template>
                <p>
                  Found something close? Open “Find similar” and Pictoreka lays
                  out the pieces that resemble it—your work and your references
                  kept apart—under four kinds of similarity.
                </p>
              </SectionIntro>
              <ul class="lx-list search-sim">
                <li v-for="item in similarPoints" :key="item.title">
                  <span class="search-sim__icon" :style="{ color: item.color }">
                    <n-icon size="17"><component :is="item.icon" /></n-icon>
                  </span>
                  <span
                    ><strong>{{ item.title }}</strong> — {{ item.text }}</span
                  >
                </li>
              </ul>
              <div v-reveal="200" class="lx-actions">
                <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
              </div>
            </div>
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              v-scroll-progress="{ from: 1, to: 0.3, disableBelow: 760 }"
              class="lx-split__visual"
            >
              <ShotFrame
                class="lx-zoom"
                shot="search-similar"
                alt="Similar pieces in Pictoreka by General, Narrative, Context or Chromatic similarity"
                ratio="16 / 10"
              />
            </div>
          </div>
        </section>

        <FaqSection :faqs="faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>Everything you need to know about searching your illustration archive</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Stop searching. <em class="lx-accent">Start finding.</em>
          </template>
          <p>
            Your archive has been waiting to be read. Try the demo and search
            pieces the way you remember them—by what happens in them, how they
            feel and how they're made.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Want to see your whole archive at once?
            <NuxtLink to="/illustration-organizer/#atlas">Explore the Map</NuxtLink>
            <span class="lx-sep" aria-hidden="true">·</span>
            Collecting other artists' work?
            <NuxtLink to="/reference-library/">See the reference library</NuxtLink>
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
  AlbumsOutline,
  BookOutline,
  BrushOutline,
  ChatbubblesOutline,
  ColorPaletteOutline,
  EyeOutline,
  FunnelOutline,
  GridOutline,
  HappyOutline,
  ImagesOutline,
  MapOutline,
  PricetagsOutline,
  SparklesOutline,
  TextOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { SEARCH_FAQS } from "~/config/seo-pages/illustration_search";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("illustration_search");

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
  { label: "Examples", target: "examples" },
  { label: "Modes", target: "modes" },
  { label: "How it works", target: "how-it-works" },
  { label: "Features", target: "features" },
  { label: "Similar", target: "similar" },
  { label: "FAQ", target: "faq" },
];

// Search example groups. Only things the analysis describes: subject and
// scene, mood, palette, technique and finish, piece type, space for text,
// audience, story and context.
const searchExamples = [
  {
    title: "By subject & scene",
    icon: markRaw(ImagesOutline),
    color: "#06b6d4",
    queries: [
      "a fox reading under a lamp",
      "two characters sitting on a bench",
      "a crowded market street",
    ],
  },
  {
    title: "By mood",
    icon: markRaw(HappyOutline),
    color: "#f59e0b",
    queries: [
      "quiet, calm interiors",
      "mystery in a dark forest",
      "melancholy rainy city at night",
    ],
  },
  {
    title: "By color & palette",
    icon: markRaw(ColorPaletteOutline),
    color: "#ec4899",
    queries: [
      "limited palette posters",
      "soft pastel palettes",
      "night scenes in blue tones",
    ],
  },
  {
    title: "By technique & finish",
    icon: markRaw(BrushOutline),
    color: "#8b5cf6",
    queries: [
      "a fox reading under a lamp, gouache",
      "loose ink sketches of animals",
      "colour roughs for a picture book",
    ],
  },
  {
    title: "By use & layout",
    icon: markRaw(BookOutline),
    color: "#22c55e",
    queries: [
      "spreads with lots of space for text",
      "covers with room for a title",
      "editorial pieces about money and power",
    ],
  },
  {
    title: "Nuanced & broad",
    icon: markRaw(EyeOutline),
    color: "#2563eb",
    queries: [
      "the calm before a storm",
      "childhood memories of summer holidays",
      "a fairy tale from another century",
    ],
  },
];

// How it works steps
const steps = [
  {
    title: "Your pieces are analyzed once",
    description:
      "You choose which pieces to analyze. For each one, Pictoreka writes down what it sees—piece type, finish, technique, style, mood, the story and context, tags, up to five colors, the visible text and the characters—and turns it into vectors that search can compare.",
  },
  {
    title: "Your query is read",
    description:
      "Your description goes into the same space. “Understood as” chips show how Pictoreka read it, and in Adaptive mode your query is enriched with the nuances and related concepts it implies.",
  },
  {
    title: "Results are ranked by relevance",
    description:
      "The pieces closest to your description come first, each with up to three match stars and the tags or passage that matched. In Precise mode, a reasoning step checks your conditions before a piece makes the list.",
  },
  {
    title: "Refine, then move on",
    description:
      "Switch the scope, filter by piece type, finish, technique or mood (and by score, in Your work), set a minimum rating or load more. Send what you found to a moodboard, a collection or the Chat.",
  },
];

// Features
const features = [
  {
    icon: markRaw(ChatbubblesOutline),
    title: "Natural language",
    description:
      "Describe a subject, a moment, a mood or a use—“a cover with room for a title”—in everyday English. No boolean operators, no keyword lists.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(AlbumsOutline),
    title: "Your work, references or both",
    description:
      "Search Everything, only Your work or only References. Each result says which it is; reference scores stay hidden unless you turn them on.",
    color: "#2563eb",
  },
  {
    icon: markRaw(PricetagsOutline),
    title: "Tags in, tags out",
    description:
      "Prefer keywords? Switch to tag search and combine tags to include with tags to exclude: fox, but not snow.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(SparklesOutline),
    title: "See why it surfaced",
    description:
      "“Understood as” chips show how your query was read. Every result shows its match stars and the tags or passage that matched.",
    color: "#22c55e",
  },
  {
    icon: markRaw(FunnelOutline),
    title: "Filters from the analysis",
    description:
      "Narrow results by what the analysis reads—piece type, finish, technique, style, mood. In Your work, filter by score too.",
    color: "#ec4899",
  },
  {
    icon: markRaw(TextOutline),
    title: "Text in your pieces",
    description:
      "Titles, lettering, speech balloons and signs are transcribed and tagged, so search finds them through those tags. There's no exact-phrase search.",
    color: "#06b6d4",
  },
];

// Search modes (Broad / Adaptive / Precise)
const searchModes = [
  {
    kicker: "Broad",
    title: "Broad search",
    description:
      "Fast and associative: your words are compared with what the analysis read in each piece. Best for moods, color, composition and overall style—when you're exploring rather than looking for one exact piece.",
    example: "minimal pieces with lots of empty space",
    color: "#a78bfa",
  },
  {
    kicker: "Adaptive",
    title: "Adaptive search",
    description:
      "For looser ideas, metaphors and cultural references. Your query is enriched with the nuances and related concepts it implies, so a phrase like 'a fairy tale from another century' carries more than its words. It keeps Broad's reach and adds the vocabulary your idea brings with it.",
    example: "a fairy tale from another century",
    color: "var(--lx-accent)",
  },
  {
    kicker: "Precise",
    title: "Precise search",
    description:
      "Slower and stricter. Instead of only ranking candidates by closeness, a reasoning step checks each one against the conditions in your description. Best for concrete subjects and details.",
    example: "a child holding a red balloon, seen from behind",
    color: "var(--lx-ok)",
  },
];

const activeMode = ref(0);

// Find similar: the four kinds of similarity on a piece's page.
const similarPoints = [
  {
    icon: markRaw(GridOutline),
    color: "#2563eb",
    title: "General",
    text: "subject, characters and overall style",
  },
  {
    icon: markRaw(BookOutline),
    color: "#8b5cf6",
    title: "Narrative",
    text: "what's happening, who's in it and how the scene feels",
  },
  {
    icon: markRaw(MapOutline),
    color: "#22c55e",
    title: "Context",
    text: "places, symbols and worlds",
  },
  {
    icon: markRaw(ColorPaletteOutline),
    color: "#f59e0b",
    title: "Chromatic",
    text: "the palette and how color is spread",
  },
];

// FAQs (shared with the FAQPage JSON-LD)
const faqs = SEARCH_FAQS;

const config = useRuntimeConfig();
const { isOpenMode, joinButtonLabel } = useRegistrationMode();

// Navigation
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "illustration_search_page");
  window.open(`${config.public.appUrl}/demo/search`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", "illustration_search_page");
  if (isOpenMode.value) {
    window.open(`${config.public.appUrl}/auth`, "_blank");
  } else {
    showRequestDialog.value = true;
  }
};

const onRequestSuccess = () => {
  showRequestDialog.value = false;
};

const onFaqToggle = (index, isOpen) => {
  trackEvent("faq_toggle", {
    page: "illustration_search",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  trackEvent("page_view", {
    page: "illustration_search",
    page_title:
      "AI Search for Illustrators: Find Any Piece by Describing It | Pictoreka",
  });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
/* ── Search examples: intro beside a list of query rows ────── */
.search-examples {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(32px, 5vw, 88px);
  align-items: start;
}

.search-examples__intro {
  position: sticky;
  top: calc(var(--lx-nav-offset) + 32px);
}

.search-examples__list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--lx-line-2);
}

.search-examples__row {
  display: grid;
  gap: 0.8rem;
  padding: 1.4rem 0;
  border-bottom: 1px solid var(--lx-line-2);
}

.search-examples__label {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-family: var(--lx-font-display);
  font-size: 1.22rem;
  font-weight: 380;
  letter-spacing: -0.02em;
  color: var(--lx-text);
}

.search-examples__icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: color-mix(in srgb, currentColor 12%, transparent);
  border: 1px solid color-mix(in srgb, currentColor 26%, transparent);
}

.search-queries {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.search-queries li {
  padding: 0.5rem 0.85rem;
  border-radius: var(--lx-radius-sm);
  background: var(--lx-surface-2);
  border: 1px solid var(--lx-line);
  font-family: var(--lx-font-display);
  font-style: italic;
  font-weight: 340;
  font-size: 1.02rem;
  line-height: 1.4;
  color: var(--lx-text-2);
}

/* ── Search modes: tabs on the left, results on the right ──── */
.search-modes {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(32px, 4.5vw, 72px);
  align-items: center;
}

.search-panel__title {
  font-family: var(--lx-font-display);
  font-size: 1.6rem;
  font-weight: 360;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--lx-text);
}

.search-panel__text {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--lx-text-2);
}

.search-mode-example {
  display: grid;
  gap: 0.35rem;
  margin-top: 0.4rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--lx-line);
  font-size: var(--lx-fs-sm);
  line-height: 1.5;
  color: var(--lx-text);
}

.search-mode-example span {
  font-size: var(--lx-fs-eyebrow);
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--lx-text-3);
}

.search-mode-example em {
  font-family: var(--lx-font-display);
  font-size: 1.08rem;
}

.search-alt {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  margin-top: clamp(40px, 5vw, 64px);
  padding: clamp(28px, 4.5vw, 64px);
}

.search-alt__copy {
  display: grid;
  gap: 1.25rem;
}

.search-alt__text {
  font-size: var(--lx-fs-body);
  line-height: 1.75;
  color: var(--lx-text-2);
}

.search-alt__note {
  padding-top: 1.1rem;
  border-top: 1px solid var(--lx-line);
  font-size: var(--lx-fs-sm);
  line-height: 1.7;
  color: var(--lx-text-3);
}

.search-alt__note strong {
  color: var(--lx-text-2);
  font-weight: 600;
}

/* ── Find similar (MediaSplitSection's layout) ─────────────── */
@media (min-width: 1024px) {
  .lx-split--reverse .lx-split__visual {
    order: -1;
  }
}

.search-sim {
  margin-top: 0.5rem;
}

.search-sim__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: var(--lx-surface-3);
  border: 1px solid var(--lx-line);
}

@media (max-width: 1023px) {
  .search-alt,
  .search-examples,
  .search-modes {
    grid-template-columns: minmax(0, 1fr);
  }

  .search-examples__intro {
    position: relative;
    top: auto;
  }

  /* On phones and tablets the capture comes first. */
  .search-modes__shot {
    order: -1;
  }
}
</style>
