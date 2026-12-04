<template>
  <!-- Stacked on purpose: the hero right above is already a text/media
       split, so a second one would read as a repeated hero. -->
  <section id="overview" class="lx-section">
    <div class="lx-container lx-container--narrow">
      <SectionIntro eyebrow="Overview" align="center">
        <template #title>
          Your archive, understood <em class="lx-accent">as a whole</em>
        </template>
        <p>
          Pictoreka reads your <strong>pieces</strong> and your
          <strong>references</strong> together and learns how they relate,
          surfacing the <strong>themes</strong>, <strong>characters</strong>,
          <strong>palettes</strong> and <strong>patterns</strong> that folders
          and boards keep hidden.
        </p>
      </SectionIntro>
    </div>

    <!-- Wider than the intro so the video carries the section. -->
    <div class="lx-container">
      <div
        v-reveal="{ variant: 'scale', delay: 120 }"
        v-scroll-progress="{ from: 1, to: 0.3, disableBelow: 760 }"
      >
        <!-- Each frame only plays while visible, so the hidden one never
             starts. -->
        <ShotFrame
          class="lx-zoom overview-video--desktop"
          shot="home-overview"
          ratio="16 / 9"
          :playback-rate="1.35"
        />
        <ShotFrame
          class="overview-video--mobile"
          shot="home-overview-mobile"
          ratio="4 / 5"
          :playback-rate="1.35"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.overview-video--mobile {
  display: none;
}

@media (max-width: 760px) {
  .overview-video--desktop {
    display: none;
  }

  .overview-video--mobile {
    display: block;
  }
}
</style>
