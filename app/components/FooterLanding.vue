<template>
  <footer class="premium-footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-column">
          <AppLogo layout="horizontal" :with-claim="true" size="small" />
          <p class="footer-description">
            AI organization and curation for illustrators, comic artists and
            concept artists. Your work and your references in one place—searched,
            ranked, mapped and turned into portfolios. No generated images.
          </p>
        </div>

        <div class="footer-column">
          <h4 class="footer-title">FIND &amp; ORGANIZE</h4>
          <NuxtLink to="/illustration-search/" class="footer-link"
            >AI Illustration Search</NuxtLink
          >
          <NuxtLink to="/reference-library/" class="footer-link"
            >Reference Library</NuxtLink
          >
          <NuxtLink to="/characters-and-texts/" class="footer-link"
            >Characters &amp; Texts</NuxtLink
          >
          <NuxtLink to="/illustration-organizer/" class="footer-link"
            >AI Illustration Organizer</NuxtLink
          >
          <NuxtLink to="/illustration-chat/" class="footer-link"
            >Chat with Your Library</NuxtLink
          >
          <NuxtLink to="/illustration-organizer/#atlas" class="footer-link"
            >Map of Your Archive</NuxtLink
          >
        </div>

        <div class="footer-column">
          <h4 class="footer-title">RANK &amp; UNDERSTAND</h4>
          <NuxtLink to="/illustration-scoring/" class="footer-link"
            >Illustration Scoring</NuxtLink
          >
          <NuxtLink to="/illustration-organizer/#reports" class="footer-link"
            >Style &amp; Pattern Reports</NuxtLink
          >
        </div>

        <div class="footer-column">
          <h4 class="footer-title">CREATE &amp; SHOW</h4>
          <NuxtLink to="/illustration-moodboard/" class="footer-link"
            >AI Moodboard</NuxtLink
          >
          <NuxtLink to="/illustration-portfolio-builder/" class="footer-link"
            >Portfolio Builder</NuxtLink
          >
          <NuxtLink to="/interactive-illustration-gallery/" class="footer-link"
            >Interactive Gallery</NuxtLink
          >
        </div>

        <div class="footer-column">
          <h4 class="footer-title">BY FIELD</h4>
          <NuxtLink
            v-for="trade in TRADES"
            :key="trade.slug"
            :to="`/for/${trade.slug}/`"
            class="footer-link"
            >{{ trade.name }}</NuxtLink
          >
        </div>

        <div class="footer-column">
          <h4 class="footer-title">COMPANY</h4>
          <NuxtLink to="/blog/" class="footer-link">Blog</NuxtLink>
          <a
            href="mailto:hello@pictoreka.com"
            class="footer-link footer-social"
          >
            <n-icon size="18"><MailOutline /></n-icon>
            <span>hello@pictoreka.com</span>
          </a>
          <NuxtLink to="/terms/" class="footer-link">Terms of Service</NuxtLink>
          <NuxtLink to="/privacy/" class="footer-link"
            >Privacy &amp; Image Policy</NuxtLink
          >
          <button
            type="button"
            class="footer-link footer-link--button"
            @click="openSettings"
          >
            Cookie settings
          </button>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copyright">
          © {{ new Date().getFullYear() }} Pictoreka. All rights reserved.
        </p>
      </div>
    </div>
    <!-- <div class="footer-wordmark" aria-hidden="true">
      <AppLogo layout="horizontal" :with-claim="false" />
    </div> -->
  </footer>
</template>

<script setup>
import { MailOutline } from "@vicons/ionicons5";
import { TRADES } from "~/config/trades";
import AppLogo from "~/components/AppLogo.vue";

const { openSettings } = useCookieConsent();
</script>

<style scoped>
/* Styled with the lx landing tokens (assets/landing-system.scss). */
.premium-footer {
  position: relative;
  overflow: hidden;
  background: var(--lx-bg);
  padding: clamp(64px, 8vw, 104px) 0 clamp(32px, 4vw, 48px);
  margin-top: auto;
  border-top: 1px solid var(--lx-line);
  font-family: var(--lx-font-sans);
}

.footer-container {
  max-width: calc(var(--lx-container) + 2 * var(--lx-gutter));
  margin: 0 auto;
  padding: 0 var(--lx-gutter);
}

.footer-content {
  display: grid;
  grid-template-columns: 1.4fr repeat(5, 1fr);
  gap: 40px;
  margin-bottom: 56px;
}

.footer-column {
  display: flex;
  flex-direction: column;
}

.footer-column:first-child {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}

.footer-column h4 {
  margin: 0 0 18px 0;
}

.footer-description {
  max-width: 30em;
  margin: 0;
  color: var(--lx-text-2);
  line-height: 1.75;
  font-size: var(--lx-fs-sm);
}

.footer-title {
  font-family: var(--lx-font-sans);
  font-size: var(--lx-fs-eyebrow);
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--lx-text-3);
  margin: 0;
}

.footer-link {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  color: var(--lx-text-2);
  text-decoration: none;
  margin-bottom: 10px;
  transition:
    color 0.3s ease,
    transform 0.5s var(--lx-ease);
  cursor: pointer;
  font-size: var(--lx-fs-sm);
}

.footer-link:hover {
  color: var(--lx-text);
  transform: translateX(3px);
}

.footer-link--button {
  padding: 0;
  border: 0;
  background: none;
  font-family: inherit;
  text-align: left;
}

.footer-social {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid var(--lx-line);
  text-align: left;
}

.footer-copyright {
  color: var(--lx-text-3);
  font-size: var(--lx-fs-xs);
  margin: 0;
}

.footer-wordmark {
  margin-top: clamp(16px, 3vw, 40px);
  padding: 0 16px clamp(24px, 4vw, 56px);
  display: flex;
  justify-content: center;
  opacity: 0.09;
  -webkit-mask-image: linear-gradient(180deg, #000 30%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 30%, transparent 100%);
  user-select: none;
  pointer-events: none;
}

.footer-wordmark :deep(.pictoreka-logo) {
  width: 100%;
}

/* AppLogo caps its height at 35px on mobile with !important. */
.footer-wordmark :deep(.logo-image) {
  width: min(1100px, 100%);
  height: auto !important;
}

/* Mobile Responsive */
@media (max-width: 968px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }

  .footer-column:first-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .footer-container {
    padding: 0 16px;
  }
}

@media (max-width: 480px) {
  .premium-footer {
    padding: 32px 0 16px;
  }

  .footer-container {
    padding: 0 12px;
  }

  .footer-content {
    gap: 24px;
  }
}
</style>
