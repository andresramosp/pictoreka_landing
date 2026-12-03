<template>
  <!-- Stand-in for a capture that hasn't been taken yet (see app/config/shots.ts). -->
  <div class="shot-ph" role="img" :aria-label="`Screenshot pending: ${spec.what}`">
    <svg class="shot-ph__icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="M4 18l5.5-5.5 4 4 2.5-2.5L20 18" />
    </svg>
    <p class="shot-ph__what">{{ spec.what }}</p>
    <code class="shot-ph__file">assets/shots/{{ spec.file }}</code>
  </div>
</template>

<script setup lang="ts">
import type { ShotSpec } from "~/config/shots";

defineProps<{ spec: ShotSpec }>();
</script>

<style scoped>
.shot-ph {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 7%;
  text-align: center;
  background:
    repeating-linear-gradient(
      -45deg,
      transparent 0 14px,
      color-mix(in srgb, var(--lx-accent) 4%, transparent) 14px 28px
    ),
    var(--lx-bg-2);
  border: 1.5px dashed color-mix(in srgb, var(--lx-accent) 35%, transparent);
  border-radius: inherit;
  color: var(--lx-text-2);
  container-type: inline-size;
}

.shot-ph__icon {
  width: clamp(22px, 9cqi, 44px);
  height: auto;
  fill: none;
  stroke: var(--lx-accent);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.7;
}

.shot-ph__what {
  margin: 0;
  max-width: 46ch;
  font-size: clamp(0.72rem, 3.2cqi, 0.95rem);
  line-height: 1.45;
}

.shot-ph__file {
  font-size: clamp(0.62rem, 2.4cqi, 0.75rem);
  color: var(--lx-text-3);
  background: var(--lx-surface);
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--lx-line);
  overflow-wrap: anywhere;
}

@container (max-width: 200px) {
  .shot-ph__what {
    display: none;
  }
}
</style>
