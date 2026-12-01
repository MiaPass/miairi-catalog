<script setup lang="ts">
import { site, formatLegalUpdatedAt } from "../config/site";

const { getWhatsappLink } = useWhatsappLink();
const whatsappHref = getWhatsappLink();
const updatedLabel = formatLegalUpdatedAt();

useSeoMeta({
  title: `Términos y condiciones | ${site.name}`,
  description:
    "Condiciones de uso del catálogo de MiAiri. Consultas y ventas por WhatsApp.",
  ogTitle: `Términos y condiciones | ${site.name}`,
  ogDescription:
    "Condiciones de uso del catálogo de MiAiri. Consultas y ventas por WhatsApp.",
  ogImage: "/logo.png",
  ogType: "website",
});

useHead({
  link: [{ rel: "canonical", href: "/terminos" }],
});
</script>

<template>
  <article class="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
    <NuxtLink
      to="/"
      class="mb-10 inline-flex min-h-11 w-fit items-center text-sm text-ink-muted underline-offset-4 hover:underline hover:decoration-gold"
    >
      ← Volver al inicio
    </NuxtLink>

    <h1 class="font-display text-4xl leading-tight text-ink md:text-5xl">
      Términos y condiciones
    </h1>
    <SectionDivider class="my-6" />
    <p class="mb-12 text-sm text-ink-muted">
      Última actualización: {{ updatedLabel }}
    </p>

    <div class="space-y-10 text-pretty text-base leading-relaxed text-ink/80">
      <section aria-labelledby="terminos-sitio">
        <h2
          id="terminos-sitio"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Qué es este sitio
        </h2>
        <p class="mt-4">
          Este sitio es un catálogo informativo de
          <strong class="font-medium text-ink">{{ site.businessName }}</strong
          >. Acá podés mirar sahumerios, difusores y deco. No se venden
          productos online: las consultas, los precios finales, la
          disponibilidad, las formas de pago y la entrega se acuerdan por
          WhatsApp con nosotras.
        </p>
      </section>

      <section aria-labelledby="terminos-precios">
        <h2
          id="terminos-precios"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Precios, stock y fotos
        </h2>
        <p class="mt-4">
          Los precios y el stock que ves son orientativos. Pueden cambiar sin
          aviso previo y se confirman cuando consultás. Las fotos son
          ilustrativas: puede haber diferencias de color, etiqueta o
          presentación, porque los productos se arman y etiquetan a mano.
        </p>
      </section>

      <section aria-labelledby="terminos-ip">
        <h2 id="terminos-ip" class="font-display text-2xl text-ink md:text-3xl">
          Propiedad intelectual
        </h2>
        <p class="mt-4">
          El logo, el nombre {{ site.name }}, las fotos y los textos de este
          sitio pertenecen a {{ site.name }}. No se pueden copiar ni usar sin
          permiso. Las marcas de terceros que puedan aparecer pertenecen a sus
          dueños.
        </p>
      </section>

      <section aria-labelledby="terminos-uso">
        <h2
          id="terminos-uso"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Uso del sitio
        </h2>
        <p class="mt-4">
          Podés usar el sitio de forma personal e informativa. No está permitido
          usarlo para fines ilícitos ni intentar dañarlo, sobrecargarlo o
          acceder a zonas no públicas.
        </p>
      </section>

      <section aria-labelledby="terminos-enlaces">
        <h2
          id="terminos-enlaces"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Enlaces externos
        </h2>
        <p class="mt-4">
          Los botones de WhatsApp
          <template v-if="site.instagramUrl"> e Instagram </template>
          llevan a servicios de terceros, con sus propias políticas. Al usarlos,
          aceptás las condiciones de esos servicios.
        </p>
      </section>

      <section aria-labelledby="terminos-responsabilidad">
        <h2
          id="terminos-responsabilidad"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Responsabilidad
        </h2>
        <p class="mt-4">
          El sitio se ofrece “tal cual”. {{ site.name }} no se responsabiliza
          por interrupciones, caídas o errores técnicos del sitio, ni por daños
          que deriven de su uso o de la imposibilidad de usarlo.
        </p>
      </section>

      <section aria-labelledby="terminos-productos">
        <h2
          id="terminos-productos"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Uso de los productos
        </h2>
        <p class="mt-4">
          Los sahumerios y difusores hay que usarlos con precaución: no los
          dejes encendidos sin supervisión, ventilá el ambiente, mantenelos
          lejos de niños y mascotas, y no los ingerás. Seguí siempre las
          indicaciones de uso que te pasemos al consultar.
        </p>
      </section>

      <section aria-labelledby="terminos-cambios">
        <h2
          id="terminos-cambios"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Cambios en estos términos
        </h2>
        <p class="mt-4">
          Podemos actualizar estos términos cuando haga falta. La fecha de
          “Última actualización” al inicio de esta página indica la versión
          vigente. Si seguís usando el sitio después de un cambio, entendemos
          que aceptás la nueva versión.
        </p>
      </section>

      <section aria-labelledby="terminos-ley">
        <h2
          id="terminos-ley"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Ley aplicable y contacto
        </h2>
        <p class="mt-4">
          Estos términos se rigen por las leyes de la República Argentina. Para
          consultas,
          <a
            :href="whatsappHref"
            target="_blank"
            rel="noopener"
            class="text-ink underline decoration-gold decoration-1 underline-offset-4 hover:opacity-80"
          >
            escribinos por WhatsApp </a
          >.
        </p>
      </section>
    </div>
  </article>
</template>
