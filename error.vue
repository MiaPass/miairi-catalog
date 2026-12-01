<script setup lang="ts">
import type { NuxtError } from "#app";
import { site } from "./config/site";

defineProps<{
  error: NuxtError;
}>();

useSeoMeta({
  title: `Página no encontrada | ${site.name}`,
  description: "No encontramos esa página.",
  ogTitle: `Página no encontrada | ${site.name}`,
  ogImage: "/logo.png",
});

function goHome() {
  clearError({ redirect: "/" });
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-cream text-ink">
    <header class="border-b border-gold/25 bg-cream">
      <div class="mx-auto flex max-w-6xl items-center gap-3 px-5 py-4 md:px-8">
        <img
          src="/logo.png"
          :alt="site.name"
          width="48"
          height="48"
          class="h-12 w-12 object-contain"
        />
        <span class="font-display text-2xl">{{ site.name }}</span>
      </div>
    </header>

    <main
      class="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-5 py-20 text-center"
    >
      <p class="text-sm text-ink-muted">
        {{ error.statusCode || 404 }}
      </p>
      <h1 class="mt-4 font-display text-4xl md:text-5xl">
        No encontramos esa página
      </h1>
      <SectionDivider class="mx-auto my-8" />
      <p class="mb-10 text-pretty text-base text-ink-muted">
        Puede que el producto ya no esté o que el enlace esté mal. Volvé al
        catálogo y seguí explorando.
      </p>
      <button
        type="button"
        class="inline-flex min-h-12 items-center justify-center bg-ink px-8 text-base font-medium text-cream transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        @click="goHome"
      >
        Ir al inicio
      </button>
    </main>
  </div>
</template>
