import AutoImport from "unplugin-auto-import/vite";
import { NaiveUiResolver } from "unplugin-vue-components/resolvers";
import Components from "unplugin-vue-components/vite";
import { UI_ZOOM_SCRIPT, uiZoomUnits } from "./ui-zoom/vite-plugin";
const mainApiBaseUrl =
  import.meta.env.VITE_MAIN_API_BASE_URL || "http://localhost:3334";

// Feature pages and blog posts; the blog posts are added from app/config/blog.ts
// by the crawler (prerender.crawlLinks) through the /blog index.
const PAGES = [
  "/",
  "/terms",
  "/privacy",
  "/blog",
  "/illustration-organizer",
  "/reference-library",
  "/illustration-search",
  "/illustration-scoring",
  "/illustration-chat",
  "/illustration-moodboard",
  "/illustration-portfolio-builder",
  "/interactive-illustration-gallery",
  "/characters-and-texts",
  // Pages by field (app/config/trades.ts)
  "/for/picture-book-illustrators",
  "/for/editorial-illustrators",
  "/for/cover-illustrators",
  "/for/comic-artists",
  "/for/concept-artists",
  "/for/ai-creators",
];

const SITE_URL = import.meta.env.VITE_SITE_URL || "https://www.pictoreka.com";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  modules: ["nuxtjs-naive-ui", "@nuxtjs/color-mode"],
  css: ["~/assets/global.scss", "~/assets/landing-system.scss"],

  // SSR needed at build time for proper static prerendering; no server runs at deploy time
  ssr: true,

  runtimeConfig: {
    public: {
      mainApiBaseUrl,
      gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || "GTM-52K9N9H5",
      appUrl: import.meta.env.VITE_APP_URL || "https://app.pictoreka.com",
      siteUrl: import.meta.env.VITE_SITE_URL || "https://www.pictoreka.com",
      // 'open' | 'waiting_list'. Anything but 'open' (unset included) is
      // pre-launch: sign-up buttons open the waitlist (useRegistrationMode).
      registrationMode: (process.env.NUXT_PUBLIC_REGISTRATION_MODE === "open"
        ? "open"
        : "waiting_list") as "open" | "waiting_list",
    },
  },

  colorMode: {
    preference: "light",
    fallback: "light",
    dataValue: "theme",
    storageKey: "pictoreka-theme-mode",
    classSuffix: "",
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "en",
        prefix: "og: https://ogp.me/ns#",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "color-scheme", content: "light dark" },
        {
          name: "format-detection",
          content: "telephone=no, date=no, email=no, address=no",
        },
        // Meta tags base - se sobrescriben por página
        {
          name: "mobile-web-app-capable",
          content: "yes",
        },
        {
          name: "apple-mobile-web-app-status-bar-style",
          content: "default",
        },
      ],
      link: [
        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "preload",
          href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Inter:wght@300;400;500;600;700&display=swap",
          as: "style",
        },
        // Favicon
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        // Raster fallbacks: Google Search wants a square icon sized in multiples of 48px.
        { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
        { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192x192.png" },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/apple-touch-icon-180x180.png",
        },
      ],
      script: [
        // Scale the UI the way browser zoom would: up on large screens, to 90% on laptops (see ui-zoom/).
        { innerHTML: UI_ZOOM_SCRIPT, tagPosition: "head", tagPriority: "critical" },
        // Enables the hidden-until-revealed states of the lx landing system
        // before first paint; skipped for reduced motion, and without JS the
        // content simply renders visible.
        {
          innerHTML:
            "(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('lx-motion')}}catch(e){}})();",
          tagPosition: "head",
        },
      ],
    },
  },


  build: {
    transpile: [
      ({ isClient }: { isClient: boolean }) => (isClient ? false : "vueuc"),
      ({ isClient }: { isClient: boolean }) => (isClient ? false : "naive-ui"),
      ({ isClient }: { isClient: boolean }) =>
        isClient ? false : "@css-render/vue3-ssr",
      ({ isClient }: { isClient: boolean }) =>
        isClient ? false : "@juggle/resize-observer",
    ],
  },

  experimental: {
    payloadExtraction: false,
    // The static host 308-redirects /page to /page/; linking straight to the
    // final URL saves crawlers and visitors that hop.
    defaults: {
      nuxtLink: { trailingSlash: "append" },
    },
  },

  routeRules: Object.fromEntries(PAGES.map((route) => [route, { prerender: true }])),

  hooks: {
    // sitemap.xml from every page the prerender produced (feature pages, blog
    // posts found by the crawler), so it never falls behind the site.
    "nitro:init"(nitro) {
      nitro.hooks.hook("prerender:done", async ({ prerenderedRoutes }) => {
        const { writeFile } = await import("node:fs/promises");
        const { join } = await import("node:path");
        const today = new Date().toISOString().slice(0, 10);
        const urls = prerenderedRoutes
          .map((r) => r.route)
          .filter((route) => !/\.[a-z0-9]+$/i.test(route) && !route.startsWith("/_") && !route.startsWith("/api"))
          .map((route) => (route.endsWith("/") ? route : `${route}/`))
          .filter((route, i, all) => all.indexOf(route) === i)
          .sort();
        const entries = urls.map(
          (route) => `  <url><loc>${SITE_URL}${route}</loc><lastmod>${today}</lastmod></url>`,
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...entries,
          `</urlset>`,
          ``,
        ].join("\n");
        await writeFile(join(nitro.options.output.publicDir, "sitemap.xml"), xml);
      });
    },
  },

  nitro: {
    preset: "static",
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: PAGES,
    },
  },

  vite: {
    plugins: [
      ...uiZoomUnits(),
      AutoImport({
        imports: [
          {
            "naive-ui": [
              "useDialog",
              "useMessage",
              "useNotification",
              "useLoadingBar",
            ],
          },
        ],
      }),
      Components({
        resolvers: [NaiveUiResolver()],
      }),
    ],
    optimizeDeps: {
      include: ["vueuc", "naive-ui", "@vicons/ionicons5", "@vicons/fluent/es/Trophy20Regular.js", "lenis"],
    },
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            "naive-ui": ["naive-ui"],
            icons: ["@vicons/ionicons5", "@vicons/carbon", "@vicons/fluent"],
          },
        },
      },
    },
  },
});
