<template>
  <div
    class="lx-rshot"
    :class="{ 'has-phone': phone }"
    :style="ready.length ? { aspectRatio: tallest } : undefined"
  >
    <ShotFrame v-if="ready.length" :ratio="ready[current].ratio" bare>
      <img
        v-for="(shot, i) in ready"
        :key="shot.url"
        :src="shot.url"
        :alt="i === current ? shot.alt : ''"
        :aria-hidden="i !== current"
        :loading="i === 0 ? 'eager' : 'lazy'"
        decoding="async"
        class="lx-rshot__slide"
        :class="{
          'is-active': i === current,
          'is-leaving': i === previous,
        }"
      />
    </ShotFrame>
    <!-- No capture yet: the placeholder of the first one. -->
    <ShotFrame v-else :shot="images[0]" ratio="16 / 10" bare />
    <span v-if="phone" class="lx-rshot__phone">
      <ShotFrame shot="home-hero-mobile" ratio="9 / 19" bare />
    </span>
  </div>
</template>

<script setup>
import { shotSpec, shotUrl } from "~/config/shots";

const props = defineProps({
  /** Phone capture hanging off the bottom-left corner of the capture. */
  phone: { type: Boolean, default: false },
  /** Keys of app/config/shots.ts shown in turn. The frame takes the shape of
   *  the one on screen, so no capture is cropped. */
  images: {
    type: Array,
    default: () => ["home-hero", "moodboard-board", "portfolio-public"],
  },
  interval: { type: Number, default: 3500 },
});

// Only the captures that exist rotate.
const ready = computed(() =>
  props.images
    .map((key) => ({
      url: shotUrl(key),
      alt: shotSpec(key)?.what || "",
      ratio: shotSpec(key)?.frame || "16 / 10",
    }))
    .filter((shot) => shot.url),
);

// The box keeps the height of the tallest capture, so the page below never
// moves when the frame changes shape.
const ratioValue = (ratio) => {
  const [w, h] = ratio.split("/").map(Number);
  return w / h;
};
const tallest = computed(
  () => ready.value.reduce((a, b) => (ratioValue(a.ratio) < ratioValue(b.ratio) ? a : b)).ratio,
);

const current = ref(0);
const previous = ref(-1);
let timer = null;
let startTimer = null;

// The first capture gets its full turn once the entrance animation
// (lx-side-in: 0.25s delay + 1.6s) has landed, so it is the one people see.
const ENTRANCE_MS = 1850;

onMounted(() => {
  if (ready.value.length < 2) return;
  startTimer = setTimeout(() => {
    timer = setInterval(() => {
      previous.value = current.value;
      current.value = (current.value + 1) % ready.value.length;
    }, props.interval);
  }, ENTRANCE_MS);
});

onBeforeUnmount(() => {
  clearTimeout(startTimer);
  clearInterval(timer);
});
</script>

<style scoped>
.lx-rshot {
  position: relative;
  perspective: 1800px;
}

/* The capture turns slightly towards the copy. On load it slides in from
   the right, turned much further, and closes onto that angle; the phone
   rises once it has landed. */
.lx-rshot :deep(.lx-shot) {
  transform-origin: 0% 50%;
  transform: rotateY(-10deg);
  animation: lx-side-in 1.6s 0.25s var(--lx-ease) both;
}

@keyframes lx-side-in {
  from {
    opacity: 0;
    transform: translateX(38%) rotateY(-42deg);
  }
}

/* The frame takes the shape of the capture on screen. The incoming one
   drifts in from the right out of a soft blur while the outgoing one sinks
   back, so the change reads as one movement. */
.lx-rshot :deep(.lx-shot__media) {
  transition: aspect-ratio 1.1s var(--lx-ease);
}

.lx-rshot__slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  filter: blur(8px);
  transform: translate3d(3%, 0, 0) scale(1.06);
  transition:
    opacity 1.1s var(--lx-ease),
    filter 1.1s var(--lx-ease),
    transform 1.8s var(--lx-ease);
}

.lx-rshot__slide.is-active {
  z-index: 1;
  opacity: 1;
  filter: none;
  transform: none;
}

.lx-rshot__slide.is-leaving {
  opacity: 0;
  filter: blur(4px);
  transform: translate3d(-2%, 0, 0) scale(0.97);
}

/* Phone over the bottom-left corner of the capture. As in the product
   stage, clip-path trims the halo baked into the asset and the wrapper
   casts the shadow. */
.lx-rshot__phone {
  position: absolute;
  z-index: 2;
  left: -4%;
  bottom: -16%;
  width: 17%;
  pointer-events: none;
  filter: drop-shadow(0 28px 40px rgba(0, 0, 0, 0.6))
    drop-shadow(0 6px 12px rgba(0, 0, 0, 0.35));
  animation: lx-phone-in 1s 1.2s var(--lx-ease) both;
}

.lx-rshot__phone :deep(.lx-shot__media) {
  border-radius: 18px;
}

@keyframes lx-side-up {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
}

@keyframes lx-phone-in {
  from {
    opacity: 0;
    transform: translateY(18%);
  }
}

/* Single column: the capture goes under the copy, facing front, with
   room below for the hanging phone when there is one. */
@media (max-width: 1023px) {
  .lx-rshot {
    width: 100%;
    max-width: 720px;
    margin-inline: auto;
  }

  .lx-rshot.has-phone {
    margin-bottom: 14%;
  }

  .lx-rshot :deep(.lx-shot) {
    transform: none;
    animation-name: lx-side-up;
  }

  .lx-rshot__phone {
    left: auto;
    right: -2%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lx-rshot :deep(.lx-shot),
  .lx-rshot__phone {
    animation: none;
  }

  .lx-rshot__slide,
  .lx-rshot__slide.is-leaving {
    filter: none;
    transform: none;
    transition: opacity 0.6s ease;
  }
}
</style>
