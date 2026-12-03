<template>
  <FaqSection :faqs="faqs" @toggle="onToggle">
    <template #title>
      Frequently asked questions
      <em class="lx-accent">about Pictoreka</em>
    </template>
    <p>
      Everything you need to know about using AI to organize, search and curate
      your illustration
    </p>
    <template #answer="{ faq }">
      <p v-if="faq.hasHtml" v-html="faq.answer"></p>
      <p v-else-if="!faq.hasLink">{{ faq.answer }}</p>
      <p v-else>
        {{ faq.answer.split("Terms and Image Policy")[0] }}
        <a @click="goToTerms" class="lx-inline-link">Terms and Image Policy</a>
        {{
          faq.answer
            .split("Terms and Image Policy")
            .slice(1)
            .join("Terms and Image Policy")
        }}
      </p>
    </template>
  </FaqSection>
</template>

<script setup>
import { trackEvent, trackUserAction } from "~/utils/analytics";
import { HOME_FAQS } from "~/utils/homeFaqs";

const emit = defineEmits(["signup"]);

// Shared with the FAQPage JSON-LD in config/seo.ts.
const faqs = HOME_FAQS.map((faq) => ({
  question: faq.question,
  answer: faq.html || faq.text,
  hasHtml: Boolean(faq.html),
  hasLink: Boolean(faq.termsLink),
}));

const onToggle = (index, isOpen) => {
  trackEvent("faq_toggle", {
    faq_index: index,
    action: isOpen ? "open" : "close",
    question: faqs[index]?.question?.substring(0, 50) + "..." || `FAQ ${index}`,
  });
};

const goToTerms = () => {
  trackUserAction("navigate_to_terms", "landing_page_premium");
  navigateTo("/terms/");
};

// El enlace "create a free account" vive dentro del HTML de una respuesta (v-html),
// así que solo puede llegar aquí a través de window.
onMounted(() => {
  window.__goToEarlyAccess = () => emit("signup");
});

onBeforeUnmount(() => {
  delete window.__goToEarlyAccess;
});
</script>
