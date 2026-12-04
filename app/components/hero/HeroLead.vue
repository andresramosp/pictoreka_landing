<template>
  <p class="lx-lead lx-hero__lead">
    <slot>
      <span>
        <strong>Pictoreka</strong> is an AI organizer and curator for
        illustrators, comic artists and concept artists, and for anything
        drawn, painted or designed.
      </span>
      <span>
        It reads your finals, sketches and saved references:
        <strong>find</strong> any piece by describing it,
        <strong>rank</strong> your work for the market you're after,
        <strong>build</strong> a portfolio from your strongest pieces.
      </span>
    </slot>
  </p>
</template>

<style scoped>
.lx-hero__lead {
  font-size: 1.04rem;
  line-height: 1.7;
}

.lx-hero__lead > span,
.lx-hero__lead > :slotted(span) {
  display: block;
  text-wrap: balance;
}

@media (max-width: 640px) {
  /* One flowing paragraph on phones: the three sentences as separate
     blocks would each break into two short lines. */
  .lx-hero__lead > span,
  .lx-hero__lead > :slotted(span) {
    display: inline;
  }
}
</style>
