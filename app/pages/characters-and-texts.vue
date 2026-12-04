<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav source="characters_texts_page" :links="navLinks" />

        <PageHero eyebrow="Characters & texts · Continuity for illustrators">
          <template #title>
            Every appearance of
            <em class="lx-accent">every character</em>
            you draw
          </template>
          <p>
            Drawing the same fox through a picture book, or the same crew
            through a comic, means checking them again and again across pages
            you made months apart. Pictoreka reads the figures in every analyzed
            piece and <strong>groups the characters that come back</strong>, so
            each one has a page with every piece it appears in.
          </p>
          <p>
            It reads the words too: titles, lettering, captions and speech
            balloons are transcribed and gathered, so you can see where a name
            or a line was lettered and whether it was lettered the same way.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #visual>
            <ShotFrame shot="characters" ratio="16 / 10" />
          </template>
        </PageHero>

        <!-- Characters: the gallery and one character's page. -->
        <section id="characters" class="lx-section">
          <div class="lx-container lx-split lx-split--media">
            <div class="lx-split__copy">
              <SectionIntro eyebrow="Characters" flush>
                <template #title>
                  Your recurring characters,
                  <em class="lx-accent">gathered for you</em>
                </template>
                <p>
                  When the same figure turns up in several pieces, Pictoreka
                  groups those appearances into a character, unnamed until you
                  name it. Figures found only once wait under “On their own”,
                  where you can start a character from one or add it to one you
                  already have.
                </p>
              </SectionIntro>
              <ul v-reveal="160" class="lx-list">
                <li v-for="point in characterPoints" :key="point">
                  <span class="lx-tick" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              class="lx-split__visual"
            >
              <ShotFrame shot="character-detail" ratio="16 / 10" />
            </div>
          </div>
        </section>

        <!-- On the piece: the character outlined on the image. -->
        <section id="on-the-piece" class="lx-section">
          <div class="lx-container lx-split lx-split--media lx-split--reverse">
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              class="lx-split__visual"
            >
              <ShotFrame shot="characters-piece-outlined" ratio="16 / 10" />
            </div>
            <div class="lx-split__copy">
              <SectionIntro eyebrow="On the piece" flush>
                <template #title>
                  See each character
                  <em class="lx-accent">right on the image</em>
                </template>
                <p>
                  Every piece lists the characters found in it. Select one and
                  Pictoreka outlines it on the image, with a link to every other
                  piece it appears in.
                </p>
              </SectionIntro>
            </div>
          </div>
        </section>

        <!-- Texts: the gallery of words read in the pieces. -->
        <section id="texts" class="lx-section">
          <div class="lx-container lx-split lx-split--media">
            <div class="lx-split__copy">
              <SectionIntro eyebrow="Texts" flush>
                <template #title>
                  Every word you lettered,
                  <em class="lx-accent">in one place</em>
                </template>
                <p>
                  The analysis transcribes the text it can read in each piece,
                  with its role and its language. The Texts gallery gathers the
                  same words, and nearly the same words, into one card that
                  opens every piece they appear in.
                </p>
              </SectionIntro>
              <ul v-reveal="160" class="lx-list">
                <li v-for="point in textPoints" :key="point">
                  <span class="lx-tick" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
            <div
              v-reveal="{ variant: 'scale', delay: 120 }"
              class="lx-split__visual"
            >
              <ShotFrame shot="texts" ratio="16 / 10" />
            </div>
          </div>
        </section>

        <section id="use-cases" class="lx-section">
          <div class="lx-container lx-beside">
            <SectionIntro eyebrow="Use cases" flush>
              <template #title>
                Continuity across a book,
                <em class="lx-accent">a comic, a series</em>
              </template>
              <p>
                Whether you are halfway through a picture book or ten issues
                into a comic, the questions are the same: where did this
                character appear, how did it look there, and how was that name
                lettered?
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

        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                How it <em class="lx-accent">works</em>
              </template>
              <p>
                No tagging, no labeling each figure by hand. It all starts from
                the analysis of each piece, and you have the last word.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="features" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Features" align="center">
              <template #title>
                Built around
                <em class="lx-accent">your corrections</em>
              </template>
              <p>
                Recognizing a character drawn in another pose, at another size
                or in another finish is hard. So every grouping Pictoreka makes
                is easy to check and quick to fix.
              </p>
            </SectionIntro>
            <PageGrid :items="features" :columns="3" />

            <div v-reveal="120" class="lx-card ct-expect">
              <div class="ct-expect__copy">
                <h3 class="lx-title lx-title--md">
                  It gathers,
                  <em class="lx-accent">you decide</em>
                </h3>
                <p class="ct-expect__text">
                  Pictoreka gathers the appearances for you to review. A
                  character drawn in a new pose, at a new size or in another
                  finish may land in a second group or be missed, and a
                  look-alike may slip in: each is a click to fix, and your fixes
                  stay.
                </p>
                <p class="ct-expect__note">
                  It works on pieces analyzed with the current analysis, in
                  Your work and in References. Pieces analyzed before characters
                  and texts joined the analysis don't show them yet.
                </p>
              </div>
              <ul class="lx-list ct-expect__list">
                <li v-for="item in expectations" :key="item">
                  <span class="lx-tick" aria-hidden="true" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <FaqSection :faqs="faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>Everything you need to know about characters and texts</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Every character, every word,
            <em class="lx-accent">one click away.</em>
          </template>
          <p>
            Try the demo and open a character: every piece it appears in, side by
            side, with its figure outlined in each one.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Looking for a piece by what's in it?
            <NuxtLink to="/illustration-search/">See how search works</NuxtLink>
            <span class="lx-sep" aria-hidden="true">·</span>
            <NuxtLink to="/illustration-organizer/">Organize your whole archive</NuxtLink>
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
  BookOutline,
  ChatboxEllipsesOutline,
  TextOutline,
  LanguageOutline,
  ImagesOutline,
  GitMergeOutline,
  HelpCircleOutline,
  ScanOutline,
  SearchOutline,
  FunnelOutline,
  LayersOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { CHARACTERS_FAQS } from "~/config/seo-pages/characters_and_texts";
import { trackEvent, trackUserAction } from "~/utils/analytics";

// SEO
useSEO("characters_and_texts");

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
  { label: "Characters", target: "characters" },
  { label: "Texts", target: "texts" },
  { label: "Use cases", target: "use-cases" },
  { label: "How it works", target: "how-it-works" },
  { label: "Features", target: "features" },
  { label: "FAQ", target: "faq" },
];

const characterPoints = [
  "Name a character, rename it, or merge two groups that are the same one",
  "Take out an appearance that isn't it, or ungroup the whole character",
  "“Could this be…?” suggests close calls: Add, or Not this one",
  "One page per character with every piece it appears in",
];

const textPoints = [
  "Lettering, titles, captions, quotes, speech balloons, signs in the scene",
  "Each text with its role and its language",
  "Filter by words, by role, by language, and by Your work or References",
  "“Also read as” shows the other spellings joined to a text",
];

// Use cases
const usecases = [
  {
    icon: markRaw(BookOutline),
    title: "Picture-book continuity",
    description:
      "Open your protagonist and see every spread it appears in side by side: the outfit, the colors and the proportions, page after page.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(ChatboxEllipsesOutline),
    title: "Comic series",
    description:
      "Find every page where a secondary character turned up before you redesign them, and give the group the name you use in the script.",
    color: "#2563eb",
  },
  {
    icon: markRaw(TextOutline),
    title: "Checking lettering",
    description:
      "A title, a name or a running line lettered across covers and pages gathered in one card, with the spellings that differ listed under “Also read as”.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(LanguageOutline),
    title: "Editions in several languages",
    description:
      "Filter the texts by language to see which pieces carry French, Spanish or English lettering, and which words were read in each.",
    color: "#22c55e",
  },
  {
    icon: markRaw(ImagesOutline),
    title: "Figures in your references",
    description:
      "References are read too. Switch the gallery to References to browse the people, animals and creatures in the images you've collected.",
    color: "#ec4899",
  },
];

// How it works
const steps = [
  {
    title: "Each piece is read",
    description:
      "As part of the analysis, Pictoreka notes up to eight figures per piece, each with its place in the image and a description of what stays the same (species, age, hair, clothes, colors), plus every block of text with its role and language.",
  },
  {
    title: "Figures are compared across pieces",
    description:
      "Each figure is compared with those in your other pieces, by how it looks and by its description. Close ones are grouped into a character. Figures that share a piece are never grouped on their own, only suggested.",
  },
  {
    title: "You have the last word",
    description:
      "Name a character, merge two, ungroup one, take out an appearance or accept a suggestion. What you decide is kept when new pieces are analyzed and grouped.",
  },
  {
    title: "Texts are gathered by their words",
    description:
      "Identical and nearly identical texts become one card with the pieces they appear in; the other spellings are listed under “Also read as”.",
  },
];

// Features
const features = [
  {
    icon: markRaw(GitMergeOutline),
    title: "Name, merge, ungroup",
    description:
      "Give a character its name, merge two groups that turned out to be the same one, or ungroup one that isn't a character at all.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(HelpCircleOutline),
    title: "“Could this be…?”",
    description:
      "Figures that look close but not close enough are offered on the character's page. Add them, or answer Not this one and they stay out.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(ScanOutline),
    title: "Outlined in the piece",
    description:
      "Every appearance opens its piece with the figure outlined and the rest dimmed, so you see at once which one it is in a busy scene.",
    color: "#22c55e",
  },
  {
    icon: markRaw(SearchOutline),
    title: "Found by the global search",
    description:
      "Type a character's name, or a description of the figure, in the search box at the top of the app: the character comes up, and opens its page.",
    color: "#2563eb",
  },
  {
    icon: markRaw(FunnelOutline),
    title: "Texts by role and language",
    description:
      "Headline, Subheading, Quote, Body, Small print or In the scene: filter the texts by role, by language or by the words themselves.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(LayersOutline),
    title: "Your work and references",
    description:
      "Both galleries cover your work and your references, each card marked with where it comes from. Show All, only Your work, or only References.",
    color: "#ec4899",
  },
];

const expectations = [
  "One character may come out as two groups: merge them",
  "An appearance may be missed or wrongly added: add it or take it out",
  "Look-alikes in the same piece are suggested, never grouped on their own",
  "Your names and corrections are kept as new pieces arrive",
];

// FAQs — one array, also used for the FAQPage JSON-LD.
const faqs = CHARACTERS_FAQS;

const config = useRuntimeConfig();
const { isOpenMode, joinButtonLabel } = useRegistrationMode();

// Navigation
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "characters_texts_page");
  window.open(`${config.public.appUrl}/demo/characters-texts`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", "characters_texts_page");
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
    page: "characters_and_texts",
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  trackEvent("page_view", { page: "characters_and_texts" });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
/* ── What to expect: an honest note under the features ─────── */
.ct-expect {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  margin-top: clamp(40px, 5vw, 64px);
  padding: clamp(28px, 4.5vw, 64px);
}

.ct-expect__copy {
  display: grid;
  gap: 1.25rem;
}

.ct-expect__text {
  font-size: var(--lx-fs-body);
  line-height: 1.75;
  color: var(--lx-text-2);
}

.ct-expect__note {
  padding-top: 1.1rem;
  border-top: 1px solid var(--lx-line);
  font-size: var(--lx-fs-sm);
  line-height: 1.7;
  color: var(--lx-text-3);
}

@media (max-width: 1023px) {
  .ct-expect {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
