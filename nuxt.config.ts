// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-04-23',
  ssr: false,
  devServer: {
    port: 3002
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3000/api',
      googleMapsApiKey: process.env.GOOGLE_MAP_API_KEY
    }
  },
  imports: {
    dirs: [
      'composables',
      'composables/**',
    ]
  },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
   app: {
    head: {
      title: 'CF Attendance | Secure Staff Check-in Portal',
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" },
        { name: "description", content: "Secure, geofenced staff attendance portal for Capital Field. High-precision location verification and real-time activity sync." },
        { name: "format-detection", content: "telephone=no" },
        { name: "theme-color", content: "#000000" },

        // Open Graph Meta Tags
        { property: "og:title", content: "CF Attendance - Smart Portal" },
        { property: "og:description", content: "Authorized personnel check-in and check-out system for Capital Field." },
        { property: "og:image", content: "/logo.png" },
        { property: "og:url", content: "http://localhost:3002" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Capital Field Attendance" },

        // Twitter Cards
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: "CF Attendance Portal" },
        { name: "twitter:description", content: "Secure workforce presence management." },
        { name: "twitter:image", content: "/logo.png" },
      ],
      link: [
        { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
        { rel: "apple-touch-icon", href: "/logo.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "anonymous" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Onest:wght@100..900&display=swap" }
      ],
    }
  }
})
