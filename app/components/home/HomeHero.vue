<template>
  <div class="lx-fold">
    <HeroShowcaseRight
      phone
      :images="['map-atlas', 'search-results', 'characters']"
      @demo="goToDemo"
      @signup="emit('signup')"
    />

    <MarqueeStrip
      v-if="SHOW_FEATURES_STRIP"
      :items="features"
      :repeat="1"
      :duration="40"
    />
  </div>
</template>

<script setup>
import { provide } from "vue";
import HeroShowcaseRight from "~/components/hero/HeroShowcaseRight.vue";
import { trackUserAction } from "~/utils/analytics";

const emit = defineEmits(["signup"]);

// Franja de funcionalidades bajo el hero. Si está activa, la fila de campos
// del hero queda fija para no tener dos cintas en movimiento a la vez.
const SHOW_FEATURES_STRIP = true;
provide("heroGenresStatic", SHOW_FEATURES_STRIP);

const features = [
  { label: "Search by description" },
  { label: "Rank your best work" },
  { label: "Portfolio builder" },
  { label: "Character tracking" },
  { label: "Map of your archive" },
  { label: "Style & pattern reports" },
  { label: "Moodboards from your library" },
  { label: "Reference library" },
  { label: "Chat with your archive" },
];

const config = useRuntimeConfig();

// The app's demo account (one only: Pictoreka has no commercial demo).
const goToDemo = () => {
  trackUserAction("navigate_to_demo", "landing_page_premium");
  window.open(`${config.public.appUrl}/demo`, "_blank");
};
</script>
