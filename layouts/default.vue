<template>
  <div class="relative flex min-h-screen flex-col">
    <a
      href="#contenido-principal"
      class="sr-only left-4 top-4 z-[60] bg-ink px-4 py-3 text-cream focus:not-sr-only focus:absolute focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-gold"
    >
      Saltar al contenido
    </a>
    <SiteHeader />
    <main id="contenido-principal" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <WhatsappFab />
  </div>
</template>
