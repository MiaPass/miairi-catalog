# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas que quieren perfumar o decorar su casa, y gente que busca un regalo. Entran casi siempre desde el celular; muchas llegan desde Instagram o WhatsApp. Por ahora no hay foco en mayoristas ni locales.

## Product Purpose

MiAiri es el catálogo público de un emprendimiento familiar de aromas y deco (sahumerios, difusores y deco). El sitio permite mirar productos y consultar por WhatsApp; no vende ni cobra online. El éxito es que la visitante encuentre algo que le interese y escriba por WhatsApp con claridad sobre qué consulta.

## Positioning

Emprendimiento familiar donde casi todo se arma a mano: se compran insumos (frascos, líquidos y repuestos, sahumerios, etiquetas) y en casa se llenan los difusores, se arman paquetes más chicos de sahumerios comprados por mayor y se les pone la propia etiqueta. Algunos sahumerios vienen en caja armada y se revenden así. La atención es personal y directa por WhatsApp con la dueña.

Se puede decir “armado y etiquetado a mano” o “fraccionado y presentado por nosotras”. No se puede decir “fabricado” ni “aromas propios”: las fragancias y los sahumerios son de proveedores.

## Operating Context

- Consulta y venta por WhatsApp (fuera del sitio).
- Tráfico típico mobile, con llegada frecuente desde Instagram o WhatsApp.
- Publicación de productos desde la app de escritorio Mis Costos, que hace commits a este repo.

## Capabilities and Constraints

- Solo catálogo y consulta por WhatsApp: sin carrito, sin pagos, sin login, sin backend de e-commerce.
- Stack existente: Nuxt 3 (Vue 3, TypeScript, Tailwind), generación estática (`pnpm generate`), deploy en Vercel (salida `.output/public`).
- Contrato fijo (no modificar sin avisar): `src/data/catalog.json` y fotos en `public/catalog/`.
- Precio `null` → “Consultar precio”; `available: false` → “Sin stock por ahora”, pero se puede consultar igual.
- Los productos y precios actuales del JSON son de ejemplo; no tratarlos como reales.
- Instagram oficial: aún no definido (campo opcional en config).
- Número de WhatsApp y textos del sitio en `config/site.ts`.

## Brand Commitments

- Nombre: MiAiri – Aromas y Deco.
- Logo: `public/logo.png`.
- Voz: español rioplatense, cálido y simple, sin frases de marketing exageradas.
- Claims permitidos: armado/etiquetado a mano o fraccionado y presentado por nosotras.
- Claims prohibidos: “fabricado”, “aromas propios”.

## Evidence on Hand

- Logo real: `public/logo.png`.
- Copy “Sobre nosotros” y config del sitio: `config/site.ts`.
- Catálogo seed de ejemplo en `src/data/catalog.json` (no es inventario real).
- No hay testimonios, casos de prensa ni Instagram oficial confirmados; no inventarlos.

## Product Principles

1. Consultar es el acto principal: el sitio presenta y WhatsApp cierra.
2. Honestidad de origen: presentar el trabajo manual sin atribuirse fabricación ni fragancias propias.
3. Mobile primero: lectura y acción cómodas en celular.
4. Calidez sin exageración: tono cercano, concreto y rioplatense.
5. El contrato de datos de Mis Costos manda sobre cualquier mejora del sitio.

## Accessibility & Inclusion

Objetivo WCAG AA: contraste suficiente, foco visible, `alt` en imágenes y botones grandes en mobile.
