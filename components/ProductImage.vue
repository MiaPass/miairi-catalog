<script setup lang="ts">
defineProps<{
  name: string
  image: string | null
  priority?: boolean
}>()
</script>

<template>
  <div class="aspect-product relative w-full overflow-hidden bg-surface">
    <img
      v-if="image"
      :src="image"
      :alt="name"
      width="800"
      height="1000"
      :loading="priority ? 'eager' : 'lazy'"
      class="mia-product-media h-full w-full object-cover"
    >
    <div
      v-else
      class="mia-product-media flex h-full w-full flex-col items-center justify-center gap-4 border border-gold/30 bg-cream px-6 text-center"
      role="img"
      :aria-label="name"
    >
      <div class="h-px w-12 bg-gold" aria-hidden="true" />
      <p class="font-display text-xl leading-snug text-ink md:text-2xl">
        {{ name }}
      </p>
      <div class="h-px w-12 bg-gold" aria-hidden="true" />
    </div>
  </div>
</template>
