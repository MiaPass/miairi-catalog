<script setup lang="ts">
const { el, isIn } = useReveal({ threshold: 0.4 })
</script>

<template>
  <div
    ref="el"
    class="mia-divider h-px w-16 bg-gold/70"
    :class="{ 'is-in': isIn }"
    role="presentation"
    aria-hidden="true"
  />
</template>
