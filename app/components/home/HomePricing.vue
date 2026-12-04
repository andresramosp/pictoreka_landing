<template>
  <section id="pricing" class="lx-section">
    <div class="lx-container">
      <SectionIntro eyebrow="Pricing" align="center">
        <template #title>
          Pay for what you <em class="lx-accent">analyze</em>
        </template>
        <p>
          No subscription. Uploading is free; you choose which pieces get
          analyzed, and when. Work and references count the same.
        </p>
      </SectionIntro>
      <!-- The packs come from the API (Stripe). While Pictoreka sells none,
           the slider stays empty and the welcome pack card shows instead. -->
      <div v-reveal="120">
        <PricingSlider
          :visible="true"
          @get-started="emit('signup')"
          @empty="hasPacks = false"
        />
        <div v-if="!hasPacks" class="welcome-pack">
          <p class="welcome-pack__eyebrow">Every new account</p>
          <p class="welcome-pack__amount">
            <strong>100</strong> analyses <span>+</span> <strong>500</strong> credits
          </p>
          <p class="welcome-pack__desc">
            Free, to try Pictoreka on your own work. Search, similar pieces and
            the other tools also have free daily uses.
          </p>
          <LxButton block @click="emit('signup')">{{ isOpenMode ? "Create your free account" : "Join the waitlist" }}</LxButton>
          <p class="welcome-pack__note">
            Paid analysis packs are on their way. Need more in the meantime?
            <a href="mailto:hello@pictoreka.com" class="lx-inline-link">Write to us</a>.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const emit = defineEmits(["signup"]);
const hasPacks = ref(true);
const { isOpenMode } = useRegistrationMode();
</script>

<style scoped>
.welcome-pack {
  max-width: 560px;
  margin: 0 auto;
  padding: clamp(28px, 4vw, 44px);
  border-radius: 32px;
  background: var(--lx-surface);
  border: 1px solid var(--lx-line-2);
  box-shadow: var(--lx-shadow-md), var(--lx-highlight);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.welcome-pack__eyebrow {
  margin: 0;
  font-size: var(--lx-fs-eyebrow);
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lx-text-3);
}

.welcome-pack__amount {
  margin: 0;
  font-family: var(--lx-font-display);
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  line-height: 1.1;
  color: var(--lx-text);
}

.welcome-pack__amount strong {
  color: var(--lx-accent);
  font-weight: 700;
}

.welcome-pack__amount span {
  color: var(--lx-text-3);
  font-weight: 400;
}

.welcome-pack__desc,
.welcome-pack__note {
  margin: 0;
  color: var(--lx-text-2);
  line-height: 1.55;
}

.welcome-pack__note {
  font-size: var(--lx-fs-sm);
  color: var(--lx-text-3);
}
</style>
