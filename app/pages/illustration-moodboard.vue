<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="illustration_moodboard_page" :links="navLinks" />

        <PageHero eyebrow="Moodboard · Your work and references · AI on the board">
          <template #title>
            A moodboard built from
            <em class="lx-accent">your work and your references</em>
          </template>
          <p>
            Put your own pieces next to the references that feed them on an
            infinite board. Build it from a theme, arrange it by likeness, grow
            it from any piece with related ones from
            <NuxtLink to="/reference-library/">your library</NuxtLink>, and ask
            a chat that sees the board to split it into collages.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #note>
            <span class="lx-status sb-hero-status">
              No credit card required · Free to start
            </span>
          </template>
          <template #visual>
            <!-- Each frame only plays while visible, so the hidden one never
                 starts. -->
            <ShotFrame
              class="sb-canvas-video--desktop"
              shot="moodboard-video"
              alt="Pictoreka's Moodboard building a board from a theme and arranging it in justified rows"
              ratio="16 / 9"
            />
            <ShotFrame
              class="sb-canvas-video--mobile"
              shot="moodboard-video-mobile"
              alt="Pictoreka's Moodboard building a board from a theme and arranging it in justified rows"
              ratio="4 / 5"
            />
          </template>
        </PageHero>

        <!-- Not a generator -->
        <section id="not-a-generator" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Not a generator" align="center">
              <template #title>
                Other AI moodboards invent the images.
                <em class="lx-accent">This one finds yours.</em>
              </template>
              <p>
                A board of generated pictures shows a direction nobody drew. A
                board of your own pieces and the references you chose shows
                where your work actually comes from, and where it could go.
              </p>
            </SectionIntro>

            <div class="sb-compare">
              <div v-reveal class="lx-card sb-compare__card is-old">
                <h3 class="sb-compare__title">
                  <n-icon size="20"><ColorWandOutline /></n-icon>
                  AI moodboard generators
                </h3>
                <ul class="lx-list">
                  <li v-for="item in generatorTraits" :key="item">
                    <span class="sb-cross" aria-hidden="true" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
              <div v-reveal="120" class="lx-card sb-compare__card is-new">
                <div class="sb-compare__glow" aria-hidden="true" />
                <h3 class="sb-compare__title">
                  <n-icon size="20"><ImagesOutline /></n-icon>
                  Pictoreka Moodboard
                </h3>
                <ul class="lx-list">
                  <li v-for="item in pictorekaTraits" :key="item">
                    <span class="lx-tick" aria-hidden="true" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- The three levels, with the questions you ask at each one -->
        <section id="levels" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="You point, it understands">
              <template #title>
                You never explain
                <em class="lx-accent">which pieces you mean</em>
              </template>
              <p>
                On a board full of pictures, "does this one belong here?" is
                ambiguous, unless the chat can see what you marked. Three nested
                levels turn a gesture on the board into the subject of your
                question.
              </p>
            </SectionIntro>

            <div class="sb-levels">
              <div v-reveal class="sb-levels__side">
                <div class="lx-tabs" role="tablist" aria-label="Levels">
                  <button
                    v-for="(tab, i) in levelTabs"
                    :id="`sb-tab-${i}`"
                    :key="tab.label"
                    type="button"
                    role="tab"
                    class="lx-tab"
                    :class="{ 'is-active': activeLevel === i }"
                    :aria-selected="activeLevel === i"
                    :aria-controls="`sb-panel-${i}`"
                    @click="activeLevel = i"
                  >
                    <n-icon size="16"><component :is="tab.icon" /></n-icon>
                    {{ tab.title }}
                  </button>
                </div>

                <!-- Every panel stays in the DOM so all the copy is indexable. -->
                <div
                  v-for="(tab, i) in levelTabs"
                  v-show="activeLevel === i"
                  :id="`sb-panel-${i}`"
                  :key="tab.label"
                  class="lx-panel"
                  role="tabpanel"
                  :aria-labelledby="`sb-tab-${i}`"
                >
                  <template v-if="tab.level">
                    <p class="sb-panel__kicker">{{ tab.level.kicker }}</p>
                    <p class="sb-panel__text">{{ tab.level.text }}</p>
                    <p class="sb-level-how">
                      <n-icon size="14"><HandLeftOutline /></n-icon>
                      <span>{{ tab.level.how }}</span>
                    </p>
                    <p class="sb-level-example">“{{ tab.level.example }}”</p>
                  </template>

                  <div class="sb-panel__prompts">
                    <h3 class="sb-prompts-title">
                      What you actually ask
                      <em class="lx-accent">a board like this</em>
                    </h3>
                    <p class="sb-prompts-lead">
                      The same question means something different depending on
                      what you marked. Write in whatever language you think in:
                      the chat answers in it.
                    </p>
                    <p class="sb-prompts-label">{{ tab.label }}</p>
                    <ul class="sb-queries">
                      <li v-for="query in tab.queries" :key="query">
                        “{{ query }}”
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div
                v-reveal="{ variant: 'scale', delay: 120 }"
                class="sb-levels__shot"
              >
                <ShotFrame
                  shot="moodboard-chat"
                  alt="The three levels on Pictoreka's Moodboard: the whole board, the focus under the halo and a spotlighted piece, with the moodboard chat open"
                  ratio="16 / 10"
                />
                <p class="sb-levels-footnote">
                  The finest level you marked is the subject of the question.
                  Everything wider than it is context, which is how you already
                  look at a wall of pinned-up sketches and references.
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- How it works -->
        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                How to build a moodboard
                <em class="lx-accent">from your own library</em>
              </template>
              <p>
                Five steps from a theme in your head to a board of pieces you
                can actually work from.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <!-- Board features -->
        <section id="canvas" class="lx-section">
          <div class="lx-container">
            <div class="sb-canvas-head">
              <SectionIntro eyebrow="The board" flush>
                <template #title>
                  Everything the board does
                  <em class="lx-accent">on its own</em>
                </template>
                <p>
                  Before a single word is typed, the Moodboard is already a
                  proper working table: infinite space, real drag and drop, and
                  your whole library one click away from any piece on it.
                </p>
              </SectionIntro>
              <div
                v-reveal="{ variant: 'scale', delay: 120 }"
                v-scroll-progress="{ from: 1, to: 0.3, disableBelow: 760 }"
              >
                <ShotFrame
                  class="lx-zoom"
                  shot="moodboard-board"
                  alt="A moodboard in Pictoreka mixing the illustrator's own pieces with saved references, arranged in justified rows"
                  ratio="16 / 10"
                />
              </div>
            </div>

            <!-- Plain columns, no cards: the page keeps its one card grid
                 for the chat. -->
            <ul class="lx-columns" style="--lx-cols: 4">
              <li
                v-for="(item, i) in canvasFeatures"
                :key="item.title"
                v-reveal="(i % 4) * 80"
                class="lx-column"
              >
                <span class="lx-icon-tile" :style="{ color: item.color }">
                  <n-icon size="18"><component :is="item.icon" /></n-icon>
                </span>
                <h3 class="lx-column__title">{{ item.title }}</h3>
                <p class="lx-column__text">{{ item.description }}</p>
              </li>
            </ul>
          </div>
        </section>

        <!-- Similarity criteria -->
        <section id="similarity" class="lx-section">
          <div class="lx-container sb-similarity">
            <SectionIntro
              eyebrow="Related pieces"
              flush
              class="sb-similarity__intro"
            >
              <template #title>
                Pick any piece on the board and ask for
                <em class="lx-accent">more like it, on your terms</em>
              </template>
              <p>
                "Similar" is not one thing. A reference can share a palette with
                your piece and nothing else. Choose which kind of likeness you
                want, and the strip under the board fills with work and
                references you drag straight up onto it.
              </p>
            </SectionIntro>
            <ul v-reveal="120" class="lx-list lx-list--rich">
              <li v-for="item in criteriaItems" :key="item.title">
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

        <!-- What the chat adds -->
        <section id="chat" class="lx-section">
          <div class="lx-container">
            <SectionIntro
              eyebrow="The board, with the chat open"
              align="center"
            >
              <template #title>
                What changes when the chat
                <em class="lx-accent">is looking at the board</em>
              </template>
              <p>
                The Chat knows your library. The moodboard chat also knows the
                board in front of you, and that turns questions about groups,
                neighbors and gaps into questions it can answer.
              </p>
            </SectionIntro>
            <PageGrid :items="chatPowers" :columns="2" />
          </div>
        </section>

        <!-- Use cases -->
        <section id="use-cases" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Use cases" align="center">
              <template #title>
                What illustrators
                <em class="lx-accent">put on a board</em>
              </template>
              <p>Any job where your work and your references talk to each other.</p>
            </SectionIntro>
            <ul class="lx-columns">
              <li
                v-for="(item, i) in useCaseItems"
                :key="item.title"
                v-reveal="(i % 3) * 80"
                class="lx-column"
              >
                <span class="lx-icon-tile" :style="{ color: item.color }">
                  <n-icon size="18"><component :is="item.icon" /></n-icon>
                </span>
                <h3 class="lx-column__title">{{ item.title }}</h3>
                <p class="lx-column__text">{{ item.description }}</p>
              </li>
            </ul>
          </div>
        </section>

        <!-- Cross-promo -->
        <section id="more" class="lx-section">
          <div class="lx-container lx-container--narrow">
            <SectionIntro eyebrow="Same library, more ways in" align="center">
              <template #title>
                The board sits on top of
                <em class="lx-accent">the rest of Pictoreka</em>
              </template>
              <p>
                Every piece it offers has already been analyzed by the same
                engines that power the rest of the app.
              </p>
            </SectionIntro>

            <ul v-reveal="120" class="lx-list sb-cross-list">
              <li>
                <span class="sb-cross-list__icon" style="color: #8b5cf6">
                  <n-icon size="18"><ChatbubblesOutline /></n-icon>
                </span>
                <span>
                  <NuxtLink to="/illustration-chat/" class="lx-inline-link"
                    >Chat</NuxtLink
                  >
                  — the same conversation without a board: find pieces, read
                  your body of work, compare it with your references.
                </span>
              </li>
              <li>
                <span class="sb-cross-list__icon" style="color: #06b6d4">
                  <n-icon size="18"><SearchOutline /></n-icon>
                </span>
                <span>
                  <NuxtLink to="/illustration-search/" class="lx-inline-link"
                    >Search</NuxtLink
                  >
                  — describe a piece in plain language and find it in seconds,
                  no tagging required. It is what fills the board.
                </span>
              </li>
              <li>
                <span class="sb-cross-list__icon" style="color: #f59e0b">
                  <n-icon size="18"><LibraryOutline /></n-icon>
                </span>
                <span>
                  <NuxtLink to="/reference-library/" class="lx-inline-link"
                    >Reference library</NuxtLink
                  >
                  — the references you collect, kept apart from your work,
                  credited and analyzed, ready to go on a board.
                </span>
              </li>
              <li>
                <span class="sb-cross-list__icon" style="color: #22c55e">
                  <n-icon size="18"><TrophyOutline /></n-icon>
                </span>
                <span>
                  <NuxtLink
                    to="/illustration-portfolio-builder/"
                    class="lx-inline-link"
                    >Portfolio Builder</NuxtLink
                  >
                  — when a selection of your own work is ready to show, it
                  builds, exports and publishes the portfolio.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <FaqSection :faqs="faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>
            What illustrators ask before building a moodboard from their own
            library.
          </p>
        </FaqSection>

        <PageCta>
          <template #title>
            Put your work and your references
            <em class="lx-accent">on one board</em>
          </template>
          <p>
            Build, arrange, expand, split. The pieces are yours or ones you
            chose, and the board stays private in your account.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Rather talk to your whole library?
            <NuxtLink to="/illustration-chat/">See the Chat</NuxtLink>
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
  SearchOutline,
  GridOutline,
  LayersOutline,
  LocateOutline,
  HandLeftOutline,
  FlashlightOutline,
  ScanOutline,
  AlbumsOutline,
  ChatbubblesOutline,
  ColorPaletteOutline,
  ColorWandOutline,
  ImagesOutline,
  BookOutline,
  LocationOutline,
  PricetagOutline,
  ShapesOutline,
  TrashOutline,
  ExpandOutline,
  SparklesOutline,
  BarChartOutline,
  TrophyOutline,
  LibraryOutline,
  NewspaperOutline,
  EaselOutline,
  BriefcaseOutline,
  GitCompareOutline,
  BrushOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { MOODBOARD_FAQS } from "~/config/seo-pages/illustration_moodboard";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("illustration_moodboard");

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
  { label: "Levels", target: "levels" },
  { label: "How it works", target: "how-it-works" },
  { label: "Board", target: "canvas" },
  { label: "Chat", target: "chat" },
  { label: "Use cases", target: "use-cases" },
  { label: "FAQ", target: "faq" },
];

// ─── Not a generator ───────────────────────────────────────
const generatorTraits = ref([
  "Invent images from a prompt: pictures nobody actually drew",
  "No artist to credit and no source to go back to",
  "Know nothing about the work you have already made",
  "Every board starts from zero, outside your library",
  "Built to produce pictures, not to help you see your own",
]);

const pictorekaTraits = ref([
  "Every piece is one you made or a reference you saved",
  "References keep the artist credit and source link you recorded",
  "Your own work sits next to what inspires it",
  "Built from a theme, arranged by likeness, grown from any piece",
  "Never generates or edits an image",
]);

// ─── The three levels ──────────────────────────────────────
const levels = ref([
  {
    icon: markRaw(AlbumsOutline),
    title: "The board",
    color: "#64748b",
    text: "Every piece you placed, work and references alike. The widest context: the overall sense of the board, and the set the chat can profile as a whole.",
    how: "Nothing to do. It's what the chat sees by default.",
    example: "What's the overall mood these pieces create together?",
  },
  {
    icon: markRaw(ScanOutline),
    title: "The focus",
    color: "#3b82f6",
    text: "The stretch of the board you're working on right now: the pieces you pick by hand, or the ones under the halo, a circle that follows the middle of your view.",
    how: "Click pieces one by one, Ctrl / ⌘ and drag a box, or turn on the Halo in the chat header.",
    example: "What connects these, and how would you group them?",
  },
  {
    icon: markRaw(FlashlightOutline),
    title: "The spotlight",
    color: "#f59e0b",
    text: "The specific pieces the question is really about. They can sit inside the focus, or be held up against it from elsewhere on the board.",
    how: "With a focus set, press the spotlight button on any piece.",
    example: "Does this one belong with its group, or somewhere else on the board?",
  },
]);

// ─── How it works ──────────────────────────────────────────
const steps = ref([
  {
    title: "Start a board",
    description:
      "Add pieces from the Library, from Search or from a collection, your work and references alike. Or let Build from theme fill it: write a theme, choose 2 to 60 pieces and whether they come from Your work, References or both.",
  },
  {
    title: "Let it fall into place",
    description:
      "Arrange lays the board, or just a selection, in justified rows with similar pieces next to each other. Cluster by similarity regroups a selection by overall look, story, setting, color or technique.",
  },
  {
    title: "Grow it from any piece",
    description:
      "Select a piece and the Related pieces strip fills with work and references that share its look, its story, its setting, its palette or its tags. Drag the ones you want up onto the board.",
  },
  {
    title: "Ask the chat about it",
    description:
      "Open the moodboard chat, mark a focus or spotlight a piece, and ask: what the mood is, what connects these, what's missing. It reads how the pieces sit on the board, not just a list of them.",
  },
  {
    title: "Split it into collages",
    description:
      "Ask the chat to divide the board: into groups that match in color, into even groups of nine, by technique. Each group comes back with a name, and one click lays it out on the board.",
  },
]);

// ─── Board features ────────────────────────────────────────
const canvasFeatures = ref([
  {
    icon: markRaw(GridOutline),
    title: "An infinite, freeform board",
    description:
      "Pan and zoom across a board with no edges. Pieces go anywhere, at any size, in any order. Show Dots, Background and Auto Align are yours to switch on or off.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(SparklesOutline),
    title: "Build from theme",
    description:
      "A theme, how many pieces (2 to 60), and where from: Your work, References or both. It picks the pieces that fit best, keeps one of each near-identical group and lays them out in rows.",
    color: "#ec4899",
  },
  {
    icon: markRaw(LayersOutline),
    title: "Arrange",
    description:
      "One click lays the board, or the pieces you selected, in justified rows with similar pieces placed together. A tidy starting point you can then break on purpose.",
    color: "#3b82f6",
  },
  {
    icon: markRaw(SearchOutline),
    title: "Related pieces, one click away",
    description:
      "Select any piece and a strip fills underneath with related work and references from your library. Drag them straight up: the board grows out of the piece you're looking at.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(ShapesOutline),
    title: "Cluster a selection",
    description:
      "Cluster by similarity regroups the pieces you selected by General, Narrative, Contextual, Chromatic or Technical likeness, and «Group into block» packs a selection into one tidy block.",
    color: "#a855f7",
  },
  {
    icon: markRaw(AlbumsOutline),
    title: "As many boards as you need",
    description:
      "Create, name, switch and duplicate moodboards. Each one saves itself as you work, with undo and redo, so a book's visual development and a one-off commission never collide.",
    color: "#22c55e",
  },
  {
    icon: markRaw(TrashOutline),
    title: "A trash you can walk back",
    description:
      "Take a piece off the board and it stops being proposed, but nothing is deleted. Open the trash and put it back whenever the board changes its mind.",
    color: "#ef4444",
  },
  {
    icon: markRaw(ExpandOutline),
    title: "Fit, unstack, send on",
    description:
      "Frame the whole board in one click, spread a pile of overlapping pieces apart, then add a selection to a collection or download the pieces. The board is a step, not a dead end.",
    color: "#f59e0b",
  },
]);

// ─── Related pieces: the criteria ──────────────────────────
const criteria = ref([
  {
    icon: markRaw(ImagesOutline),
    title: "General",
    color: "#8b5cf6",
    text: "Overall look: subject, composition and style at once. The honest default when you just want more like this.",
  },
  {
    icon: markRaw(BookOutline),
    title: "Narrative",
    color: "#f59e0b",
    text: "What happens: characters, actions, the moment. For when the board is about a story rather than a look.",
  },
  {
    icon: markRaw(LocationOutline),
    title: "Context",
    color: "#06b6d4",
    text: "Where it happens: setting, time and atmosphere. Finds the pieces set in the same world, even when they look nothing alike.",
  },
  {
    icon: markRaw(ColorPaletteOutline),
    title: "Chromatic",
    color: "#ec4899",
    text: "The palette and how it's spread. For a board that has to hold together in color, or a color script in the making.",
  },
  {
    icon: markRaw(PricetagOutline),
    title: "Tags",
    color: "#22c55e",
    text: "Pick the tags that matter on a piece and find the others that share them, leaving the rest of the picture out of it.",
  },
]);

// ─── What the chat adds ────────────────────────────────────
const chatPowers = ref([
  {
    icon: markRaw(GridOutline),
    title: "It reads the arrangement, not just the pieces",
    description:
      "How the pieces sit travels with your question as a grid: what is next to what, what sits above or below, where the gap is. That's why it can talk about “the second row” instead of giving a generic opinion.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(LocateOutline),
    title: "It knows what you pointed at",
    description:
      "Board, focus, spotlight. You mark the level on the board and the finest one becomes the subject of the question, so “these”, “here” and “this one” mean the pieces you meant.",
    color: "#3b82f6",
  },
  {
    icon: markRaw(ColorPaletteOutline),
    title: "It splits the board into collages",
    description:
      "Groups that match in color, even groups of nine, foxes / bears / both: you describe the split, it sorts every piece on the board into named groups, with no piece in two of them.",
    color: "#ec4899",
  },
  {
    icon: markRaw(BarChartOutline),
    title: "It can profile the board as a whole",
    description:
      "How much of it is your work and how much is references, the subjects that keep coming back, the piece types, techniques and palettes. Ask what the board is about and it answers from the board itself.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(SearchOutline),
    title: "It brings in pieces from your library",
    description:
      "Ask for more pieces that keep the mood and it searches your work and your references for ones that fit. Pieces already on the board, or taken off it, are left out of the results.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(ImagesOutline),
    title: "Its answers go straight onto the board",
    description:
      "Drag any piece from a reply onto the board, or lay a whole group out in one click. A proposal becomes something you can look at, not just read.",
    color: "#a855f7",
  },
  {
    icon: markRaw(ScanOutline),
    title: "Moodboard only: stay inside the board",
    description:
      "One switch keeps every search within the pieces on the board. The chat stops bringing in new material and starts reading what you have: what repeats, what belongs together.",
    color: "#ef4444",
  },
  {
    icon: markRaw(GitCompareOutline),
    title: "One conversation per board, kept with it",
    description:
      "Each moodboard keeps its own chat, stored with the board rather than in your chat history. Reopen the board weeks later and the conversation about it is still there.",
    color: "#22c55e",
  },
]);

// ─── Prompts by level (from the moodboard chat's own suggestions) ──
const promptExamples = ref([
  {
    label: "The whole board",
    icon: markRaw(AlbumsOutline),
    queries: [
      "What's the overall mood of the board?",
      "Split my moodboard into collages that match in color",
      "Help me expand the board with new pieces from my work and my references",
      "What could this board become?",
    ],
  },
  {
    label: "A focus area",
    icon: markRaw(ScanOutline),
    queries: [
      "What connects my selected pieces?",
      "Group this region by technique",
      "Find references like my selected pieces",
      "How would you break this selection into groups?",
    ],
  },
  {
    label: "A spotlighted piece",
    icon: markRaw(FlashlightOutline),
    queries: [
      "How does this piece sit with the rest of my board?",
      "Where on the board would this piece fit best?",
      "Find pieces on the board that work well with this one",
      "Which of these pieces should I remove from their group?",
    ],
  },
  {
    label: "Moodboard only",
    icon: markRaw(BrushOutline),
    queries: [
      "Make even collages of 9 from my moodboard",
      "Group my board by palette and light: warm, cool and muted",
      "How much of this board is my own work, and what do the references add?",
      "Which pieces here are doing the same job?",
    ],
  },
]);

// ─── Use cases ─────────────────────────────────────────────
const useCases = ref([
  {
    icon: markRaw(BookOutline),
    title: "Visual development for a book",
    color: "#8b5cf6",
    text: "Gather the world of a picture book or a comic: your sketches and roughs next to the references for its places, light and characters.",
  },
  {
    icon: markRaw(BriefcaseOutline),
    title: "Before a commission",
    color: "#f59e0b",
    text: "Pull the pieces of yours that fit the brief and the references that set the direction, and see whether they agree before you start.",
  },
  {
    icon: markRaw(ColorPaletteOutline),
    title: "A palette or color study",
    color: "#ec4899",
    text: "Build a board from a color theme, then cluster it by chromatic likeness to see which palettes you keep returning to.",
  },
  {
    icon: markRaw(LibraryOutline),
    title: "Making sense of a reference folder",
    color: "#06b6d4",
    text: "Drop a pile of references on a board, Arrange it, and let the groups show you what you were collecting all along.",
  },
  {
    icon: markRaw(EaselOutline),
    title: "Planning a series",
    color: "#22c55e",
    text: "Lay out the pieces of a series you have started, find the gaps, and bring in the related pieces that could fill them.",
  },
  {
    icon: markRaw(NewspaperOutline),
    title: "Finding your thread",
    color: "#3b82f6",
    text: "Put your work beside the references you keep going back to and ask the chat what they share, and where your work goes its own way.",
  },
]);

const faqs = MOODBOARD_FAQS;

// The card panels read { icon, kicker, title, description, color }.
const levelItems = computed(() =>
  levels.value.map((level, i) => ({
    ...level,
    kicker: `Level ${i + 1}`,
    description: level.text,
  })),
);

const criteriaItems = computed(() =>
  criteria.value.map((c) => ({ ...c, description: c.text })),
);

// One tab per level, plus "Moodboard only", which only has prompts.
const levelTabs = computed(() =>
  promptExamples.value.map((group, i) => {
    const level = levelItems.value[i];
    return {
      label: group.label,
      title: level ? level.title : group.label,
      icon: level ? level.icon : group.icon,
      queries: group.queries,
      level: level || null,
    };
  }),
);

const activeLevel = ref(0);

const useCaseItems = computed(() =>
  useCases.value.map((u) => ({ ...u, description: u.text })),
);

// Runtime config
const config = useRuntimeConfig();

// Navigation
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "illustration_moodboard_page");
  const appUrl = config.public.appUrl || "https://app.pictoreka.com";
  window.open(`${appUrl}/demo/canvas`, "_blank");
};

const { isOpenMode, joinButtonLabel } = useRegistrationMode();

const goToSignup = () => {
  trackUserAction("open_signup", "illustration_moodboard_page");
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
    page: "illustration_moodboard",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  trackEvent("page_view", {
    page: "illustration_moodboard",
    page_title: "Moodboard – Pictoreka",
  });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
.sb-canvas-video--mobile {
  display: none;
}

@media (max-width: 760px) {
  .sb-canvas-video--desktop {
    display: none;
  }

  .sb-canvas-video--mobile {
    display: block;
  }
}

/* ── Generators vs Pictoreka ───────────────────────────────── */
.sb-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 2vw, 28px);
  max-width: 1080px;
  margin-inline: auto;
}

.sb-compare__card {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: grid;
  align-content: start;
  gap: 1.5rem;
  padding: clamp(28px, 3.5vw, 48px);
}

.sb-compare__card.is-old {
  background: var(--lx-bg-2);
}

.sb-compare__card.is-new {
  box-shadow: var(--lx-shadow-md), var(--lx-highlight);
}

.sb-compare__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    70% 60% at 100% 0%,
    var(--lx-glow-1),
    transparent 70%
  );
}

.sb-compare__title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--lx-font-display);
  font-weight: 380;
  font-size: 1.6rem;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--lx-text);
}

.is-old .sb-compare__title {
  color: var(--lx-text-2);
}

.is-old .sb-compare__title .n-icon {
  color: var(--lx-text-3);
}

.is-new .sb-compare__title .n-icon {
  color: var(--lx-accent);
}

.is-old .lx-list > li {
  color: var(--lx-text-2);
}

/* Muted counterpart of .lx-tick for the generators column. */
.sb-cross {
  position: relative;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid var(--lx-line-2);
}

.sb-cross::before,
.sb-cross::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 8px;
  height: 1.5px;
  border-radius: 1px;
  background: var(--lx-text-3);
  transform: translate(-50%, -50%) rotate(45deg);
}

.sb-cross::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}

/* ── Hero note ─────────────────────────────────────────────── */
.sb-hero-status {
  flex-basis: 100%;
  margin-top: 0.35rem;
}

/* ── Levels ────────────────────────────────────────────────── */
.sb-level-how {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin-top: 0.25rem;
  font-size: var(--lx-fs-sm);
  line-height: 1.6;
  color: var(--lx-text-3);
}

.sb-level-how .n-icon {
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.sb-level-example {
  margin-top: auto;
  padding-top: 1.1rem;
  border-top: 1px solid var(--lx-line);
  font-family: var(--lx-font-display);
  font-style: italic;
  font-size: 1.08rem;
  line-height: 1.45;
  color: var(--lx-text);
}

.sb-levels-footnote {
  max-width: 44em;
  margin-top: clamp(20px, 2.4vw, 28px);
  font-size: var(--lx-fs-sm);
  line-height: 1.7;
  color: var(--lx-text-2);
}

/* ── Levels: tabs on the left, capture on the right ────────── */
.sb-levels {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(32px, 4.5vw, 72px);
  align-items: start;
}

.sb-levels__shot {
  position: sticky;
  top: calc(var(--lx-nav-offset) + 24px);
}

.sb-panel__kicker {
  font-size: var(--lx-fs-eyebrow);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--lx-text-3);
}

.sb-panel__text {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--lx-text);
}

.sb-panel__prompts {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.2rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--lx-line);
}

.sb-prompts-title {
  font-family: var(--lx-font-display);
  font-size: 1.45rem;
  font-weight: 360;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--lx-text);
}

.sb-prompts-lead {
  font-size: var(--lx-fs-sm);
  line-height: 1.7;
  color: var(--lx-text-2);
}

.sb-prompts-label {
  margin-top: 0.3rem;
  font-size: var(--lx-fs-eyebrow);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--lx-text-3);
}

/* ── Board: intro beside the capture ───────────────────────── */
.sb-canvas-head {
  display: grid;
  grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
  gap: clamp(32px, 4.5vw, 72px);
  align-items: center;
  margin-bottom: clamp(56px, 7vw, 96px);
}

/* ── Related pieces: the list on the left, the intro on the right ─ */
.sb-similarity {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 88px);
  align-items: center;
}

.sb-similarity__intro {
  order: 2;
}

@media (max-width: 1023px) {
  /* minmax(0, …): the scrolling tab row must not widen the column. */
  .sb-levels,
  .sb-canvas-head,
  .sb-similarity {
    grid-template-columns: minmax(0, 1fr);
  }

  /* On phones and tablets the capture comes first. */
  .sb-levels__shot {
    position: relative;
    top: auto;
    order: -1;
  }

  .sb-similarity__intro {
    order: -1;
  }
}

/* ── Prompts ───────────────────────────────────────────────── */
.sb-queries {
  display: grid;
  gap: 0.55rem;
  margin: 0.35rem 0 0;
  padding: 0;
  list-style: none;
}

.sb-queries li {
  padding: 0.55rem 0.85rem;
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

/* ── Cross-promo ───────────────────────────────────────────── */
.sb-cross-list {
  max-width: 820px;
  margin-inline: auto;
}

.sb-cross-list > li {
  align-items: flex-start;
  padding: 1.15rem 0;
  line-height: 1.6;
  color: var(--lx-text-2);
}

.sb-cross-list__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--lx-surface-3);
  border: 1px solid var(--lx-line);
}

.sb-cross-list .lx-inline-link {
  font-weight: 600;
}

@media (max-width: 760px) {
  .sb-compare {
    grid-template-columns: 1fr;
  }
}
</style>
