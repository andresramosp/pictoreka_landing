<template>
  <figure class="lx-shot" :class="{ 'lx-shot--bare': bare }" :style="frameStyle">
    <div v-if="chrome && !bare" class="lx-shot__bar" aria-hidden="true">
      <span class="lx-shot__dot" />
      <span class="lx-shot__dot" />
      <span class="lx-shot__dot" />
      <span v-if="barLabel" class="lx-shot__label">{{ barLabel }}</span>
    </div>
    <div ref="mediaRef" class="lx-shot__media">
      <slot>
        <video
          v-if="videoSrc"
          ref="videoRef"
          :src="videoSrc"
          :poster="poster || undefined"
          muted
          :loop="!startAt"
          playsinline
          preload="metadata"
          :aria-label="alt || undefined"
          @loadedmetadata="seekToStart"
          @loadeddata="applyPlaybackRate"
          @ended="restartFromStart"
        />
        <img
          v-else-if="imageSrc"
          :src="imageSrc"
          :alt="alt || spec?.what || ''"
          :loading="loading"
          decoding="async"
        />
        <ShotPlaceholder v-else-if="spec" :spec="spec" />
      </slot>
    </div>
  </figure>
</template>

<script setup>
// Every screenshot and video on a landing goes through this frame so they
// share one border, radius, shadow and aspect ratio, whatever the capture.
import { isVideo, shotSpec, shotUrl } from "~/config/shots";

const props = defineProps({
  /** Key in app/config/shots.ts. Wins over src/video; draws a placeholder
   *  until the capture exists in app/assets/shots/. */
  shot: { type: String, default: "" },
  src: { type: String, default: "" },
  alt: { type: String, default: "" },
  video: { type: String, default: "" },
  poster: { type: String, default: "" },
  playbackRate: { type: Number, default: 1 },
  /** Second the video starts and loops back to. */
  startAt: { type: Number, default: 0 },
  /** Small caption in the window bar, e.g. "Pictoreka — Search". */
  label: { type: String, default: "" },
  chrome: { type: Boolean, default: true },
  /** No window at all: only the rounded media and its shadow. */
  bare: { type: Boolean, default: false },
  /** CSS aspect-ratio of the media area; "auto" keeps the asset's own. */
  ratio: { type: String, default: "16 / 10" },
  /** cover | contain */
  fit: { type: String, default: "cover" },
  /** object-position of the asset inside the frame. */
  focus: { type: String, default: "50% 0%" },
  loading: { type: String, default: "lazy" },
});

const spec = computed(() => (props.shot ? shotSpec(props.shot) : null));
const shotFile = computed(() => (props.shot ? shotUrl(props.shot) : null));
const videoSrc = computed(() =>
  props.shot ? (shotFile.value && isVideo(spec.value?.file || "") ? shotFile.value : "") : props.video,
);
// A shot whose own file is not there yet (a video still to be recorded) may
// name another shot to stand in for it; the frame then takes that one's shape.
const fallbackKey = computed(() => (props.shot && !shotFile.value ? spec.value?.fallback || "" : ""));
const fallbackUrl = computed(() => (fallbackKey.value ? shotUrl(fallbackKey.value) : null));
const imageSrc = computed(() =>
  props.shot
    ? shotFile.value && !isVideo(spec.value?.file || "")
      ? shotFile.value
      : fallbackUrl.value || ""
    : props.src,
);
// The spec of what is actually drawn: the shot itself or its stand-in.
const shownSpec = computed(() => (fallbackUrl.value ? shotSpec(fallbackKey.value) : spec.value));
const barLabel = computed(() => props.label || spec.value?.label || "");

const frameStyle = computed(() => ({
  "--lx-shot-ratio": shownSpec.value?.frame || (fallbackUrl.value ? "16 / 10" : props.ratio),
  "--lx-shot-fit": props.fit,
  "--lx-shot-focus": props.focus,
}));

const mediaRef = ref(null);
const videoRef = ref(null);
let observer = null;

const applyPlaybackRate = () => {
  if (videoRef.value) videoRef.value.playbackRate = props.playbackRate;
};

const seekToStart = () => {
  if (videoRef.value && props.startAt) videoRef.value.currentTime = props.startAt;
};

// Native loop always rewinds to 0, so a custom start loops by hand.
const restartFromStart = () => {
  seekToStart();
  videoRef.value?.play?.().catch(() => {});
};

// Videos only play while on screen, which keeps long pages light.
onMounted(() => {
  if (!videoSrc.value || !videoRef.value) return;
  observer = new IntersectionObserver(
    ([entry]) => {
      const el = videoRef.value;
      if (!el) return;
      if (entry.isIntersecting) el.play?.().catch(() => {});
      else el.pause?.();
    },
    { threshold: 0.15 },
  );
  observer.observe(mediaRef.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>
