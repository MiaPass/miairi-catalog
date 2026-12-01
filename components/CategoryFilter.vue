<script setup lang="ts">
const props = defineProps<{
  categories: string[];
  modelValue: string | null;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string | null];
}>();

function select(category: string | null) {
  emit("update:modelValue", category);
}

function isActive(category: string | null) {
  return props.modelValue === category;
}
</script>

<template>
  <nav
    aria-label="Filtrar por categoría"
    class="flex flex-wrap gap-x-6 gap-y-3"
  >
    <button
      type="button"
      class="min-h-11 text-left text-base tracking-wide transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      :class="
        isActive(null)
          ? 'text-ink underline decoration-gold decoration-1 underline-offset-8'
          : 'text-ink-muted'
      "
      :aria-pressed="isActive(null)"
      @click="select(null)"
    >
      Todas
    </button>
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      class="min-h-11 text-left text-base tracking-wide transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      :class="
        isActive(category)
          ? 'text-ink underline decoration-gold decoration-1 underline-offset-8'
          : 'text-ink-muted'
      "
      :aria-pressed="isActive(category)"
      @click="select(category)"
    >
      {{ category }}
    </button>
  </nav>
</template>
