<template>
  <!-- How Pictoreka uses AI: what it does with your images and what it never
       does. Same two-card layout as «Not a generator» on /illustration-moodboard/.
       Every line must hold true in the app (docs/landing-hechos.md). -->
  <section id="ai" class="lx-section">
    <div class="lx-container">
      <SectionIntro eyebrow="How the AI works" align="center">
        <template #title>
          AI that reads your work.
          <em class="lx-accent">It never makes it.</em>
        </template>
        <p>
          Pictoreka uses AI to <strong>organize</strong> and
          <strong>curate</strong> what you've already made and collected,
          whether you work on paper, on screen or with a prompt. It doesn't
          draw, it doesn't edit, and it doesn't learn from your art.
        </p>
      </SectionIntro>

      <div class="ai-compare">
        <div v-reveal class="lx-card ai-compare__card is-does">
          <div class="ai-compare__glow" aria-hidden="true" />
          <h3 class="ai-compare__title">
            <n-icon size="20"><ScanOutline /></n-icon>
            What the AI does
          </h3>
          <ul class="lx-list">
            <li v-for="item in does" :key="item">
              <span class="lx-tick" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
        <div v-reveal="120" class="lx-card ai-compare__card is-never">
          <h3 class="ai-compare__title">
            <n-icon size="20"><BanOutline /></n-icon>
            What it never does
          </h3>
          <ul class="lx-list">
            <li v-for="item in never" :key="item">
              <span class="ai-cross" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { BanOutline, ScanOutline } from "@vicons/ionicons5";

const does = [
  "Reads each piece: type, finish, technique, palette, characters and lettering",
  "Finds any piece when you describe it",
  "Groups similar pieces on a map of your archive",
  "Ranks your own work for the market you're after",
  "Suggests pieces for moodboards and portfolios; you decide what stays",
];

const never = [
  "Generates, edits or transforms an image",
  "Trains AI models on your work or your references",
  "Shares or sells your images",
  "Publishes anything you haven't chosen to publish",
  "Keeps your originals: only a reduced copy is uploaded",
];
</script>

<style scoped>
.ai-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 2vw, 28px);
  max-width: 1080px;
  margin-inline: auto;
}

.ai-compare__card {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: grid;
  align-content: start;
  gap: 1.5rem;
  padding: clamp(28px, 3.5vw, 48px);
}

.ai-compare__card.is-does {
  box-shadow: var(--lx-shadow-md), var(--lx-highlight);
}

.ai-compare__card.is-never {
  background: var(--lx-bg-2);
}

.ai-compare__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    70% 60% at 0% 0%,
    var(--lx-glow-1),
    transparent 70%
  );
}

.ai-compare__title {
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

.is-does .ai-compare__title .n-icon {
  color: var(--lx-accent);
}

.is-never .ai-compare__title .n-icon {
  color: var(--lx-text-3);
}

/* Muted cross, the counterpart of .lx-tick (as on /illustration-moodboard/). */
.ai-cross {
  position: relative;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid var(--lx-line-2);
}

.ai-cross::before,
.ai-cross::after {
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

.ai-cross::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}

@media (max-width: 760px) {
  .ai-compare {
    grid-template-columns: 1fr;
  }
}
</style>
