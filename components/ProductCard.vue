<script setup lang="ts">
import type { CatalogProduct } from '../types/catalog'

const props = defineProps<{
  product: CatalogProduct
}>()

const { formatPrice } = useCatalog()
const { getWhatsappLink } = useWhatsappLink()
const whatsappHref = computed(() => getWhatsappLink(props.product))
</script>

<template>
  <article class="group/product flex flex-col gap-4">
    <NuxtLink
      :to="`/producto/${product.slug}`"
      class="flex flex-col gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <ProductImage :name="product.name" :image="product.image" />

      <div class="flex flex-col gap-2">
        <p class="text-xs uppercase tracking-[0.18em] text-ink-muted">
          {{ product.category }}
        </p>
        <h3 class="mia-product-name font-display text-2xl leading-tight text-ink">
          {{ product.name }}
        </h3>
        <p class="text-sm text-ink">
          {{ formatPrice(product.price) }}
        </p>
        <p
          v-if="!product.available"
          class="text-sm text-lavender-deep"
        >
          Sin stock por ahora · Consultanos igual
        </p>
      </div>
    </NuxtLink>

    <a
      :href="whatsappHref"
      target="_blank"
      rel="noopener"
      class="w-fit text-base text-ink underline decoration-gold decoration-1 underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      @click.stop
    >
      Consultar por WhatsApp
    </a>
  </article>
</template>
