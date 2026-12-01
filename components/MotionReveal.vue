<script setup lang="ts">
withDefaults(defineProps<{
  as?: string
  stagger?: number
}>(), {
  as: 'div',
  stagger: 0,
})

const { el, isIn } = useReveal()
</script>

<template>
  <component
    :is="as"
    ref="el"
    class="mia-reveal"
    :class="{ 'is-in': isIn }"
    :style="{ '--mia-stagger': String(stagger) }"
  >
    <slot />
  </component>
</template>
