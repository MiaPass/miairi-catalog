<script setup lang="ts">
import { site } from "../config/site";

const route = useRoute();
const menuOpen = ref(false);

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  },
);

const showAboutSection = false;

const links = [
  { href: "/#catalogo", label: "Catálogo" },
  ...(showAboutSection
    ? [{ href: "/#sobre-nosotros", label: "Sobre nosotros" }]
    : []),
  { href: "/#contacto", label: "Contacto" },
];
</script>

<template>
  <header class="relative border-b border-gold/25 bg-cream">
    <div
      class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8"
    >
      <NuxtLink
        to="/"
        class="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <img
          src="/logo.png"
          :alt="`${site.name} – ${site.tagline}`"
          width="56"
          height="56"
          class="h-12 w-12 object-contain md:h-14 md:w-14"
        />
        <span class="font-display text-2xl tracking-wide text-ink md:text-3xl">
          {{ site.name }}
        </span>
      </NuxtLink>

      <button
        type="button"
        class="min-h-11 min-w-11 text-base text-ink md:hidden"
        :aria-expanded="menuOpen"
        aria-controls="site-nav"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? "Cerrar" : "Menú" }}
      </button>

      <nav
        id="site-nav"
        class="absolute left-0 right-0 top-full z-40 border-b border-gold/25 bg-cream px-5 py-4 md:static md:flex md:border-0 md:bg-transparent md:p-0"
        :class="menuOpen ? 'block' : 'hidden md:block'"
        aria-label="Principal"
      >
        <ul class="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              class="block min-h-11 py-2 text-base text-ink-muted underline-offset-8 transition-colors hover:text-ink hover:underline hover:decoration-gold md:py-0"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
