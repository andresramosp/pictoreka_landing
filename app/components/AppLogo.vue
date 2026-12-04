<template>
  <!-- Logo chosen on 2026-12-03 (board «Pictoreka logo», I2); the same mark as the app's
       pictoreka_web/src/components/PictorekaMark.vue. -->
  <div
    class="pictoreka-logo"
    :class="[`logo-size-${size}`, `logo-layout-${layout}`]"
    :style="logoStyle"
  >
    <svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <g class="logo-mark__tiles">
        <rect x="4" y="4" width="24" height="34" rx="5" />
        <rect x="32" y="4" width="28" height="18" rx="5" />
        <rect x="32" y="26" width="28" height="34" rx="5" />
      </g>
      <circle cx="16" cy="51" r="9" class="logo-mark__dot" />
    </svg>
    <span v-if="layout !== 'icon'" class="logo-words">
      <span class="logo-name">
        <span aria-hidden="true">p<span class="logo-dotless">ı<span class="logo-idot" /></span>ctoreka</span>
        <span class="sr-only">Pictoreka</span>
      </span>
      <span v-if="withClaim" class="logo-claim">AI curation for illustrators</span>
    </span>
    <span v-else class="sr-only">Pictoreka</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

type LogoLayout = "horizontal" | "vertical" | "icon";

interface Props {
  size?: "normal" | "large" | "small" | "tiny";
  height?: number; // height of the mark in px; wins over size
  layout?: LogoLayout;
  withClaim?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: "normal",
  layout: "vertical",
  withClaim: false,
});

const logoStyle = computed(() =>
  props.height ? { "--logo-h": `${props.height}px` } : {},
);
</script>

<script lang="ts">
export default {
  name: "AppLogo",
};
</script>

<style scoped>
.pictoreka-logo {
  --logo-h: 40px;
  flex-shrink: 0;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: calc(var(--logo-h) * 0.3);
  color: var(--lx-text, currentColor);
  text-decoration: none;
}

.logo-layout-vertical {
  flex-direction: column;
  text-align: center;
}

.logo-mark {
  width: var(--logo-h);
  height: var(--logo-h);
  flex-shrink: 0;
}

.logo-mark__tiles {
  fill: var(--lx-accent, #2f3fd8);
}

[data-theme="dark"] .logo-mark__tiles {
  fill: #3a4ae0;
}

.logo-mark__dot {
  fill: #d9481f;
}

/* The dot of the i is the vermilion of the mark. */
.logo-dotless {
  position: relative;
  display: inline-block;
}

.logo-idot {
  position: absolute;
  left: 50%;
  top: 0.06em;
  width: 0.21em;
  height: 0.21em;
  margin-left: -0.105em;
  border-radius: 50%;
  background: #d9481f;
}

.logo-words {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.logo-name {
  font-family: "Bricolage Grotesque", Inter, system-ui, sans-serif;
  font-weight: 700;
  letter-spacing: -0.035em;
  font-size: calc(var(--logo-h) * 0.8);
}

.logo-claim {
  margin-top: 0.35em;
  font-size: max(11px, calc(var(--logo-h) * 0.26));
  font-weight: 500;
  color: var(--lx-text-3, currentColor);
  letter-spacing: 0.01em;
}

.logo-size-tiny {
  --logo-h: 24px;
}

.logo-size-small {
  --logo-h: 34px;
}

.logo-size-normal {
  --logo-h: 56px;
}

.logo-size-large {
  --logo-h: 80px;
}

@media (max-width: 768px) {
  .pictoreka-logo {
    --logo-h: 30px;
  }

  .logo-size-tiny {
    --logo-h: 22px;
  }
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
