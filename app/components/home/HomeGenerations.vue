<template>
  <!-- For AI creators: the problem is volume, not organization. Four steps
       from a pile of generations to a curated set, each one a feature the
       app has today (docs/landing-hechos.md). No captures: text only. -->
  <section id="generations" class="lx-section">
    <div class="lx-container">
      <SectionIntro eyebrow="For AI creators" align="center">
        <template #title>
          Too many generations.
          <em class="lx-accent">Not enough curation.</em>
        </template>
        <p>
          One session in Midjourney, Stable Diffusion or Flux leaves hundreds
          of variations; a project, thousands. Generating is the easy part.
          Pictoreka is for what comes after:
          <strong>finding the gems</strong> and turning them into a library
          you can make sense of.
        </p>
      </SectionIntro>

      <ol class="gen-steps">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          v-reveal="index * 90"
          class="lx-card gen-step"
        >
          <span class="gen-step__num">{{ String(index + 1).padStart(2, "0") }}</span>
          <n-icon size="22" class="gen-step__icon"><component :is="step.icon" /></n-icon>
          <h3 class="gen-step__title">{{ step.title }}</h3>
          <p class="gen-step__text">{{ step.text }}</p>
        </li>
      </ol>

      <p v-reveal class="gen-close">
        Generate freely.
        <em class="lx-accent">Curate intelligently.</em>
      </p>
    </div>
  </section>
</template>

<script setup>
import { markRaw } from "vue";
import {
  CopyOutline,
  MapOutline,
  TrophyOutline,
  AlbumsOutline,
} from "@vicons/ionicons5";

const steps = [
  {
    icon: markRaw(CopyOutline),
    title: "Clear out the near-copies",
    text: "Check duplicates finds exact copies and near-identical variations. Review them side by side and keep the one you want.",
  },
  {
    icon: markRaw(MapOutline),
    title: "See every direction at once",
    text: "The Map groups similar generations together, so each idea and its variations sit side by side instead of scattered across folders.",
  },
  {
    icon: markRaw(TrophyOutline),
    title: "Find the gems",
    text: "Rank thousands of images on craft, composition, aesthetics and originality, and see the strongest first.",
  },
  {
    icon: markRaw(AlbumsOutline),
    title: "Build coherent collections",
    text: "Turn the keepers into collections, moodboards and portfolios that hold together by look, palette or story.",
  },
];
</script>

<style scoped>
.gen-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.gen-step {
  display: grid;
  align-content: start;
  gap: 0.7rem;
  padding: clamp(22px, 2.4vw, 32px);
}

.gen-step__num {
  font-size: var(--lx-fs-sm);
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--lx-text-3);
}

.gen-step__icon {
  color: var(--lx-accent);
}

.gen-step__title {
  font-family: var(--lx-font-display);
  font-weight: 380;
  font-size: 1.3rem;
  line-height: 1.2;
  letter-spacing: -0.015em;
  color: var(--lx-text);
}

.gen-step__text {
  color: var(--lx-text-2);
  line-height: 1.6;
}

.gen-close {
  margin-top: clamp(32px, 4vw, 56px);
  text-align: center;
  font-family: var(--lx-font-display);
  font-weight: 380;
  font-size: clamp(1.4rem, 2.4vw, 2rem);
  letter-spacing: -0.02em;
  color: var(--lx-text);
}

@media (max-width: 1180px) {
  .gen-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .gen-steps {
    grid-template-columns: 1fr;
  }
}
</style>
