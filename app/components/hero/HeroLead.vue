<template>
  <p class="lx-lead lx-hero__lead">
    <slot>
      <!-- {{ " " }}: Vue drops the whitespace between the spans, and they
           run inline on phones and narrow laptops. -->
      <span>AI that reads your finals, sketches and references.</span>{{ " " }}
      <span>
        <strong>Chat</strong> with your archive, <strong>rank</strong> your
        best work, <strong>build</strong> your portfolio.
      </span>{{ " " }}
      <span>Made for illustrators, digital artists and AI creators.</span>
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
