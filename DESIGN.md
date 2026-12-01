---
name: MiAiri
description: Catálogo editorial de aromas y deco — cálido, artesanal y sereno
colors:
  oro-etiqueta: "#C2A061"
  nogal-escrito: "#4A3A33"
  crema-papel: "#FBF5EE"
  porcelana-clara: "#FFFDF9"
  lavanda-sobre: "#9C8BC4"
  salvia-jardin: "#8FA58A"
  rosa-empolvado: "#F3DCD6"
  whatsapp: "#25D366"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.18em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.nogal-escrito}"
    textColor: "{colors.crema-papel}"
    rounded: "{rounded.none}"
    padding: "12px 32px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.nogal-escrito}"
    textColor: "{colors.crema-papel}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.nogal-escrito}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "48px"
  product-card:
    backgroundColor: "transparent"
    textColor: "{colors.nogal-escrito}"
    rounded: "{rounded.none}"
    padding: "0px"
  filter-active:
    backgroundColor: "transparent"
    textColor: "{colors.nogal-escrito}"
    rounded: "{rounded.none}"
  fab-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    size: "56px"
---

# Design System: MiAiri

## Overview

**Creative North Star: "El taller de la mesa de madera"**

MiAiri se siente como un taller familiar sobre una mesa de madera clara: trabajo a mano, calidez hogareña y un orden editorial. Del aire de boutique chica toma el producto en foco y el espacio para mirar sin prisa. El clima es cálido, artesanal, editorial y sereno; cercano, nunca lujoso ni frío.

La densidad es baja: mucho aire, tipografía generosa, separadores dorados finos y una grilla de producto 4:5. Las superficies son planas; la profundidad viene del contraste tonal (crema / porcelana) y de las líneas de oro, no de sombras ni capas flotantes. El logo es imagen real, no tipografía inventada.

**Key Characteristics:**

- Mesa clara, producto al frente, tipografía de revista
- Plano por defecto; oro como trazo, no como relleno dominante
- Mobile primero; CTAs grandes y rectos
- Movimiento sutil (opacity + transform); silencio si `prefers-reduced-motion`
- Honestidad visual: sin lujo falso ni stock genérico

**Vetos explícitos:** dark mode; cards con sombra o redondeadas con zoom en hover; filtros en pills; botones circulares con flecha; gradientes; glassmorphism; emojis como íconos; fotos de stock genéricas; animaciones llamativas; frases de marketing exageradas.

## Colors

Paleta crema y nogal con un solo acento metálico fino; lavanda, salvia y rosa aparecen como matices suaves, no como protagonistas.

### Primary

- **Oro de etiqueta** (#C2A061): líneas divisorias, subrayados activos, anillo de foco y bordes delicados. Es trazo, no bloque de color.

### Secondary

- **Lavanda de sobre** (#9C8BC4): mensajes de estado suaves (p. ej. “Sin stock por ahora”).
- **Salvia de jardín** (#8FA58A): acento vegetal disponible para detalles menores; no compite con el oro.
- **Rosa empolvado** (#F3DCD6): selección de texto y detalles táctiles muy ligeros.

### Neutral

- **Crema de papel** (#FBF5EE): fondo de página y placeholders sin foto.
- **Porcelana clara** (#FFFDF9): bandas de sección / superficies elevadas tonales.
- **Nogal escrito** (#4A3A33): texto y botones primarios; opacidades (55–80%) para jerarquía secundaria.

### Named Rules

**The Gold-as-Line Rule.** El oro aparece como línea o subrayado (1px / decoration), no como fondos grandes ni botones rellenos.

**The Light-World Rule.** El sistema es siempre claro. No hay tema oscuro.

## Typography

**Display Font:** Cormorant Garamond (con Georgia)
**Body Font:** Nunito Sans (con system-ui)

**Character:** Serif editorial para nombre y títulos; sans humana y legible para cuerpo y UI. La marca se siente escrita a mano tipográfica, no corporativa.

### Hierarchy

- **Display** (400, ~3–4.5rem / `text-5xl`→`text-7xl`, line-height 1): nombre de marca en el hero.
- **Headline** (400, ~2.25–3rem / `text-4xl`→`text-5xl`): títulos de sección y detalle de producto.
- **Title** (400, 1.5rem / `text-2xl`): nombres de producto en grilla.
- **Body** (400, 1–1.125rem / `text-base`→`text-lg`, leading-relaxed): párrafos y descripciones; preferir líneas cómodas (~45–70ch en bloques centrados).
- **Label** (400, 0.75rem, letter-spacing ~0.18–0.2em, mayúsculas): categoría de producto y metadatos discretos.

### Named Rules

**The Display-for-Names Rule.** Cormorant se reserva para marca, títulos y nombres de producto. La UI operativa (filtros, botones, nav) usa Nunito Sans.

## Layout

Contenedor centrado `max-width: 72rem` (`max-w-6xl`) con padding horizontal `1.25rem` → `2rem` (`px-5` / `md:px-8`). Secciones con respiración vertical generosa (`py-16` / `md:py-20`). Grilla de productos 1 → 2 → 3 columnas (`gap-10` / `lg:gap-12`). Imágenes de producto en **aspect-ratio 4:5**. Hero y secciones “Sobre / Contacto” se centran; catálogo y destacados alinean a la izquierda. Mobile first: botones `min-height: 48px` (`min-h-12`) y targets táctiles ≥44px.

### Named Rules

**The Breath Rule.** Preferir aire entre bloques antes que contenedores con borde o tarjeta. Si algo parece “caja”, revisar si alcanza con tipografía + línea dorada.

## Elevation & Depth

Sistema **plano por defecto**. La profundidad se logra con bandas tonales (crema ↔ porcelana), bordes `gold/20–30` y tipografía. **La única sombra permitida** es la del FAB de WhatsApp (`shadow-md`), porque es un control flotante de contacto, no una card de producto.

### Shadow Vocabulary

- **FAB contact** (`box-shadow` Tailwind `shadow-md`): solo el botón flotante de WhatsApp.

### Named Rules

**The Flat-By-Default Rule.** Ninguna card, imagen ni sección usa sombra. Si hace falta separar, usá tono o una línea de oro.

## Shapes

Esquinas **rectas** (`border-radius: 0`). Formas: rectángulos tipográficos, imagen 4:5, divisores horizontales de 1px y 64px de ancho (`w-16`). Placeholders sin foto: marco fino `border-gold/30` sobre crema, con el nombre tipográfico entre dos trazos dorados. Sin pills, círculos de UI ni chevrons en botones — con una sola excepción documentada abajo.

### Named Rules

**The Straight-Edge Rule.** Todo control propio de MiAiri es rectangular. **Excepción:** FAB de contacto: circular por reconocimiento de la plataforma (WhatsApp).

## Components

Carácter: **refinados y reservados, con el producto al frente**; tratamiento **recto y tipográfico**.

### Buttons

- **Shape:** rectos (0px radius), altura mínima 48px.
- **Primary:** fondo Nogal escrito, texto Crema de papel; padding ~12×32px. Hover: solo baja de opacidad (~80%). Focus: outline 2px Oro de etiqueta, offset 2px.
- **Ghost:** borde `ink/20`, texto nogal, mismo tamaño táctil. Misma lógica de hover/focus.
- **WhatsApp primary:** igual que primary, con ícono SVG inline (no emoji).

### Filter (category)

- Texto subrayado, no chips. Activo: Nogal + underline Oro (decoration 1px, offset 8px). Inactivo: `ink/55`. Sin fondo ni píldora.

### Cards / Product tile

- **No card chrome:** sin fondo de tarjeta, sin radio, sin sombra, sin scale en hover.
- Imagen 4:5 + categoría (label) + nombre (title display) + precio (body sm).
- **Hover (doctrina de movimiento):** la imagen se aclara o cambia apenas de tono; el nombre recibe un subrayado dorado que crece. Nada de zoom ni de levantar la pieza.
- Sin stock: texto Lavanda de sobre; el CTA WhatsApp sigue disponible.

### Navigation

- Header crema sólido con borde inferior `gold/25`. Logo imagen + nombre en Cormorant. Links con underline dorado al hover. Mobile: menú texto (“Menú” / “Cerrar”), panel full-width bajo el header.

### Signature: Section divider

- Línea 1×64px en Oro de etiqueta (~70% opacity). Al entrar en viewport se dibuja de izquierda a derecha (ver movimiento).

### Signature: WhatsApp FAB

- **FAB de contacto: circular por reconocimiento de la plataforma.** `rounded-full`, mínimo 56×56px, verde oficial `#25D366`, ícono SVG blanco centrado, sombra suave (`shadow-md`). Esquina inferior derecha. Una sola aparición al cargar; sin pulsos ni rebotes. El resto de los botones del sitio siguen rectos.

### Motion (system grammar)

Solo `transform` y `opacity`. Respetar `prefers-reduced-motion: reduce` (sin animaciones).

- **Reveal on scroll (una vez):** fade + translateY 8–16px, 400–600ms, ease-out; stagger leve en grillas.
- **Gold line draw:** scaleX 0→1 desde la izquierda al entrar.
- **Product hover:** tono de imagen + underline dorado que crece (sin scale de card).
- **FAB:** una aparición al load.
- **Page transition:** fade corto entre rutas.
- **Prohibido:** parallax, loops infinitos, carruseles automáticos, animaciones que retrasen leer o tocar.

## Do's and Don'ts

### Do:

- **Do** poner el producto (foto 4:5 o placeholder tipográfico) como ancla visual.
- **Do** usar Oro de etiqueta solo como línea, foco o subrayado.
- **Do** mantener CTAs rectos, grandes y con foco visible oro.
- **Do** animar con opacity/transform, una vez, y callar si hay reduced-motion.
- **Do** escribir en español rioplatense, cálido y concreto.

### Don't:

- **Don't** inventar dark mode, glass, gradientes o sombras en cards.
- **Don't** usar pills, botones circulares con flecha, zoom-on-hover ni emojis como íconos.
- **Don't** decir “fabricado” o “aromas propios” en copy visual/UI.
- **Don't** tratar precios/productos de ejemplo del seed como inventario real.
- **Don't** mover las rutas de contrato `src/data/catalog.json` o `public/catalog/`.
