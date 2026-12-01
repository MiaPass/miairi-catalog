<script setup lang="ts">
import { site } from "../../config/site";

const route = useRoute();
const { getBySlug, formatPrice } = useCatalog();

const slug = String(route.params.slug || "");
const product = getBySlug(slug);

if (!product) {
  throw createError({
    statusCode: 404,
    statusMessage: "Producto no encontrado",
  });
}

useSeoMeta({
  title: `${product.name} | ${site.name}`,
  description:
    product.description ||
    `${product.name} – ${product.category}. Consultá por WhatsApp.`,
  ogTitle: `${product.name} | ${site.name}`,
  ogDescription: product.description || `${product.name} – ${product.category}`,
  ogImage: product.image || "/logo.png",
  ogType: "website",
  twitterCard: "summary",
});

useHead({
  link: [{ rel: "canonical", href: `/producto/${product.slug}` }],
});
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
    <NuxtLink
      to="/#catalogo"
      class="mb-8 inline-flex min-h-11 w-fit items-center text-sm text-ink-muted underline-offset-4 hover:underline hover:decoration-gold"
    >
      ← Volver al catálogo
    </NuxtLink>

    <MotionReveal class="grid gap-10 md:grid-cols-2 md:gap-14">
      <ProductImage :name="product.name" :image="product.image" priority />

      <div class="flex flex-col">
        <p class="text-xs uppercase tracking-[0.18em] text-ink-muted">
          {{ product.category }}
        </p>
        <h1
          class="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl"
        >
          {{ product.name }}
        </h1>
        <SectionDivider class="my-6" />

        <p class="text-xl text-ink">
          {{ formatPrice(product.price) }}
        </p>
        <p v-if="!product.available" class="mt-2 text-sm text-lavender-deep">
          Sin stock por ahora · Consultanos igual
        </p>

        <p class="mt-6 text-pretty text-base leading-relaxed text-ink/80">
          {{ product.description }}
        </p>

        <div class="mt-10">
          <WhatsappButton :product="product" />
        </div>
      </div>
    </MotionReveal>
  </div>
</template>
