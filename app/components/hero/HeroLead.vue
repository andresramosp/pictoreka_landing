<template>
  <p class="lx-lead lx-hero__lead">
    <slot>
      <span>
        <strong>Pictoreka</strong> keeps the references you collect apart from
        the work you make, and reads both with AI.
      </span>
      <span>
        <strong>Find</strong> any image by describing it,
        <strong>follow</strong> every character across your pieces,
        <strong>rank</strong> your own work for the market you're after.
      </span>
      <span>
        Bring one <strong>book</strong>, your <strong>portfolio</strong> or
        your whole <strong>archive</strong>.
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
