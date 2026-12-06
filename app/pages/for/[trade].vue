<template>
  <n-config-provider :theme="currentTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="lx-page lx-numbered trade-page">
        <PageNav :source="source" :links="navLinks" />

        <PageHero :eyebrow="trade.eyebrow">
          <template #title>
            {{ trade.titleBefore }}
            <em class="lx-accent">{{ trade.titleAccent }}</em>
          </template>
          <p v-for="line in trade.lead" :key="line">{{ line }}</p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #note>
            <p class="trade-promise">
              <n-icon size="16"><ShieldCheckmarkOutline /></n-icon>
              AI that reads your art. Never generates images, never trains on it.
            </p>
          </template>
          <template #visual>
            <ShotFrame :shot="trade.heroShot" ratio="16 / 10" />
          </template>
        </PageHero>

        <!-- The jobs of this field, each pointing at the tool that does it. -->
        <section id="jobs" class="lx-section">
          <div class="lx-container">
            <SectionIntro eyebrow="What it helps with" align="center">
              <template #title>
                Built around <em class="lx-accent">how you work</em>
              </template>
            </SectionIntro>
            <ul class="lx-columns" style="--lx-cols: 4">
              <li
                v-for="(job, i) in trade.jobs"
                :key="job.title"
                v-reveal="i * 70"
                class="lx-column"
              >
                <span class="lx-icon-tile">
                  <n-icon size="18"><component :is="icons[job.icon]" /></n-icon>
                </span>
                <h3 class="lx-column__title">{{ job.title }}</h3>
                <p class="lx-column__text">{{ job.text }}</p>
                <NuxtLink :to="job.to" class="lx-link trade-more">
                  Learn more
                  <n-icon size="15"><ArrowForwardOutline /></n-icon>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </section>

        <MediaSplitSection
          id="search"
          eyebrow="Search by description"
          :shot="trade.search.shot"
          ratio="16 / 10"
          learn-more-to="/illustration-search/"
          @demo="goToDemo('search')"
        >
          <template #title>
            {{ trade.search.titleBefore }}
            <em class="lx-accent">{{ trade.search.titleAccent }}</em>
          </template>
          <p>{{ trade.search.text }}</p>
          <ul class="trade-queries" aria-label="Example searches">
            <li v-for="query in trade.search.queries" :key="query">
              <n-icon size="14"><SearchOutline /></n-icon>
              {{ query }}
            </li>
          </ul>
        </MediaSplitSection>

        <MediaSplitSection
          id="lens"
          reverse
          :eyebrow="`The ${trade.lens} lens`"
          :shot="trade.lensShot"
          ratio="16 / 10"
          learn-more-to="/illustration-scoring/"
          @demo="goToDemo('library/work')"
        >
          <template #title>
            {{ trade.lensTitleBefore ?? "Ranked the way" }}
            <em class="lx-accent">{{ trade.lensTitleAccent ?? "your market looks" }}</em>
          </template>
          <p>{{ trade.lensText }}</p>
          <p class="trade-lens-note">
            <strong>{{ trade.lens }}:</strong> {{ trade.lensNote }}
          </p>
          <p class="trade-lens-small">
            Every piece of your work is scored on Craft, Composition, Aesthetics
            and Originality, plus Story, Concept, Humor and Readability where they
            apply. References are analyzed too; their scores stay off unless you
            turn them on, and they're never ranked against your work.
          </p>
        </MediaSplitSection>

        <FaqSection :faqs="trade.faqs" @toggle="onFaqToggle">
          <template #title>
            Frequently asked <em class="lx-accent">questions</em>
          </template>
          <p>{{ trade.name }} and Pictoreka</p>
        </FaqSection>

        <PageCta>
          <template #title>
            Your archive, <em class="lx-accent">read as a whole.</em>
          </template>
          <p>
            New accounts start with 100 free analyses: bring a project, your
            portfolio or the references you've been collecting.
          </p>
          <template #actions>
            <LxButton icon="play" @click="goToDemo">Try the Demo</LxButton>
            <LxButton variant="ghost" @click="goToSignup">
              {{ joinButtonLabel }}
            </LxButton>
          </template>
          <template #links>
            Other fields:
            <template v-for="(other, i) in otherTrades" :key="other.slug">
              <span v-if="i" class="lx-sep" aria-hidden="true">·</span>
              <NuxtLink :to="`/for/${other.slug}/`">{{ other.name }}</NuxtLink>
            </template>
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
  AlbumsOutline,
  ArrowForwardOutline,
  ChatbubblesOutline,
  CopyOutline,
  GridOutline,
  LayersOutline,
  MapOutline,
  PeopleOutline,
  SearchOutline,
  ShieldCheckmarkOutline,
  TrophyOutline,
} from "@vicons/ionicons5";
import RequestAccessDialog from "~/components/RequestAccessDialog.vue";
import { TRADES, getTrade } from "~/config/trades";
import { trackEvent, trackUserAction } from "~/utils/analytics";

const icons = {
  AlbumsOutline: markRaw(AlbumsOutline),
  ChatbubblesOutline: markRaw(ChatbubblesOutline),
  CopyOutline: markRaw(CopyOutline),
  GridOutline: markRaw(GridOutline),
  LayersOutline: markRaw(LayersOutline),
  MapOutline: markRaw(MapOutline),
  PeopleOutline: markRaw(PeopleOutline),
  SearchOutline: markRaw(SearchOutline),
  TrophyOutline: markRaw(TrophyOutline),
};

const route = useRoute();
const trade = getTrade(String(route.params.trade));
if (!trade) {
  throw createError({ statusCode: 404, statusMessage: "Page not found", fatal: true });
}

const source = `trade_${trade.slug}`;
const otherTrades = TRADES.filter((other) => other.slug !== trade.slug);
const SITE_URL = "https://www.pictoreka.com";
const pageUrl = `${SITE_URL}/for/${trade.slug}/`;

useSEO(undefined, {
  title: trade.seo.title,
  description: trade.seo.description,
  keywords: trade.seo.keywords,
  ogType: "website",
  twitterCard: "summary_large_image",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: trade.seo.title,
      description: trade.seo.description,
      url: pageUrl,
      isPartOf: { "@type": "WebSite", name: "Pictoreka", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: trade.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: trade.name, item: pageUrl },
      ],
    },
  ],
});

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
  { label: "Overview", target: "jobs" },
  { label: "Search", target: "search" },
  { label: "Ranking", target: "lens" },
  { label: "FAQ", target: "faq" },
];

// One demo account; the default screen is the Library.
const goToDemo = (screen = "library/work") => {
  trackUserAction("navigate_to_demo", source);
  window.open(`${config.public.appUrl}/demo/${typeof screen === "string" ? screen : "library/work"}`, "_blank");
};

const goToSignup = () => {
  trackUserAction("open_signup", source);
  if (isOpenMode.value) {
    window.open(`${config.public.appUrl}/auth`, "_blank");
  } else {
    showRequestDialog.value = true;
  }
};

const onFaqToggle = (index, isOpen) => {
  trackEvent("faq_toggle", { page: source, faq_index: index, action: isOpen ? "open" : "close" });
};

onMounted(() => {
  initTheme();
  smoothScroll.enable();
});

onBeforeUnmount(() => smoothScroll.disable());
</script>

<style scoped>
.trade-promise {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--lx-ok) 9%, transparent);
  border: 1px solid color-mix(in srgb, var(--lx-ok) 28%, transparent);
  color: var(--lx-text-2);
  font-size: var(--lx-fs-sm);
  font-weight: 500;
}

.trade-promise .n-icon {
  color: var(--lx-ok);
  flex-shrink: 0;
}

.trade-more {
  margin-top: 0.4rem;
}

.trade-queries {
  list-style: none;
  margin: 1.2rem 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.trade-queries li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--lx-line-2);
  background: var(--lx-surface);
  color: var(--lx-text-2);
  font-size: var(--lx-fs-sm);
}

.trade-queries .n-icon {
  color: var(--lx-accent);
}

.trade-lens-note {
  padding: 0.8rem 1rem;
  border-radius: var(--lx-radius-sm);
  background: color-mix(in srgb, var(--lx-accent) 7%, transparent);
  color: var(--lx-text);
}

.trade-lens-small {
  font-size: var(--lx-fs-sm);
  color: var(--lx-text-3);
}
</style>
