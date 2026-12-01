# MiAiri – Aromas y Deco

Catálogo estático de sahumerios, difusores y deco. Sin carrito, sin pagos y sin login: cada consulta se hace por WhatsApp.

Stack: **Nuxt 3** + Vue 3 + TypeScript + Tailwind CSS. Se genera 100% estático con `pnpm generate` y se publica en Vercel.

## Desarrollo

```bash
pnpm install
pnpm dev
```

Scripts útiles:

- `pnpm lint` — ESLint (`@nuxt/eslint`)
- `pnpm generate` — build estático (salida en `.output/public`)
- `pnpm preview` — previsualizar el generate

## Contrato de datos (no cambiar sin avisar)

Los productos los publica normalmente la app de escritorio **Mis Costos**, que hace commits a este repo. Las rutas son fijas:

| Ruta | Contenido |
|------|-----------|
| `src/data/catalog.json` | Catálogo completo (JSON) |
| `public/catalog/` | Fotos referenciadas por el JSON |

### Formato de `catalog.json`

```json
{
  "schemaVersion": 1,
  "updatedAt": "2026-03-30T12:00:00.000Z",
  "categories": ["Sahumerios", "Difusores", "Deco"],
  "products": [
    {
      "id": "string",
      "slug": "string",
      "name": "string",
      "category": "string",
      "description": "string",
      "price": 2500,
      "image": "/catalog/difusor-florencia.jpg",
      "featured": true,
      "available": true
    }
  ]
}
```

Notas:

- `price` puede ser `number` o `null` (`null` → “Consultar precio” en el sitio).
- `image` es una ruta absoluta bajo `/catalog/...` o `null` (placeholder en el sitio).
- Las fotos viven en `public/catalog/` (ej. `public/catalog/difusor-florencia.jpg`).
- El JSON se valida con Zod en el build. Si algo es inválido, `pnpm generate` falla indicando producto y campo.

## WhatsApp

El número y los textos del sitio están en [`config/site.ts`](config/site.ts):

```ts
whatsappNumber: '5491100000000', // sin + ni espacios
defaultWhatsappMessage: 'Hola! Quiero consultar por los productos de MiAiri.',
```

Cambiá `whatsappNumber` por el número real (formato internacional, sin `+`).

## Deploy en Vercel

1. Conectá este repositorio a Vercel.
2. Configuración recomendada:
   - **Framework Preset:** Nuxt.js (o Other)
   - **Build Command:** `pnpm generate`
   - **Output Directory:** `.output/public`
   - **Install Command:** `pnpm install`
3. Cada push (incluido el de Mis Costos con productos nuevos) regenera el sitio.

## Estructura

```
config/site.ts          # Nombre, WhatsApp, textos
composables/            # useCatalog, useWhatsappLink
components/             # UI chica (header, cards, WhatsApp…)
pages/                  # index + producto/[slug]
layouts/default.vue
types/catalog.ts
utils/catalogSchema.ts  # Zod
src/data/catalog.json   # Contrato Mis Costos
public/catalog/         # Fotos
public/logo.png
```

## Páginas

- `/` — Hero, destacados, catálogo con filtro `?categoria=`, Sobre nosotros y Contacto
- `/producto/[slug]` — Detalle (prerenderizado en el build)
- Error 404 con la misma estética
