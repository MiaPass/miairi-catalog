<script setup lang="ts">
import { site } from "../config/site";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="mt-auto border-t border-gold/25 bg-surface">
    <div class="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:px-8">
      <div
        class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
      >
        <p class="font-display text-xl text-ink">
          {{ site.name }} – {{ site.tagline }}
        </p>
        <p class="text-sm text-ink-muted">
          © {{ year }} {{ site.name }}. Todos los derechos reservados.
        </p>
      </div>

      <div
        class="flex flex-col gap-3 border-t border-gold/20 pt-6 text-sm text-ink-muted md:flex-row md:items-center md:justify-between"
      >
        <p>
          Al usar este sitio aceptás nuestros
          <NuxtLink
            to="/terminos"
            class="text-ink underline decoration-gold decoration-1 underline-offset-4 hover:opacity-80"
          >
            Términos y condiciones </NuxtLink
          >.
        </p>
        <nav aria-label="Legal" class="flex flex-wrap gap-x-6 gap-y-2">
          <NuxtLink
            to="/terminos"
            class="min-h-11 inline-flex items-center text-ink underline-offset-4 hover:underline hover:decoration-gold"
          >
            Términos y condiciones
          </NuxtLink>
          <NuxtLink
            to="/privacidad"
            class="min-h-11 inline-flex items-center text-ink underline-offset-4 hover:underline hover:decoration-gold"
          >
            Privacidad
          </NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>
