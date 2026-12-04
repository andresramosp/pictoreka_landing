<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="illustration_chat_page" :links="navLinks" />

        <PageHero eyebrow="AI assistant · Chat">
          <template #title>
            Chat with your illustration library:
            <em class="lx-accent">a second pair of eyes on your work</em>
          </template>
          <p>
            Ask in plain language and Pictoreka's Chat answers with the pieces
            it means. It searches your work and your references
            <NuxtLink to="/illustration-search/">by description</NuxtLink>,
            reads the analysis of every piece, ranks your own work through a
            market lens and looks at your body of work as a whole. It always
            tells you which pieces are yours and which are references.
          </p>
          <template #actions>
            <LxButton icon="external" @click="goToApp">
              Try the Chat
            </LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #note>
            <span class="lx-status"
              >No credit card required · Free to start</span
            >
          </template>
          <template #visual>
            <!-- Each frame only plays while visible, so the hidden one never
                 starts. -->
            <ShotFrame
              class="chat-hero-video--desktop"
              shot="chat-video"
              alt="Pictoreka's Chat answering a question about an illustration library with pieces of work and references"
              ratio="16 / 9"
            />
            <ShotFrame
              class="chat-hero-video--mobile"
              shot="chat-video-mobile"
              alt="Pictoreka's Chat answering a question about an illustration library with pieces of work and references"
              ratio="4 / 5"
            />
          </template>
        </PageHero>

        <section id="examples" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="What you can ask" align="center">
              <template #title>
                Ask about your work
                <em class="lx-accent">and the references behind it</em>
              </template>
              <p>
                More than a search box. The Chat plans what to look for, reads
                what it finds and answers with a short text and the pieces,
                grouped and named, in whatever language you write.
              </p>
            </SectionIntro>
            <div class="chat-examples">
              <div v-reveal class="chat-examples__side">
                <div
                  class="lx-tabs"
                  role="tablist"
                  aria-label="What you can ask"
                >
                  <button
                    v-for="(group, i) in conversationExamples"
                    :id="`chat-tab-${i}`"
                    :key="group.title"
                    type="button"
                    role="tab"
                    class="lx-tab"
                    :class="{ 'is-active': activeExample === i }"
                    :aria-selected="activeExample === i"
                    :aria-controls="`chat-panel-${i}`"
                    @click="activeExample = i"
                  >
                    <n-icon size="16"><component :is="group.icon" /></n-icon>
                    {{ group.title }}
                  </button>
                </div>

                <!-- Every panel stays in the DOM so all the copy is indexable. -->
                <div
                  v-for="(group, i) in conversationExamples"
                  v-show="activeExample === i"
                  :id="`chat-panel-${i}`"
                  :key="group.title"
                  class="lx-panel"
                  role="tabpanel"
                  :aria-labelledby="`chat-tab-${i}`"
                >
                  <ul class="chat-prompts">
                    <li v-for="query in group.queries" :key="query">
                      “{{ query }}”
                    </li>
                  </ul>
                </div>
              </div>

              <div
                v-reveal="{ variant: 'scale', delay: 120 }"
                class="chat-examples__shot"
              >
                <ShotFrame label="Pictoreka — Chat" ratio="16 / 11">
                  <FeatureCarousel :images="exampleImages" fit="contain" />
                </ShotFrame>
              </div>
            </div>
          </div>
        </section>

        <section id="features" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Features" align="center">
              <template #title>
                What the Chat does
                <em class="lx-accent">with your library</em>
              </template>
              <p>
                It does not stop at finding pieces. It reads them, ranks your
                work, profiles your body of work and turns an answer into a
                collection or a moodboard when you say so.
              </p>
            </SectionIntro>
            <PageGrid :items="features" :columns="3" />
          </div>
        </section>

        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                How the Chat
                <em class="lx-accent">answers</em>
              </template>
              <p>
                The same search, analysis and scores as the rest of Pictoreka,
                put together for one question.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              v-scroll-progress="{ from: 1, to: 0.3, disableBelow: 760 }"
              class="chat-diagram"
            >
              <ShotFrame
                class="lx-zoom"
                shot="chat-actions"
                alt="A Chat answer in Pictoreka: pieces in named groups, each marked as your work or a reference, with suggested actions underneath"
                ratio="16 / 10"
              />
            </div>
          </div>
        </section>

        <section id="engines" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Same library, more ways in" align="center">
              <template #title>
                Built on the same
                <em class="lx-accent">search and scoring engines</em>
              </template>
              <p>
                Every answer draws on Pictoreka's own search index and on the
                scores of your work. Prefer a focused screen to a conversation?
                The same engines are there directly.
              </p>
            </SectionIntro>

            <div class="chat-cross">
              <NuxtLink
                v-for="(link, index) in crossLinks"
                :key="link.to"
                v-reveal="index * 90"
                :to="link.to"
                class="chat-cross__item"
                @click="link.onClick?.()"
              >
                <span class="chat-cross__icon" :style="{ color: link.color }">
                  <n-icon size="20"><component :is="link.icon" /></n-icon>
                </span>
                <span class="chat-cross__title">
                  {{ link.label }}
                  <n-icon size="16"><ArrowForwardOutline /></n-icon>
                </span>
                <span class="chat-cross__desc">{{ link.text }}</span>
              </NuxtLink>
            </div>
          </div>
        </section>

        <!-- The next step inside Pictoreka: when a conversation turns into a
             selection of your own work, build the portfolio with the Chat. -->
        <section id="next" class="lx-section">
          <div class="lx-container lx-split lx-split--media">
            <div class="lx-split__copy">
              <SectionIntro eyebrow="When it turns into a selection" flush>
                <template #title>
                  Ready to show it?
                  <em class="lx-accent">Build the portfolio with the Chat.</em>
                </template>
                <p>
                  The Portfolio Builder has a Chat-assisted mode: you give it a
                  name and a brief, and the Chat proposes pieces of your own
                  work round by round. You keep the good ones, ask for more, and
                  create the portfolio when you have enough. References never
                  go in.
                </p>
              </SectionIntro>
              <div v-reveal="200" class="lx-actions">
                <LxButton to="/illustration-portfolio-builder/">
                  See the Portfolio Builder
                </LxButton>
                <NuxtLink to="/illustration-moodboard/" class="lx-link">
                  Or lay it on a Moodboard
                  <n-icon size="15"><ArrowForwardOutline /></n-icon>
                </NuxtLink>
              </div>
            </div>
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              v-scroll-progress="{ from: 1, to: 0.3, disableBelow: 760 }"
              class="lx-split__visual"
            >
              <ShotFrame
                class="lx-zoom"
                shot="chat-portfolio-session"
                alt="A Chat-assisted portfolio session in Pictoreka: a round of proposed pieces grouped by the role they would play"
                ratio="16 / 10"
              />
            </div>
          </div>
        </section>

        <FaqSection :faqs="faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>
            What illustrators usually want to know before talking to their
            library. Looking for a piece rather than an opinion? Try
            <NuxtLink to="/illustration-search/"
              >searching your illustrations by description</NuxtLink
            >.
          </p>
        </FaqSection>

        <PageCta>
          <template #title>
            Start talking to
            <em class="lx-accent">your library</em>
          </template>
          <p>
            Find pieces, read your body of work and build selections from the
            same assistant, with your work and your references always told
            apart.
          </p>
          <template #actions>
            <LxButton icon="external" @click="goToApp">
              Try the Chat
            </LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Want to see your whole archive at once?
            <a @click="goToMap">Explore the Map</a>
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
  GridOutline,
  BookOutline,
  LayersOutline,
  AnalyticsOutline,
  BarChartOutline,
  ImagesOutline,
  GitCompareOutline,
  FolderOpenOutline,
  BasketOutline,
  CheckmarkDoneOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { CHAT_FAQS } from "~/config/seo-pages/illustration_chat";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("illustration_chat");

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

const activeExample = ref(0);

// Shot keys (app/config/shots/chat.ts, moodboard.ts); uncaptured ones show a placeholder.
const exampleImages = ["chat-conversation", "moodboard-chat", "chat-empty"];

const navLinks = [
  { label: "Examples", target: "examples" },
  { label: "Features", target: "features" },
  { label: "How it works", target: "how-it-works" },
  { label: "Engines", target: "engines" },
  { label: "FAQ", target: "faq" },
];

// Conversation example groups. Each one is a question the Chat's tools can
// answer today (search, piece info, catalog views, tag counts, collections
// and portfolios).
const conversationExamples = [
  {
    title: "Finding pieces",
    icon: markRaw(SearchOutline),
    queries: [
      "Find my finished spreads that leave clear space for text",
      "Which of my pieces would convince an art director to commission me for editorial work?",
      "Every piece with a fox in it, my work and my references apart",
    ],
  },
  {
    title: "Your references",
    icon: markRaw(ImagesOutline),
    queries: [
      "Find references for a storm at sea: rough water, dark skies, boats in trouble",
      "Pick the references with the most interesting light and color, and tell me what to study in each one",
      "Which of my references are closest to my own work?",
    ],
  },
  {
    title: "Reading your work",
    icon: markRaw(AnalyticsOutline),
    queries: [
      "Which of my pieces don't fit my style?",
      "What technique do I use most, and what do I hardly ever try?",
      "Do I draw more children or more adults?",
    ],
  },
  {
    title: "Selections",
    icon: markRaw(LayersOutline),
    queries: [
      "Which 5 pieces should open my portfolio, and why?",
      "Pick around 12 pieces for a picture book portfolio that show characters and storytelling",
      "Group my winter pieces by palette and give each group a name",
    ],
  },
];

// How it works steps
const steps = [
  {
    title: "Choose what it talks about",
    description:
      "“Talking about” sets the ground: everything, only your work or only your references. Then pick a mode: Scout for a quick, cheaper sweep, Curator for the everyday balance, Curator High for deeper aesthetic judgment.",
  },
  {
    title: "Ask in plain language",
    description:
      "Write as you would to a friend who knows your work, in any language. Attach pieces to ask about them, or type @ to point it at a collection or a portfolio. Follow-up questions keep the thread.",
  },
  {
    title: "It picks the tools for the question",
    description:
      "Searches by description and by similarity, filters by piece type, technique or finish, rankings through a market lens, the analysis of a piece, the profile of your body of work, tag counts, your collections and portfolios. Several at once when the question needs it.",
  },
  {
    title: "You get a short answer and the pieces",
    description:
      "Pieces come back in named groups, each one marked as your work or a reference. Keep the ones you like in the conversation's basket, and use the suggested actions to save them as a collection or lay them on a moodboard.",
  },
];

// Features
const features = [
  {
    icon: markRaw(SearchOutline),
    title: "Search by description, ranked by a lens",
    description:
      "Describe a scene, a mood or a brief. It searches your work and your references, adds filters such as piece type, technique or finish, and when you ask for the strongest it ranks your own work through a lens: General, Picture book, Editorial, Covers, Comic or Concept art.",
    color: "#2563eb",
  },
  {
    icon: markRaw(GitCompareOutline),
    title: "Your work and references, never mixed up",
    description:
      "Every piece the Chat sees says whose it is. It labels them in its answers, never presents another artist's image as yours, and can compare the two: which references sit closest to your work, what they share.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(BarChartOutline),
    title: "A reading of your body of work",
    description:
      "Score averages and consistency, the piece types, techniques and palettes you lean on, the themes and motifs that keep coming back, and how much of a subject there is. Ask for an honest assessment and it answers from your own pieces, not generic tips.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(FolderOpenOutline),
    title: "It knows your collections and portfolios",
    description:
      "Ask what's in a collection, which portfolio holds together better, or to search only inside one of them. Type @ to name it, or leave it to the Chat to find the one you mean.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(BasketOutline),
    title: "Selections you can keep",
    description:
      "Answers come in groups with real names. Tick the pieces you want and they go to the conversation's basket, which the Chat reads too, so “which of these completes my selection?” has an answer.",
    color: "#22c55e",
  },
  {
    icon: markRaw(CheckmarkDoneOutline),
    title: "Actions you confirm",
    description:
      "Under each reply it suggests a few next steps: create a collection, add the pieces to one you have, lay them out on a new moodboard, or open a piece on the Map. Nothing in your library changes until you click.",
    color: "#ec4899",
  },
];

const faqs = CHAT_FAQS;

const config = useRuntimeConfig();
const { isOpenMode, joinButtonLabel } = useRegistrationMode();

// Navigation
const goToApp = () => {
  trackUserAction("navigate_to_app", "illustration_chat_page");
  const appUrl = config.public.appUrl || "https://app.pictoreka.com";
  window.open(`${appUrl}/demo/chat`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", "illustration_chat_page");
  if (isOpenMode.value) {
    window.open(`${config.public.appUrl}/auth`, "_blank");
  } else {
    showRequestDialog.value = true;
  }
};

const goToMap = () => {
  trackUserAction("navigate_to_map", "illustration_chat_page");
  navigateTo("/illustration-organizer/#atlas");
};

const goToSearch = () => {
  trackUserAction("navigate_to_search", "illustration_chat_page");
};

const goToScoring = () => {
  trackUserAction("navigate_to_scoring", "illustration_chat_page");
};

const crossLinks = [
  {
    to: "/illustration-search/",
    label: "Search",
    text: "Describe a piece in plain language and find it in your work or your references, no tagging required.",
    icon: markRaw(SearchOutline),
    color: "#06b6d4",
    onClick: goToSearch,
  },
  {
    to: "/illustration-scoring/",
    label: "Scoring & ranking",
    text: "The same scores and market lenses, ranked and filterable across your own work in the Library.",
    icon: markRaw(BookOutline),
    color: "#f59e0b",
    onClick: goToScoring,
  },
  {
    to: "/illustration-moodboard/",
    label: "Moodboard",
    text: "The same assistant docked to an infinite board, where it reads what you laid out and can split it into collages.",
    icon: markRaw(GridOutline),
    color: "#8b5cf6",
  },
];

const onRequestSuccess = () => {
  showRequestDialog.value = false;
};

const onFaqToggle = (index, isOpen) => {
  trackEvent("faq_toggle", {
    page: "illustration_chat",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  trackEvent("page_view", {
    page: "illustration_chat",
    page_title: "Chat – Pictoreka",
  });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
.chat-hero-video--mobile {
  display: none;
}

@media (max-width: 760px) {
  .chat-hero-video--desktop {
    display: none;
  }

  .chat-hero-video--mobile {
    display: block;
  }
}

/* ── Examples: tabs on the left, a real conversation on the right ── */
.chat-examples {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(32px, 4.5vw, 72px);
  align-items: center;
}

@media (max-width: 1023px) {
  .chat-examples {
    grid-template-columns: minmax(0, 1fr);
  }

  .chat-examples__shot {
    order: -1;
  }
}

.chat-diagram {
  max-width: 1000px;
  margin: clamp(56px, 7vw, 96px) auto 0;
}

.chat-prompts {
  display: grid;
  gap: 0.55rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.chat-prompts li {
  padding: 0.6rem 0.9rem;
  border-radius: var(--lx-radius-sm);
  background: var(--lx-surface-2);
  border: 1px solid var(--lx-line);
  font-family: var(--lx-font-display);
  font-style: italic;
  font-weight: 340;
  font-size: 1.04rem;
  line-height: 1.4;
  color: var(--lx-text-2);
}

/* ── Cross-links to search, scoring and the moodboard ─────── */
.chat-cross {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.chat-cross__item {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(24px, 2.6vw, 36px);
  border-radius: var(--lx-radius-lg);
  border: 1px solid var(--lx-line-2);
  background: var(--lx-surface);
  box-shadow: var(--lx-highlight);
  color: var(--lx-text);
  text-decoration: none;
  transition:
    transform 0.6s var(--lx-ease),
    border-color 0.3s ease,
    background-color 0.3s ease;
}

.chat-cross__item:hover {
  transform: translateY(-4px);
  border-color: var(--lx-line-3);
  background: var(--lx-surface-2);
}

.chat-cross__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-bottom: 0.5rem;
  border-radius: 13px;
  background: var(--lx-surface-3);
  border: 1px solid var(--lx-line);
}

.chat-cross__title {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--lx-font-display);
  font-weight: 380;
  font-size: 1.4rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.chat-cross__title .n-icon {
  transition: transform 0.5s var(--lx-ease);
}

.chat-cross__item:hover .chat-cross__title .n-icon {
  transform: translateX(4px);
}

.chat-cross__desc {
  font-size: 0.94rem;
  line-height: 1.7;
  color: var(--lx-text-2);
}

@media (max-width: 1023px) {
  .chat-cross {
    grid-template-columns: 1fr;
  }
}
</style>
