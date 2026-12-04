<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="portfolio_builder_page" :links="navLinks" />

        <PageHero eyebrow="Illustration portfolio builder">
          <template #title>
            Your next portfolio is
            <em class="lx-accent">already in your work</em>
          </template>
          <p>
            Picking twenty pieces out of years of work for a pitch, an agency or
            a publisher takes days, and the hardest part is seeing your own
            pieces as a set. Pictoreka builds the portfolio
            <strong>from your work only</strong>—by hand, in conversation with
            the Chat, or with an <strong>AI assisted</strong> wizard that weighs
            every analyzed piece through the market lens you choose.
          </p>
          <p>
            Set a size between 10 and 40 pieces, describe the theme, pick a lens
            such as Picture book or Editorial and a coherence mode, and
            Pictoreka proposes the selection. Then arrange it, export it as a
            PDF, or publish it on your own page.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #visual>
            <!-- Captures have mixed shapes, so the frame is fixed and each
                 one is shown whole inside it. -->
            <ShotFrame label="Pictoreka — Portfolios" ratio="16 / 10.4">
              <FeatureCarousel :images="slideshowImages" fit="contain" />
            </ShotFrame>
          </template>
        </PageHero>

        <section id="use-cases" class="lx-section">
          <div class="lx-container lx-beside">
            <SectionIntro eyebrow="Use cases" flush>
              <template #title>
                One body of work,
                <em class="lx-accent">many portfolios</em>
              </template>
              <p>
                A picture-book pitch and an editorial portfolio ask for
                different pieces from the same archive. Change the lens, the
                coherence mode and the filters, and the same builder answers a
                different brief.
              </p>
            </SectionIntro>
            <ul v-reveal="120" class="lx-list lx-list--rich">
              <li v-for="item in usecases" :key="item.title">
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

        <section id="ways" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Three ways to start" align="center">
              <template #title>
                By hand, in conversation,
                <em class="lx-accent">or built for you</em>
              </template>
              <p>
                Every new portfolio starts with the same question: how much do
                you want to choose yourself? Pick the way that suits the brief;
                you can rework the result by hand afterwards in all three.
              </p>
            </SectionIntro>
            <ul class="lx-columns">
              <li
                v-for="(way, i) in ways"
                :key="way.title"
                v-reveal="i * 80"
                class="lx-column"
              >
                <span class="lx-icon-tile" :style="{ color: way.color }">
                  <n-icon size="18"><component :is="way.icon" /></n-icon>
                </span>
                <h3 class="lx-column__title">{{ way.title }}</h3>
                <p class="lx-column__text">{{ way.description }}</p>
                <span class="pb-tag">{{ way.tag }}</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                How the AI assisted builder
                <em class="lx-accent">works</em>
              </template>
              <p>
                A short wizard turns your analyzed work into a portfolio in five
                steps. It needs about seven analyzed pieces of your work for
                every piece in the portfolio—140 for a portfolio of 20—and tells
                you before you start if there aren't enough.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="features" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Features" align="center">
              <template #title>
                Built to choose
                <em class="lx-accent">illustration</em>
              </template>
              <p>
                Not a template gallery. A selection engine that reads your
                pieces the way an art director would—craft, composition, story,
                concept, readability—through the lens of the market you're
                pitching to, while you keep the last word.
              </p>
            </SectionIntro>
            <PageGrid :items="features" :columns="3" />
          </div>
        </section>

        <!-- Arrange & export: the portfolio's own page. -->
        <section id="arrange" class="lx-section">
          <div class="lx-container lx-split lx-split--media">
            <div class="lx-split__copy">
              <SectionIntro eyebrow="Arrange & export" flush>
                <template #title>
                  Make it yours,
                  <em class="lx-accent">then take it anywhere</em>
                </template>
                <p>
                  Whichever way a portfolio starts, it ends on the same page: a
                  justified grid that keeps each piece whole, in the order you
                  decide.
                </p>
              </SectionIntro>
              <ul v-reveal="160" class="lx-list">
                <li v-for="point in arrangePoints" :key="point">
                  <span class="lx-tick" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              class="lx-split__visual"
            >
              <ShotFrame shot="portfolio-builder" ratio="16 / 10" />
            </div>
          </div>
        </section>

        <!-- Publish: the public pages under the user's name. -->
        <section id="publish" class="lx-section">
          <div class="lx-container lx-split lx-split--media lx-split--reverse">
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              class="lx-split__visual"
            >
              <ShotFrame shot="portfolio-public" ratio="16 / 10" />
            </div>
            <div class="lx-split__copy">
              <SectionIntro eyebrow="Publish" flush>
                <template #title>
                  One link to send
                  <em class="lx-accent">to an art director</em>
                </template>
                <p>
                  Click Share and choose a username the first time. Your
                  portfolio gets a public page—<code>/your-name/portfolio-name</code>—and
                  <code>/your-name</code> gathers every portfolio you publish,
                  with a menu to move between them.
                </p>
              </SectionIntro>
              <ul v-reveal="160" class="lx-list">
                <li v-for="point in publishPoints" :key="point">
                  <span class="lx-tick" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
              <div v-reveal="200" class="lx-actions">
                <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
              </div>
            </div>
          </div>
        </section>

        <FaqSection :faqs="faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>Everything you need to know about building an illustration portfolio</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Your next portfolio is
            <em class="lx-accent">already in your work.</em>
          </template>
          <p>
            Stop second-guessing which pieces belong. Let Pictoreka read your
            work through the lens of the brief, propose a selection, and leave
            the final say to you.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Want to see how your pieces are scored?
            <NuxtLink to="/illustration-scoring/">See how scoring works</NuxtLink>
            <span class="lx-sep" aria-hidden="true">·</span>
            <NuxtLink to="/illustration-chat/">Meet the Chat</NuxtLink>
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
  LayersOutline,
  BarChartOutline,
  ChatbubblesOutline,
  CreateOutline,
  SparklesOutline,
  FunnelOutline,
  CopyOutline,
  GitBranchOutline,
  FlashOutline,
  BookOutline,
  NewspaperOutline,
  BriefcaseOutline,
  ChatboxEllipsesOutline,
  ColorPaletteOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { PORTFOLIO_FAQS } from "~/config/seo-pages/illustration_portfolio_builder";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("illustration_portfolio_builder");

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
  { label: "Use cases", target: "use-cases" },
  { label: "Three ways", target: "ways" },
  { label: "How it works", target: "how-it-works" },
  { label: "Features", target: "features" },
  { label: "Publish", target: "publish" },
  { label: "FAQ", target: "faq" },
];

// Hero slideshow: the wizard's steps, then the published portfolio.
const slideshowImages = [
  "portfolio-modes",
  "portfolio-filters",
  "portfolio-weights",
  "portfolio-ai",
  "portfolio-public",
];

// Use cases
const usecases = [
  {
    icon: markRaw(BookOutline),
    title: "Picture-book pitch",
    description:
      "Use the Picture book lens and Narrative coherence to gather the spreads and covers that tell a story, and leave sketches out by filtering on finish.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(NewspaperOutline),
    title: "Editorial portfolio",
    description:
      "The Editorial lens leans on concept as well as craft. Pick Heterogeneous to show range, or Visual to show one recognizable voice.",
    color: "#2563eb",
  },
  {
    icon: markRaw(BriefcaseOutline),
    title: "Agency submission",
    description:
      "A tight 10–15 pieces in one style: Visual coherence, finished pieces only, and the technique you want to be booked for.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(ChatboxEllipsesOutline),
    title: "Comic samples",
    description:
      "The Comic lens weighs story and readability. Filter on comic pages, or on a collection that holds one series, to send samples that read.",
    color: "#22c55e",
  },
  {
    icon: markRaw(ColorPaletteOutline),
    title: "Concept-art reel",
    description:
      "The Concept art lens, with Chromatic coherence for a world that shares one palette, or Heterogeneous to show the breadth of your designs.",
    color: "#ec4899",
  },
];

// The three ways to start (the wizard's first step).
const ways = [
  {
    icon: markRaw(CreateOutline),
    title: "Manual",
    description:
      "Name it and start from an empty portfolio, then add every piece yourself from your work. Nothing is scored or chosen for you.",
    tag: "Free",
    color: "#22c55e",
  },
  {
    icon: markRaw(ChatbubblesOutline),
    title: "Chat assisted",
    description:
      "Describe the direction and curate in conversation: the Chat shows rounds of pieces from your work, you tick the ones that earn their place, and the selection becomes the portfolio. On desktop.",
    tag: "Uses credits",
    color: "#2563eb",
  },
  {
    icon: markRaw(SparklesOutline),
    title: "AI assisted",
    description:
      "A guided wizard: name and theme, size, filters, weights and coherence. Pictoreka evaluates your analyzed work and curates the selection for you.",
    tag: "Uses credits",
    color: "#8b5cf6",
  },
];

// How it works — the AI assisted wizard, condensed.
const steps = [
  {
    title: "Name it and describe the theme",
    description:
      'Give the portfolio a name and, if you like, a theme in plain words—"children and animals in warm, quiet scenes". The theme is a soft bias, not a filter.',
  },
  {
    title: "Choose a size, narrow the pool",
    description:
      "Between 10 and 40 pieces, in steps of 5. Optionally narrow the pool by visual aspects (type of piece, finish, technique, style…), upload dates or collections.",
  },
  {
    title: "Pick a lens or set the weights",
    description:
      "Choose one of six market lenses—General, Picture book, Editorial, Covers, Comic, Concept art—or Custom, and weigh Craft, Composition, Story, Readability and the rest yourself.",
  },
  {
    title: "Pick a coherence mode",
    description:
      "Flexible, Visual, Chromatic, Narrative or Heterogeneous decides how the set holds together. The estimated cost in credits is shown before you build.",
  },
  {
    title: "Let it build, then make it yours",
    description:
      "Pictoreka gathers the candidates, evaluates them in batches and trims the weakest and the redundant. Close the dialog if you like; then reorder, remove, add, or Build Variant.",
  },
];

// Features — what the builder actually does.
const features = [
  {
    icon: markRaw(BarChartOutline),
    title: "Six market lenses",
    description:
      "General, Picture book, Editorial, Covers, Comic and Concept art each weigh the eight criteria differently. Or choose Custom and set the Fundamentals and Bonus weights yourself.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(LayersOutline),
    title: "Five coherence modes",
    description:
      "Flexible (pure quality), Visual (similar style), Chromatic (one palette), Narrative (pieces that tell a story) or Heterogeneous (maximum variety). Same work, five very different portfolios.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(FunnelOutline),
    title: "Filters that know illustration",
    description:
      "Narrow the pool by type of piece, finish, technique, style and the other visual aspects, by upload dates or by collections. All optional, in any combination.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(CopyOutline),
    title: "No near-duplicates",
    description:
      "Two versions of the same piece won't both make the cut: near-duplicates and pieces too similar to the rest are left out before the selection is trimmed to size.",
    color: "#ec4899",
  },
  {
    icon: markRaw(GitBranchOutline),
    title: "Build Variant",
    description:
      "Liked the brief but not the result? Build Variant reopens the wizard with the same settings, ready to tweak, and keeps both portfolios to compare.",
    color: "#22c55e",
  },
  {
    icon: markRaw(FlashOutline),
    title: "Your work only, cost up front",
    description:
      "References never end up in a portfolio. Before an AI assisted build, the wizard checks you have enough analyzed work and shows the estimated cost in credits.",
    color: "#2563eb",
  },
];

const arrangePoints = [
  "Drag pieces to reorder them; remove any with undo",
  "Add pieces from your work at any time",
  "A grid from 1 to 6 columns, with the gap you choose",
  "Export as PDF or JPEG, or download a ZIP of the pieces",
];

const publishPoints = [
  "Visitors see the grid exactly as you arranged it",
  "Any piece opens in a lightbox",
  "Only your work is ever shown, with a small “Made with Pictoreka”",
  "Stop sharing whenever you want",
];

// FAQs — one array, also used for the FAQPage JSON-LD.
const faqs = PORTFOLIO_FAQS;

// Runtime config
const config = useRuntimeConfig();

const { isOpenMode, joinButtonLabel } = useRegistrationMode();

// Navigation
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "portfolio_builder_page");
  window.open(`${config.public.appUrl}/demo/portfolios`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", "portfolio_builder_page");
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
    page: "illustration_portfolio_builder",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  trackEvent("page_view", { page: "illustration_portfolio_builder" });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
.pb-tag {
  align-self: flex-start;
  margin-top: 0.2rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--lx-line);
  background: var(--lx-surface-2);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--lx-text-2);
}

.lx-split code {
  font-family: var(--lx-font-mono, ui-monospace, monospace);
  font-size: 0.92em;
  color: var(--lx-text);
  white-space: nowrap;
}

@media (max-width: 640px) {
  .lx-columns {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
