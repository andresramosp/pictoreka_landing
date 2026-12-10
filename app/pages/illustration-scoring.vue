<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="illustration_scoring_page" :links="navLinks" />

        <PageHero eyebrow="AI illustration scoring & ranking · Your work only">
          <template #title>
            Score your own work,
            <em class="lx-accent">surface your best pieces</em>
          </template>
          <p>
            Your archive has hundreds of pieces—your portfolio needs twenty.
            Pictoreka scores every piece of your work on
            <strong>Craft, Composition, Aesthetics and Originality</strong>,
            plus Story, Concept, Humor and Readability where a piece has them, so
            you can see which pieces carry your work.
          </p>
          <p>
            Then rank it for the market you're after:
            <strong>Picture book, Editorial, Covers, Comic or Concept
            art</strong>, or weights of your own. Your work is ranked on its own;
            reference scores stay hidden unless you turn them on.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #visual>
            <ShotFrame label="Pictoreka — Scores" ratio="16 / 11">
              <FeatureCarousel :images="slideshowImages" fit="contain" />
            </ShotFrame>
          </template>
        </PageHero>

        <section id="criteria" class="lx-section">
          <div class="lx-container sc-dims">
            <!-- The intro and the capture stay pinned while the list is read. -->
            <div class="sc-dims__side">
              <SectionIntro eyebrow="Scoring criteria" flush>
                <template #title>
                  8 illustration
                  <em class="lx-accent">scoring criteria</em>
                </template>
                <p>
                  Each piece of your work gets a score from 1 to 10 on eight
                  criteria. The four fundamentals apply to every piece; the four
                  bonus criteria add to it where they belong. Story, Concept and
                  Humor only count when a piece has them, so a quiet pattern is
                  never marked down for not telling a joke.
                </p>
              </SectionIntro>
              <div v-reveal="{ variant: 'scale', delay: 120 }">
                <ShotFrame
                  shot="scoring-piece"
                  alt="Pictoreka scores for one piece: Craft, Composition, Aesthetics and Originality, plus the bonus criteria and the overall score under each lens"
                  ratio="16 / 10"
                />
              </div>
            </div>
            <ul class="lx-list lx-list--rich">
              <li v-for="item in criteria" :key="item.title">
                <span class="lx-icon-tile" :style="{ color: item.color }">
                  <n-icon size="18"><component :is="item.icon" /></n-icon>
                </span>
                <span class="lx-list__copy">
                  <strong
                    >{{ item.title }}
                    <span class="sc-group">{{ item.group }}</span></strong
                  >
                  <span>{{ item.description }}</span>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section id="lenses" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Market lenses" align="center">
              <template #title>
                Six lenses,
                <em class="lx-accent">one for each market</em>
              </template>
              <p>
                A picture-book editor and an art director at a magazine don't
                look for the same thing. A lens weighs the eight scores for a
                market and ranks your work the way that market would read it.
              </p>
            </SectionIntro>
            <PageGrid :items="lenses" :columns="3" />

            <div v-reveal="120" class="lx-card sc-custom">
              <div class="sc-custom__copy">
                <h3 class="lx-title lx-title--md">
                  Not your market?
                  <em class="lx-accent">Set your own weights.</em>
                </h3>
                <p class="sc-custom__text">
                  The Custom lens gives you a weight for every criterion. A
                  weight of 0 leaves a criterion out; Story, Concept and Humor
                  still only count where a piece has them. Save the mixes you
                  use as presets—up to 20—and switch between them from Rank by.
                </p>
                <p class="sc-custom__note">
                  The built-in weights are described here rather than given as
                  numbers, because we keep refining them.
                </p>
              </div>
              <ShotFrame
                shot="scoring-custom-lens"
                alt="Pictoreka Custom lens: a weight slider per criterion and saved presets"
                ratio="4 / 3"
              />
            </div>
          </div>
        </section>

        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                How <em class="lx-accent">scoring</em> works
              </template>
              <p>
                Eight scores per piece, a lens to weigh them, and rankings that
                compare like with like.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="features" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Features" align="center">
              <template #title>
                Ranking built for
                <em class="lx-accent">a body of work</em>
              </template>
              <p>
                It doesn't check resolution or file quality. It reads what a
                piece does—how it's drawn, arranged and told—and helps you choose
                between your own pieces.
              </p>
            </SectionIntro>
            <PageGrid :items="features" :columns="3" />
          </div>
        </section>

        <!-- The next step after a ranking: Report & Patterns. -->
        <section id="patterns" class="lx-section">
          <div class="lx-container lx-split lx-split--media">
            <div class="lx-split__copy">
              <SectionIntro eyebrow="Report & Patterns" flush>
                <template #title>
                  A score per piece is a start.
                  <em class="lx-accent">Your work as a whole is next.</em>
                </template>
                <p>
                  Scores rank pieces one at a time. The Report steps back: each
                  criterion's average, consistency, distribution and evolution
                  over time. From 100 analyzed pieces of your work, Patterns
                  find the styles and motifs, narratives and contexts you keep
                  coming back to—and any of them can be saved as a collection.
                </p>
              </SectionIntro>
              <div v-reveal="200" class="lx-actions">
                <LxButton to="/illustration-organizer/#reports">
                  See Report & Patterns
                </LxButton>
                <LxButton variant="ghost" icon="play" @click="goToReportDemo">
                  Try the Demo
                </LxButton>
              </div>
            </div>
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              v-scroll-progress="{ from: 1, to: 0.3, disableBelow: 760 }"
              class="lx-split__visual"
            >
              <ShotFrame
                class="lx-zoom"
                shot="scoring-report"
                alt="Pictoreka Report: score averages, consistency, distribution and evolution of your work"
                ratio="16 / 10"
              />
            </div>
          </div>
        </section>

        <FaqSection :faqs="faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>Everything you need to know about scoring and ranking your illustration</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Your best pieces
            <em class="lx-accent">deserve to be found.</em>
          </template>
          <p>
            Let Pictoreka score your work and rank it for the market you're
            after, and walk into the next pitch knowing which pieces to lead
            with.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Ready to build a portfolio from your top pieces?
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
  AlbumsOutline,
  BarChartOutline,
  BookOutline,
  BrushOutline,
  BulbOutline,
  ColorPaletteOutline,
  EyeOutline,
  FlashOutline,
  HappyOutline,
  LayersOutline,
  SearchOutline,
} from "@vicons/ionicons5";
import Trophy20Regular from "@vicons/fluent/es/Trophy20Regular.js";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { SCORING_FAQS } from "~/config/seo-pages/illustration_scoring";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("illustration_scoring");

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
  { label: "Criteria", target: "criteria" },
  { label: "Lenses", target: "lenses" },
  { label: "How it works", target: "how-it-works" },
  { label: "Features", target: "features" },
  { label: "Patterns", target: "patterns" },
  { label: "FAQ", target: "faq" },
];

// Shot keys (app/config/shots); a placeholder shows until they're captured.
const slideshowImages = ["scoring-panel", "scoring-ranking", "scoring-report"];

// The eight criteria, as the analysis defines them
// (pictoreka_api/config/illustration_schema.ts).
const criteria = [
  {
    icon: markRaw(BrushOutline),
    title: "Craft",
    group: "Fundamental",
    description:
      "Command of drawing: shapes, proportion and anatomy, perspective, light and value, medium and finish. Judged within the style you chose and for the stage the piece is at—a sketch is judged as a sketch.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(LayersOutline),
    title: "Composition",
    group: "Fundamental",
    description:
      "How the image is arranged: balance, rhythm and the path the eye follows. In graphic pieces, the hierarchy between text and image and the use of empty space.",
    color: "#2563eb",
  },
  {
    icon: markRaw(ColorPaletteOutline),
    title: "Aesthetics",
    group: "Fundamental",
    description: "Immediate visual appeal: color, light and harmony.",
    color: "#ec4899",
  },
  {
    icon: markRaw(FlashOutline),
    title: "Originality",
    group: "Fundamental",
    description: "A voice of its own, and a solution not seen before.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(BookOutline),
    title: "Story",
    group: "Bonus",
    description:
      "It tells something that happens: characters, a moment, a story. Doesn't count when a piece has none.",
    color: "#22c55e",
  },
  {
    icon: markRaw(BulbOutline),
    title: "Concept",
    group: "Bonus",
    description:
      "An idea beyond what it shows: a metaphor, a symbol, a double reading, a clever solution—criticism through a visual idea included. Doesn't count when a piece has none.",
    color: "#e11d48",
  },
  {
    icon: markRaw(HappyOutline),
    title: "Humor",
    group: "Bonus",
    description:
      "Wit, irony, playfulness. Doesn't count when a piece has none.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(EyeOutline),
    title: "Readability",
    group: "Bonus",
    description:
      "It reads fast and at thumbnail size: silhouette, separation from the background, value contrast, hierarchy. When there's text, it reads at a glance and the most important words come first.",
    color: "#34d399",
  },
];

// Market lenses. Weights are provisional: described, never given as numbers.
const lenses = [
  {
    kicker: "Lens",
    title: "General",
    description:
      "Only the four fundamentals count, with Craft weighing most. The overall score you see by default.",
    color: "#9a98a0",
  },
  {
    kicker: "Lens",
    title: "Picture book",
    description:
      "Aesthetics weighs more, and Story counts too: appeal first, then the moment a spread tells.",
    color: "#f59e0b",
  },
  {
    kicker: "Lens",
    title: "Editorial",
    description:
      "Originality weighs more; Concept and Readability count too. The idea is what sells an editorial piece.",
    color: "#e11d48",
  },
  {
    kicker: "Lens",
    title: "Covers",
    description:
      "Composition and Aesthetics weigh more; Readability and Concept count too. A cover has to work at a glance.",
    color: "#2563eb",
  },
  {
    kicker: "Lens",
    title: "Comic",
    description:
      "Composition weighs more; Story and Readability count too. Staging and clarity over polish.",
    color: "#22c55e",
  },
  {
    kicker: "Lens",
    title: "Concept art",
    description:
      "Originality and Craft weigh more; no bonus criteria. Design invention over a finished, pleasing image.",
    color: "#8b5cf6",
  },
];

// How it works steps
const steps = [
  {
    title: "Each piece of your work is analyzed",
    description:
      "When you analyze a piece, an AI vision model reads it and scores it from 1 to 10 on the eight criteria, against a written definition of each one. It also records the piece type and finish.",
  },
  {
    title: "A lens weighs the scores",
    description:
      "The overall score is a weighted mean. Each lens shifts the weights for its market; an absent Story, Concept or Humor is left out. Switching lens re-ranks your work without analyzing anything again.",
  },
  {
    title: "Rankings compare like with like",
    description:
      "Rank by one or more criteria or by a lens, best or worst first. Pieces are grouped by type and finish—Book · Finished, Cover · Colour rough—so a sketch never competes with a final cover.",
  },
  {
    title: "Scores feed the rest",
    description:
      'Each piece shows its score under every lens and its place in its group. The <a href="/illustration-organizer/#reports">Report</a> follows your scores over time, and the <a href="/illustration-portfolio-builder/">Portfolio Builder</a> and the <a href="/illustration-chat/">Chat</a> rank with the same scores.',
    html: true,
  },
];

// Features
const features = [
  {
    icon: markRaw(Trophy20Regular),
    title: "Surface forgotten pieces",
    description:
      "Rank years of work and find the pieces you'd forgotten. Or flip to worst first to see what to retire from your portfolio.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(SearchOutline),
    title: "Score and search combined",
    description:
      "Search Your work and filter the results by score on any criterion: your best-composed covers, your strongest stories.",
    color: "#2563eb",
  },
  {
    icon: markRaw(BarChartOutline),
    title: "Track your progress",
    description:
      "The Report shows each criterion's average, consistency, distribution and evolution, so you can see what has grown and what needs attention.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(LayersOutline),
    title: "Like with like",
    description:
      "Grouped by piece type · finish: a book illustration competes with book illustrations, a sketch with sketches. Turn grouping off whenever you want one list.",
    color: "#22c55e",
  },
  {
    icon: markRaw(AlbumsOutline),
    title: "References stay out",
    description:
      "References are analyzed so you can search and compare them. Their scores start hidden, and even turned on they're ranked only among themselves: only your work competes with your work.",
    color: "#ec4899",
  },
  {
    icon: markRaw(FlashOutline),
    title: "Instant re-ranking",
    description:
      "Switch criteria or lens and the order changes at once: Story for a picture-book pitch, Readability for covers—without analyzing again.",
    color: "#06b6d4",
  },
];

// FAQs (shared with the FAQPage JSON-LD)
const faqs = SCORING_FAQS;

const config = useRuntimeConfig();
const { isOpenMode, joinButtonLabel } = useRegistrationMode();

// Navigation
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "illustration_scoring_page");
  window.open(`${config.public.appUrl}/demo/library/work`, "_blank");
};

const goToReportDemo = () => {
  trackUserAction("navigate_to_demo", "illustration_scoring_page", "report");
  window.open(`${config.public.appUrl}/demo/report`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", "illustration_scoring_page");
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
    page: "illustration_scoring",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  trackEvent("page_view", { page: "illustration_scoring" });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
/* ── Criteria: pinned intro + capture beside the list ──────── */
.sc-dims {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 88px);
  align-items: start;
}

.sc-dims__side {
  position: sticky;
  top: calc(var(--lx-nav-offset) + 24px);
  display: grid;
  gap: clamp(28px, 3vw, 40px);
}

.sc-group {
  margin-left: 0.5rem;
  font-size: var(--lx-fs-eyebrow);
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lx-text-3);
}

/* ── Custom lens: copy beside its capture ──────────────────── */
.sc-custom {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  margin-top: clamp(40px, 5vw, 64px);
  padding: clamp(28px, 4.5vw, 64px);
}

.sc-custom__copy {
  display: grid;
  gap: 1.25rem;
}

.sc-custom__text {
  font-size: var(--lx-fs-body);
  line-height: 1.75;
  color: var(--lx-text-2);
}

.sc-custom__note {
  padding-top: 1.1rem;
  border-top: 1px solid var(--lx-line);
  font-size: var(--lx-fs-sm);
  line-height: 1.7;
  color: var(--lx-text-3);
}

@media (max-width: 1023px) {
  .sc-dims,
  .sc-custom {
    grid-template-columns: minmax(0, 1fr);
  }

  .sc-dims__side {
    position: relative;
    top: auto;
  }
}
</style>
