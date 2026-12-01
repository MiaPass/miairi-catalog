<script setup lang="ts">
import { site, formatLegalUpdatedAt } from "../config/site";

const { getWhatsappLink } = useWhatsappLink();
const whatsappHref = getWhatsappLink();
const updatedLabel = formatLegalUpdatedAt();

useSeoMeta({
  title: `Política de privacidad | ${site.name}`,
  description:
    "Cómo tratamos la información en el catálogo de MiAiri. Sin registro ni cookies de seguimiento.",
  ogTitle: `Política de privacidad | ${site.name}`,
  ogDescription:
    "Cómo tratamos la información en el catálogo de MiAiri. Sin registro ni cookies de seguimiento.",
  ogImage: "/logo.png",
  ogType: "website",
});

useHead({
  link: [{ rel: "canonical", href: "/privacidad" }],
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
      Política de privacidad
    </h1>
    <SectionDivider class="my-6" />
    <p class="mb-12 text-sm text-ink-muted">
      Última actualización: {{ updatedLabel }}
    </p>

    <div class="space-y-10 text-pretty text-base leading-relaxed text-ink/80">
      <section aria-labelledby="privacidad-sitio">
        <h2
          id="privacidad-sitio"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Qué datos pide este sitio
        </h2>
        <p class="mt-4">
          El catálogo de
          <strong class="font-medium text-ink">{{ site.businessName }}</strong>
          no tiene registro ni login, no pide datos personales en formularios y
          no usa cookies de seguimiento ni herramientas de analytics.
        </p>
      </section>

      <section aria-labelledby="privacidad-whatsapp">
        <h2
          id="privacidad-whatsapp"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          WhatsApp
        </h2>
        <p class="mt-4">
          Cuando tocás “Consultar por WhatsApp”, la conversación ocurre en
          WhatsApp (Meta), bajo las políticas de ese servicio. Lo que nos
          escribas por ahí lo usamos solo para responder tu consulta: no lo
          vendemos ni lo cedemos a terceros con fines comerciales.
        </p>
      </section>

      <section aria-labelledby="privacidad-derechos">
        <h2
          id="privacidad-derechos"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Tus derechos
        </h2>
        <p class="mt-4">
          Según la Ley 25.326 de Protección de Datos Personales, podés pedir
          acceso, rectificación o supresión de tus datos. Para ejercer esos
          derechos,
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

      <section aria-labelledby="privacidad-hosting">
        <h2
          id="privacidad-hosting"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Hosting
        </h2>
        <p class="mt-4">
          El sitio se publica en Vercel. Ese servicio puede registrar datos
          técnicos básicos (por ejemplo, la dirección IP) por motivos de
          seguridad y funcionamiento de la red, según sus propias políticas.
        </p>
      </section>

      <section aria-labelledby="privacidad-cambios">
        <h2
          id="privacidad-cambios"
          class="font-display text-2xl text-ink md:text-3xl"
        >
          Cambios
        </h2>
        <p class="mt-4">
          Si actualizamos esta política, lo reflejamos en la fecha de “Última
          actualización” de esta página.
        </p>
      </section>
    </div>
  </article>
</template>
