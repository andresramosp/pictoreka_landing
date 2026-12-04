<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav :source="SOURCE" :links="navLinks" />

        <PageHero eyebrow="Interactive illustration gallery · Share or embed">
          <template #title>
            Share your whole body of work,
            <em class="lx-accent">not just twenty pieces.</em>
          </template>
          <p>
            Pictoreka turns your archive into a map: every piece placed next to
            the ones that look, feel or read alike. Publish it, and anyone you
            send it to (an art director, an agent, a publisher, the visitors to
            your website) can explore it, switch between five ways of reading
            it and open any piece.
          </p>
          <p>
            <strong
              >Only your work, never your references. No account to view,
              nothing to arrange by hand.</strong
            >
            Share a link, or paste one line of code into your site.
          </p>
          <template #actions>
            <LxButton @click="scrollToLive">Explore a live map</LxButton>
            <LxButton variant="ghost" @click="goToSignup('hero')">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #note>
            <span class="ipg-trust">
              <n-icon size="14"><PersonRemoveOutline /></n-icon>
              No account to view
            </span>
            <span class="ipg-trust">
              <n-icon size="14"><BrushOutline /></n-icon>
              Only your work
            </span>
            <span class="ipg-trust">
              <n-icon size="14"><PhonePortraitOutline /></n-icon>
              Works on phones
            </span>
          </template>
          <template #visual>
            <ShotFrame shot="gallery-public" />
          </template>
        </PageHero>

        <section id="why" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="A new way to share">
              <template #title>
                Not a feed, not a grid.
                <em class="lx-accent">A map of what you make.</em>
              </template>
              <p>
                Every way of showing illustration shows a slice: the latest
                post, a tight portfolio, a folder of files. None of them shows
                what years of drawing add up to: the subjects you keep coming
                back to, the worlds you build, the palettes that are yours.
              </p>
            </SectionIntro>
            <ul class="lx-columns" style="--lx-cols: 3">
              <li
                v-for="(item, i) in ways"
                :key="item.title"
                v-reveal="i * 70"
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

        <section id="live" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Live demo" align="center">
              <template #title>
                Explore a real
                <em class="lx-accent">shared map</em>
              </template>
              <p>
                A map published from Pictoreka's demo account, exactly as your
                visitors would see it. Switch the clustering type in the panel,
                zoom into a zone and click any piece.
              </p>
            </SectionIntro>

            <div v-reveal="{ variant: 'scale' }" class="ipg-live">
              <ShotFrame
                label="Interactive illustration gallery — demo account"
                ratio="16 / 9"
              >
                <iframe
                  v-if="liveLoaded"
                  class="ipg-live__frame"
                  :src="demoEmbedUrl"
                  title="Shared map from Pictoreka's demo account"
                  allowfullscreen
                />
                <button
                  v-else
                  type="button"
                  class="ipg-live__poster"
                  @click="openLive"
                >
                  <img
                    v-if="posterUrl"
                    :src="posterUrl"
                    alt="Preview of a shared map of illustrations"
                    loading="lazy"
                    decoding="async"
                  />
                  <span class="ipg-live__play">
                    <n-icon size="18"><NavigateOutline /></n-icon>
                    Explore it here
                  </span>
                </button>
              </ShotFrame>
            </div>

            <ul class="ipg-tips">
              <li v-for="tip in liveTips" :key="tip">
                <span class="lx-tick" aria-hidden="true" />
                {{ tip }}
              </li>
            </ul>
          </div>
        </section>

        <section id="readings" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Five readings" align="center">
              <template #title>
                Same pieces,
                <em class="lx-accent">five ways to read them</em>
              </template>
              <p>
                Visitors switch the clustering type and watch the whole map
                rearrange. Nothing is added or dropped: only the neighbours
                change, and with them what your work seems to be about.
              </p>
            </SectionIntro>
            <PageGrid :items="readings" :columns="3" />
          </div>
        </section>

        <MediaSplitSection
          id="guides"
          eyebrow="Guides and patterns"
          shot="gallery-guides"
          alt="Close-up of a shared map with guides naming each zone"
          ratio="4 / 3"
        >
          <template #title>
            The map explains itself,
            <em class="lx-accent">so you don't have to.</em>
          </template>
          <p>
            Guides name each dense zone of the map after its most
            characteristic tag or its central piece, so a first-time visitor
            sees where the picture books end and the editorial work begins.
          </p>
          <p>
            The patterns Pictoreka found in your work travel with it too. Pick
            one and the map lights up the pieces it gathers: a recurring
            character, a mood, a way of framing you didn't know you had.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo('guides')">
              Try the Demo
            </LxButton>
          </template>
        </MediaSplitSection>

        <section id="use-cases" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Use cases" align="center">
              <template #title>
                One link for everyone who asks
                <em class="lx-accent">to see your work</em>
              </template>
              <p>
                Whoever is on the other side, the map answers the question a
                handful of pieces can't: what do you make, and how much of it
                is there?
              </p>
            </SectionIntro>
            <ul class="lx-columns" style="--lx-cols: 4">
              <li
                v-for="(item, i) in usecases"
                :key="item.title"
                v-reveal="i * 70"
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

        <section id="embed" class="lx-section">
          <div class="lx-container lx-beside">
            <SectionIntro eyebrow="Embed" flush>
              <template #title>
                An interactive gallery
                <em class="lx-accent">on your own website</em>
              </template>
              <p>
                Every shared map comes with an embed code. Paste it into
                Squarespace, WordPress, Wix, Webflow or any page that accepts
                HTML, and your archive becomes a gallery that visitors explore
                instead of scroll.
              </p>
              <ul class="lx-list ipg-embed-points">
                <li v-for="point in embedPoints" :key="point">
                  <span class="lx-tick" aria-hidden="true" />
                  {{ point }}
                </li>
              </ul>
            </SectionIntro>
            <div v-reveal="120" class="lx-card ipg-code">
              <div class="ipg-code__bar">
                <span class="ipg-code__label">
                  <n-icon size="15"><CodeSlashOutline /></n-icon>
                  Embed code
                </span>
                <button type="button" class="ipg-code__copy" @click="copyEmbed">
                  <n-icon size="14"><CopyOutline /></n-icon>
                  {{ copied ? "Copied" : "Copy" }}
                </button>
              </div>
              <pre class="ipg-code__body"><code>{{ embedSample }}</code></pre>
            </div>
          </div>
        </section>

        <section id="how-it-works" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="How it works">
              <template #title>
                From your archive
                <em class="lx-accent">to a link in four steps</em>
              </template>
              <p>
                There's nothing to lay out. Pictoreka builds the map from the
                pieces themselves; you only decide how it opens and when it's
                public.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="control" class="lx-section">
          <div class="lx-container lx-beside">
            <SectionIntro eyebrow="Control" flush>
              <template #title>
                You decide
                <em class="lx-accent">what they see</em>
              </template>
              <p>
                A shared map shows your pieces and how they relate. Everything
                else Pictoreka knows about them stays in your account.
              </p>
            </SectionIntro>
            <ul v-reveal="120" class="lx-list lx-list--rich">
              <li v-for="item in controls" :key="item.title">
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

        <FaqSection :faqs="GALLERY_FAQS" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>About sharing and embedding your map</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Your archive is already a world.
            <em class="lx-accent">Let people in.</em>
          </template>
          <p>
            Bring your work, let Pictoreka map it, and share the whole of it
            with one link. Publishing is included and uses no credits.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo('cta')">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup('cta')">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Want a tight selection as well?
            <NuxtLink to="/illustration-portfolio-builder/">
              See the Portfolio Builder
            </NuxtLink>
            <span class="lx-sep" aria-hidden="true">·</span>
            <NuxtLink to="/illustration-organizer/#atlas">
              How the map is built
            </NuxtLink>
          </template>
        </PageCta>
      </div>

      <RequestAccessDialog
        v-model:show="showRequestDialog"
        @success="showRequestDialog = false"
      />
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import { markRaw } from "vue";
import {
  PersonRemoveOutline,
  BrushOutline,
  PhonePortraitOutline,
  NavigateOutline,
  CodeSlashOutline,
  CopyOutline,
  ShareSocialOutline,
  AlbumsOutline,
  PlanetOutline,
  BookOutline,
  BriefcaseOutline,
  BrowsersOutline,
  SchoolOutline,
  RefreshOutline,
  EyeOffOutline,
  CloseCircleOutline,
  LinkOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { trackEvent, trackUserAction } from "~/utils/analytics";
import { shotUrl } from "~/config/shots";
import {
  GALLERY_DEMO_URL,
  GALLERY_FAQS,
  GALLERY_READINGS,
} from "~/config/seo-pages/interactive_illustration_gallery";

const PAGE = "interactive_illustration_gallery";
const SOURCE = `${PAGE}_page`;

useSEO(PAGE);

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
const config = useRuntimeConfig();
const { isOpenMode, joinButtonLabel } = useRegistrationMode();

const showRequestDialog = ref(false);

const navLinks = [
  { label: "Why a map", target: "why" },
  { label: "Live demo", target: "live" },
  { label: "Five readings", target: "readings" },
  { label: "Embed", target: "embed" },
  { label: "How it works", target: "how-it-works" },
  { label: "FAQ", target: "faq" },
];

const ways = [
  {
    icon: markRaw(ShareSocialOutline),
    title: "A feed shows one piece at a time",
    description:
      "Great for what you drew this week, useless for what you've been making for ten years. The work slides down and out of sight.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(AlbumsOutline),
    title: "A portfolio shows your best twenty",
    description:
      "Essential, and Pictoreka helps you build one. But a tight edit hides the range, the personal projects and the threads that run through everything.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(PlanetOutline),
    title: "A map shows everything, and how it connects",
    description:
      "All your pieces at once, each beside the ones it resembles. Dense zones are what you keep coming back to; the paths between them are your voice.",
    color: "#8b5cf6",
  },
];

const liveTips = [
  "Switch to Chromatic and watch the palettes sort themselves",
  "Zoom into a dense zone and read its guide",
  "Click any piece to see it larger",
];

const READING_COLORS = {
  general: "#8b5cf6",
  story: "#f59e0b",
  context: "#22c55e",
  color_histogram: "#ec4899",
  visual_aspects: "#06b6d4",
};

const readings = GALLERY_READINGS.map((reading) => ({
  kicker: reading.kicker,
  title: reading.name,
  description: reading.description,
  color: READING_COLORS[reading.key],
}));

const usecases = [
  {
    icon: markRaw(BookOutline),
    title: "Art directors and publishers",
    description:
      "Show the range of your work before the brief is written. In a minute they see what you draw, how often, and in which styles and techniques.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(BriefcaseOutline),
    title: "Agents and studios",
    description:
      "An agency or a studio sees the whole body of work behind your portfolio: the side projects, the characters, the worlds you return to.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(BrowsersOutline),
    title: "Your website",
    description:
      "Embed the map as an interactive gallery next to your portfolio. Visitors stay longer when there's a world to explore rather than a grid to scroll.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(SchoolOutline),
    title: "Mentors and reviews",
    description:
      "Send a teacher, a mentor or a portfolio reviewer the whole body of work, so the conversation starts from what you actually make.",
    color: "#22c55e",
  },
];

const embedPoints = [
  "A standard iframe: no plugin, no script to install",
  "Refits itself whenever its frame changes size",
  "A small label with the map's title and your name links to the full page",
];

// Same attributes as the app's publicEmbedCode, one per line to read easily.
const embedSample = `<iframe
  src="${config.public.appUrl}/your-name/map/embed"
  title="Map"
  width="100%" height="600"
  style="border:0;border-radius:12px"
  loading="lazy" allowfullscreen>
</iframe>`;

const steps = [
  {
    title: "Bring your work",
    description:
      "Upload your pieces as Your work and analyze them. Pictoreka reads every piece and lays out your map on its own; references you collect stay out of what you publish.",
  },
  {
    title: "Choose how it opens",
    description:
      "In the Map, pick the clustering type, the guides and the display settings your visitors will see first. Your pieces on the map are the ones that get published.",
  },
  {
    title: "Publish",
    description:
      "Press Share in the Map (on desktop), choose the username your public page lives under, and publish. You get a link to send and an embed code for your site.",
  },
  {
    title: "Update when you want",
    description:
      "The shared map stays exactly as it was until you press Update with current map. The link and embeds stay the same.",
  },
];

const controls = [
  {
    icon: markRaw(RefreshOutline),
    title: "A snapshot, not a live feed",
    description:
      "Pieces you add or analyze later don't appear until you update the map yourself.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(EyeOffOutline),
    title: "Your library stays yours",
    description:
      "References, scores, notes, collections and search aren't part of a shared map.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(LinkOutline),
    title: "Next to your portfolios",
    description:
      "The map appears on your public page alongside any portfolio you've published, under your own username.",
    color: "#22c55e",
  },
  {
    icon: markRaw(CloseCircleOutline),
    title: "Stop sharing any time",
    description:
      "One click takes the map offline, together with every embed that shows it.",
    color: "#f59e0b",
  },
];

// The live map is a full WebGL app: it loads only when asked for.
const liveLoaded = ref(false);
const demoEmbedUrl = `${GALLERY_DEMO_URL}/embed`;
const posterUrl = shotUrl("map-atlas");

const openLive = () => {
  trackUserAction("open_live_map", SOURCE);
  liveLoaded.value = true;
};

const scrollToLive = () => {
  trackUserAction("navigate_to_section", SOURCE, "live");
  document.getElementById("live")?.scrollIntoView({ behavior: "smooth" });
};

const copied = ref(false);
const copyEmbed = async () => {
  try {
    await navigator.clipboard.writeText(embedSample);
    copied.value = true;
    setTimeout(() => (copied.value = false), 1800);
    trackUserAction("copy_embed_sample", SOURCE);
  } catch {
    // Clipboard blocked: the code stays selectable on the page.
  }
};

const goToDemo = (placement) => {
  trackUserAction("navigate_to_demo", SOURCE, placement);
  window.open(`${config.public.appUrl}/demo/map`, "_blank");
};

const goToSignup = (placement) => {
  trackUserAction("open_signup", SOURCE, placement);
  if (isOpenMode.value) {
    window.open(`${config.public.appUrl}/auth`, "_blank");
  } else {
    showRequestDialog.value = true;
  }
};

const onFaqToggle = (index, isOpen) => {
  trackEvent("faq_toggle", {
    page: PAGE,
    faq_index: index,
    action: isOpen ? "open" : "close",
  });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
  trackEvent("page_view", { page: PAGE });
});

onBeforeUnmount(() => {
  smoothScroll.disable();
});
</script>

<style scoped>
.ipg-trust {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.ipg-trust :deep(.n-icon) {
  color: var(--lx-accent);
}

/* Live demo: the frame is wider than the usual media split. */
.ipg-live {
  max-width: 1180px;
  margin: 0 auto;
}

.ipg-live__frame {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: var(--lx-surface-2);
}

.ipg-live__poster {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: var(--lx-surface-2);
  cursor: pointer;
  overflow: hidden;
}

.ipg-live__poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.72;
  transition: opacity 0.3s ease, transform 0.6s ease;
}

.ipg-live__poster:hover img {
  opacity: 0.86;
  transform: scale(1.015);
}

.ipg-live__play {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 1.4rem;
  border-radius: 999px;
  background: rgba(14, 14, 14, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f0efec;
  font-size: 0.95rem;
  font-weight: 500;
  backdrop-filter: blur(8px);
  white-space: nowrap;
}

.ipg-tips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem 2rem;
  margin: clamp(20px, 2.5vw, 32px) 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.92rem;
  color: var(--lx-text-2);
}

.ipg-tips li {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}

.ipg-embed-points {
  margin-top: 1.4rem;
}

.ipg-embed-points li {
  font-size: 0.95rem;
}

/* Embed code sample */
.ipg-code {
  align-self: center;
  min-width: 0;
  overflow: hidden;
  box-shadow: var(--lx-shadow-lg), var(--lx-highlight);
}

.ipg-code__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.8rem 1.1rem;
  border-bottom: 1px solid var(--lx-line);
  background: var(--lx-surface-3);
}

.ipg-code__label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: var(--lx-fs-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--lx-text-2);
}

.ipg-code__copy {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--lx-line-2);
  background: transparent;
  color: var(--lx-text);
  font-size: var(--lx-fs-xs);
  cursor: pointer;
}

.ipg-code__copy:hover {
  border-color: var(--lx-accent);
}

.ipg-code__body {
  margin: 0;
  padding: 1.3rem 1.2rem;
  white-space: pre;
  overflow-x: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.85rem;
  line-height: 1.7;
  color: var(--lx-text);
}

@media (max-width: 640px) {
  /* A phone needs a taller frame to explore the map in. */
  .ipg-live :deep(.lx-shot__media) {
    aspect-ratio: 4 / 5;
  }

  .ipg-tips {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
