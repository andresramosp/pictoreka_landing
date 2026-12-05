<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered">
        <PageNav :source="SOURCE" :links="navLinks" />

        <PageHero eyebrow="Interactive illustration gallery · Link and embed">
          <template #title>
            Your portfolio opens the door.
            <em class="lx-accent">The map shows the rest of the house.</em>
          </template>
          <p>
            When an art director likes the three pieces in your pitch email,
            the next thing they want is more. Pictoreka publishes your work as
            a map where each piece sits beside its closest relatives, so they
            can wander from a cover to the roughs behind it, regroup everything
            by colour or setting, and open whatever catches their eye.
          </p>
          <p>
            <strong
              >Your work goes out; your references stay in your account.</strong
            >
            Viewers sign up for nothing, and you place nothing by hand: send a
            link, or drop a short HTML snippet into your own site.
          </p>
          <template #actions>
            <LxButton @click="scrollToLive">Open the demo map</LxButton>
            <LxButton variant="ghost" @click="goToSignup('hero')">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #note>
            <span class="ipg-trust">
              <n-icon size="14"><PersonRemoveOutline /></n-icon>
              Viewers need no account
            </span>
            <span class="ipg-trust">
              <n-icon size="14"><BrushOutline /></n-icon>
              References stay private
            </span>
            <span class="ipg-trust">
              <n-icon size="14"><PhonePortraitOutline /></n-icon>
              Opens on phones
            </span>
          </template>
          <template #visual>
            <ShotFrame shot="gallery-public" />
          </template>
        </PageHero>

        <section id="behind-the-pitch" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Behind the pitch">
              <template #title>
                Three questions a selection
                <em class="lx-accent">can't settle</em>
              </template>
              <p>
                A tight edit is how you get a reply. But whoever commissions
                illustration is about to trust you with forty pages, a cover
                deadline or a whole game world, and a dozen polished images
                leave them guessing. These are the doubts a map clears up in
                a couple of minutes.
              </p>
            </SectionIntro>
            <ul class="lx-columns" style="--lx-cols: 3">
              <li
                v-for="(item, i) in doubts"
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
            <SectionIntro eyebrow="Try it" align="center">
              <template #title>
                Open the demo map
                <em class="lx-accent">the way a client would</em>
              </template>
              <p>
                Pictoreka's demo account published this one. It isn't a
                mock-up: it's the embedded version of the map someone opens
                from your link, running right here.
              </p>
            </SectionIntro>

            <div v-reveal="{ variant: 'scale' }" class="ipg-live">
              <ShotFrame
                label="Shared illustration map — Pictoreka demo account"
                ratio="16 / 9"
              >
                <iframe
                  v-if="liveLoaded"
                  class="ipg-live__frame"
                  :src="demoEmbedUrl"
                  title="Illustration map shared from Pictoreka's demo account"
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
                    alt="Illustrations laid out on a shared map, grouped by resemblance"
                    loading="lazy"
                    decoding="async"
                  />
                  <span class="ipg-live__play">
                    <n-icon size="18"><NavigateOutline /></n-icon>
                    Load the live map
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
            <SectionIntro eyebrow="Clustering types" align="center">
              <template #title>
                One archive,
                <em class="lx-accent">regrouped five times</em>
              </template>
              <p>
                The panel on a shared map lets the viewer pick what counts as
                "alike". A colourist and a story editor looking at the same
                work end up with different neighbourhoods, and each sees the
                part of your practice they care about.
              </p>
            </SectionIntro>
            <PageGrid :items="readings" :columns="3" />
          </div>
        </section>

        <MediaSplitSection
          id="guides"
          eyebrow="Guides and patterns"
          shot="gallery-guides"
          alt="Zones of a shared illustration map, each labelled by a guide"
          ratio="4 / 3"
        >
          <template #title>
            Signposts for someone
            <em class="lx-accent">meeting your work cold</em>
          </template>
          <p>
            A visitor who has never seen your work needs landmarks. Guides
            label the zones of the map with the tag that best describes it or
            with the piece at its centre, so an agent can tell at a glance
            where the editorial spots gather and where the comic pages begin.
          </p>
          <p>
            Patterns come along as well, once Pictoreka has found them in
            your work. Turning one on
            puts a halo round every piece that belongs to it: a motif you
            keep drawing, a setting you return to, a kind of scene.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo('guides')">
              Try the Demo
            </LxButton>
          </template>
        </MediaSplitSection>

        <section id="who" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="Who opens it" align="center">
              <template #title>
                Four people you'll
                <em class="lx-accent">send the link to</em>
              </template>
              <p>
                Each of them arrives with a different question about your
                work, and the same map answers all four.
              </p>
            </SectionIntro>
            <ul class="lx-columns" style="--lx-cols: 4">
              <li
                v-for="(item, i) in audiences"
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
            <SectionIntro eyebrow="On your site" flush>
              <template #title>
                Put the map
                <em class="lx-accent">inside your own website</em>
              </template>
              <p>
                Alongside the link, publishing hands you a snippet of HTML.
                Paste it into any site that accepts an HTML embed or an iframe:
                under your portfolio grid, on an about page, on the page for a
                series or a book.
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
                  HTML snippet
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
            <SectionIntro eyebrow="Publishing">
              <template #title>
                Four steps,
                <em class="lx-accent">and no layout work</em>
              </template>
              <p>
                You never position a single piece: where each one lands comes
                from the analysis. What you choose is the view a visitor starts
                from and the moment it all goes public.
              </p>
            </SectionIntro>
            <PageSteps :steps="steps" />
          </div>
        </section>

        <section id="control" class="lx-section">
          <div class="lx-container lx-beside">
            <SectionIntro eyebrow="What stays private" flush>
              <template #title>
                A public map,
                <em class="lx-accent">a private archive</em>
              </template>
              <p>
                Visitors get the images and where they sit. The rest of what
                Pictoreka has learned about your work remains behind your
                login.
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
            Questions illustrators ask
            <em class="lx-accent">before they publish</em>
          </template>
          <p>Links, embeds, privacy and what a visitor can do</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Let them see
            <em class="lx-accent">past the selection.</em>
          </template>
          <p>
            Analyze your work once, publish the map from your desktop and
            add the link to every pitch. Sharing, updating and taking it down
            cost no credits.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo('cta')">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup('cta')">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Need a short edit for one brief?
            <NuxtLink to="/illustration-portfolio-builder/">
              Build a portfolio
            </NuxtLink>
            <span class="lx-sep" aria-hidden="true">·</span>
            <NuxtLink to="/illustration-organizer/#atlas">
              Where the map's layout comes from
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
  PersonCircleOutline,
  LayersOutline,
  PlanetOutline,
  MailOutline,
  BookOutline,
  BriefcaseOutline,
  BrowsersOutline,
  SnowOutline,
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
  { label: "Behind the pitch", target: "behind-the-pitch" },
  { label: "Demo map", target: "live" },
  { label: "Clustering types", target: "readings" },
  { label: "Who opens it", target: "who" },
  { label: "On your site", target: "embed" },
  { label: "Publishing", target: "how-it-works" },
  { label: "FAQ", target: "faq" },
];

const doubts = [
  {
    icon: markRaw(PersonCircleOutline),
    title: "Does the character hold up?",
    description:
      "A picture-book editor wants the same child on page five and page thirty. Pieces that share a figure tend to land near each other in the General reading, so the character's run through covers, spreads and sketches is easier to follow.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(LayersOutline),
    title: "What do the early stages look like?",
    description:
      "Concept teams often want to see process, not only polish. In the Technical reading, sketches, linework and colour roughs tend to gather apart from finished pieces, so the thinking before the final is there to see.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(PlanetOutline),
    title: "Is that range deep, or a one-off?",
    description:
      "One good night scene could be luck. A dense zone of forty says you can carry a whole book in that light, while a lone piece out on the edge is honest about what you've tried only once.",
    color: "#8b5cf6",
  },
];

const liveTips = [
  "Switch to Technical to regroup the pieces by finish and technique",
  "Turn the guides on to see each zone named",
  "Open a piece to see it large, with its title",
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

const audiences = [
  {
    icon: markRaw(MailOutline),
    title: "An art director after your pitch",
    description:
      "Put the link under the pieces you attached. Before replying, they can check that the style holds across far more than three images.",
    color: "#f59e0b",
  },
  {
    icon: markRaw(BookOutline),
    title: "A picture-book or comics editor",
    description:
      "Spreads, covers and comic pages sit together, so they judge storytelling and characters across many pages, not one hero image.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(BriefcaseOutline),
    title: "An agent or a game studio",
    description:
      "Environment roughs, character sheets and props side by side show how broad your concept work runs before anyone books a call.",
    color: "#22c55e",
  },
  {
    icon: markRaw(BrowsersOutline),
    title: "People who find your site",
    description:
      "The ones who want more than your selection can keep going: the map embedded below it holds the rest of your published work.",
    color: "#8b5cf6",
  },
];

const embedPoints = [
  "Plain iframe: nothing to install on your site",
  "Fills whatever space you give it, wide or narrow",
  "A badge with the map's title and your name leads to the full page",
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
    title: "Upload and analyze your work",
    description:
      "Add your pieces under Your work and run the analysis; Pictoreka works out where each one belongs. References live in their own tab and can't reach the public map.",
  },
  {
    title: "Set the opening view",
    description:
      "In the Map, pick the clustering type and guides a visitor should land on. The pieces come from your work in the Map; references are dropped automatically.",
  },
  {
    title: "Share it from a desktop",
    description:
      "The Share button sits in the Map on desktop. The first time, pick a username for your public page; the dialog then gives you both the link and the HTML snippet.",
  },
  {
    title: "Refresh after new work",
    description:
      "The public copy stays frozen. After a new book or a batch of commissions, press Update with current map; nobody needs a new link and embeds keep working.",
  },
];

const controls = [
  {
    icon: markRaw(SnowOutline),
    title: "Frozen until you refresh",
    description:
      "Work you add later only goes public when you update the map, so check for anything still under NDA or embargo before you press it.",
    color: "#06b6d4",
  },
  {
    icon: markRaw(EyeOffOutline),
    title: "References are never published",
    description:
      "Nor are scores, notes, collections, search or filters. The shared copy holds the images, their titles and where they sit.",
    color: "#8b5cf6",
  },
  {
    icon: markRaw(LinkOutline),
    title: "One address for everything public",
    description:
      "Your username page holds the map and any portfolios you've published, so a single link covers both.",
    color: "#22c55e",
  },
  {
    icon: markRaw(CloseCircleOutline),
    title: "Take it down when you like",
    description:
      "Stop sharing removes the map from its link and from every site that embeds it.",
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
