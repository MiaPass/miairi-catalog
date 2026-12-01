import { parseCatalog } from "./utils/catalogSchema";
import catalogJson from "./src/data/catalog.json";

const catalog = parseCatalog(catalogJson);
const productRoutes = catalog.products.map(
  (product) => `/producto/${product.slug}`,
);

export default defineNuxtConfig({
  compatibilityDate: "2025-03-30",
  devtools: { enabled: true },

  modules: ["@nuxtjs/tailwindcss", "@nuxt/eslint"],

  css: [
    "@fontsource/cormorant-garamond/400.css",
    "@fontsource/cormorant-garamond/500.css",
    "@fontsource/cormorant-garamond/600.css",
    "@fontsource/nunito-sans/400.css",
    "@fontsource/nunito-sans/500.css",
    "@fontsource/nunito-sans/600.css",
  ],

  tailwindcss: {
    cssPath: "~/assets/css/main.css",
  },

  app: {
    head: {
      htmlAttrs: { lang: "es-AR" },
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "MiAiri – Aromas y Deco",
      meta: [
        {
          name: "description",
          content:
            "Catálogo de sahumerios, difusores y deco. Consultá por WhatsApp.",
        },
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/logo.png" },
        { rel: "apple-touch-icon", href: "/logo.png" },
      ],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/", "/terminos", "/privacidad", ...productRoutes],
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },
});
