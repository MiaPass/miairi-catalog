<script setup lang="ts">
import { site } from "../config/site";

const { categories, featuredProducts, filterByCategory } = useCatalog();
const route = useRoute();
const router = useRouter();

/** Temporarily hidden; set to true to restore the section and header link. */
const showAboutSection = false;

const selectedCategory = computed(() => {
  const value = route.query.categoria;
  return typeof value === "string" && value.length > 0 ? value : null;
});

const featuredStrip = computed(() => featuredProducts.slice(0, 3));
const featuredIds = computed(
  () => new Set(featuredStrip.value.map((product) => product.id)),
);

const filteredProducts = computed(() => {
  const base = filterByCategory(selectedCategory.value);
  if (featuredStrip.value.length === 0) {
    return base;
  }
  return base.filter((product) => !featuredIds.value.has(product.id));
});

function onCategoryChange(category: string | null) {
  router.replace({
    query: category ? { categoria: category } : {},
    hash: "#catalogo",
  });
}

function clearCategory() {
  onCategoryChange(null);
}

function staggerIndex(index: number) {
  return Math.min(index, 2);
}

useSeoMeta({
  title: `${site.name} – ${site.tagline}`,
  description:
    "Catálogo de sahumerios, difusores y deco armados a mano. Consultá por WhatsApp.",
  ogTitle: `${site.name} – ${site.tagline}`,
  ogDescription:
    "Catálogo de sahumerios, difusores y deco armados a mano. Consultá por WhatsApp.",
  ogImage: "/logo.png",
  ogType: "website",
  twitterCard: "summary",
});

useHead({
  link: [{ rel: "canonical", href: "/" }],
});
</script>

<template>
  <div>
    <section
      class="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20"
    >
      <div class="mx-auto max-w-2xl text-center">
        <h1
          class="font-display text-5xl leading-none tracking-wide text-ink md:text-7xl"
        >
          {{ site.name }}
        </h1>
        <p class="mt-3 font-display text-2xl text-ink-muted md:text-3xl">
          {{ site.tagline }}
        </p>
        <SectionDivider class="mx-auto my-8" />
        <p class="text-pretty text-base leading-relaxed text-ink/80 md:text-lg">
          Sahumerios, difusores y deco armados a mano. Mirá el catálogo y
          escribinos por WhatsApp: te ayudamos a elegir.
        </p>
        <div class="mt-10 flex justify-center">
          <a
            href="#catalogo"
            class="inline-flex min-h-12 items-center justify-center bg-ink px-8 text-base font-medium text-cream transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Ver catálogo
          </a>
        </div>
      </div>
    </section>

    <section
      v-if="featuredStrip.length"
      class="border-y border-gold/20 bg-surface"
      aria-labelledby="destacados-heading"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <MotionReveal class="mb-10 max-w-xl">
          <h2
            id="destacados-heading"
            class="font-display text-4xl text-ink md:text-5xl"
          >
            Destacados
          </h2>
          <SectionDivider class="mt-6" />
        </MotionReveal>
        <div
          class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12"
        >
          <MotionReveal
            v-for="(product, index) in featuredStrip"
            :key="product.id"
            :stagger="staggerIndex(index)"
          >
            <ProductCard :product="product" />
          </MotionReveal>
        </div>
      </div>
    </section>

    <section
      id="catalogo"
      class="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 md:px-8 md:py-20"
      aria-labelledby="catalogo-heading"
    >
      <div
        class="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
      >
        <MotionReveal>
          <h2
            id="catalogo-heading"
            class="font-display text-4xl text-ink md:text-5xl"
          >
            Todos los productos
          </h2>
          <SectionDivider class="mt-6" />
        </MotionReveal>
        <CategoryFilter
          :categories="categories"
          :model-value="selectedCategory"
          @update:model-value="onCategoryChange"
        />
      </div>

      <div
        v-if="filteredProducts.length"
        class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12"
      >
        <MotionReveal
          v-for="(product, index) in filteredProducts"
          :key="product.id"
          :stagger="staggerIndex(index)"
        >
          <ProductCard :product="product" />
        </MotionReveal>
      </div>
      <MotionReveal v-else class="flex max-w-xl flex-col items-start gap-5">
        <p class="text-pretty text-base leading-relaxed text-ink/80">
          En esta categoría no hay nada publicado por ahora. Podés mirar todo el
          catálogo o escribinos y te contamos qué tenemos a mano.
        </p>
        <button
          type="button"
          class="min-h-11 text-base text-ink underline decoration-gold decoration-1 underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          @click="clearCategory"
        >
          Ver todos
        </button>
        <WhatsappButton variant="ghost" />
      </MotionReveal>
    </section>

    <section
      v-if="showAboutSection"
      id="sobre-nosotros"
      class="scroll-mt-24 border-t border-gold/20 bg-surface"
      aria-labelledby="sobre-heading"
    >
      <MotionReveal
        class="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-20"
      >
        <h2
          id="sobre-heading"
          class="font-display text-4xl text-ink md:text-5xl"
        >
          Sobre nosotros
        </h2>
        <SectionDivider class="mx-auto my-8" />
        <p class="text-pretty text-base leading-relaxed text-ink/80 md:text-lg">
          {{ site.about }}
        </p>
      </MotionReveal>
    </section>

    <section
      id="contacto"
      class="scroll-mt-24 border-t border-gold/20"
      aria-labelledby="contacto-heading"
    >
      <MotionReveal
        class="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-20"
      >
        <h2
          id="contacto-heading"
          class="font-display text-4xl text-ink md:text-5xl"
        >
          Contacto
        </h2>
        <SectionDivider class="mx-auto my-8" />
        <p
          class="mb-8 text-pretty text-base leading-relaxed text-ink/80 md:text-lg"
        >
          ¿Te gustó algo o querés una recomendación? Escribinos por WhatsApp y
          te respondemos.
        </p>
        <WhatsappButton />
        <p v-if="site.instagramUrl" class="mt-6">
          <a
            :href="site.instagramUrl"
            target="_blank"
            rel="noopener"
            class="text-ink-muted underline decoration-gold/60 underline-offset-4 hover:text-ink"
          >
            Seguinos en Instagram
          </a>
        </p>
      </MotionReveal>
    </section>
  </div>
</template>
