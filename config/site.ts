export const site = {
  name: "MiAiri",
  tagline: "Aromas y Deco",
  businessName: "MiAiri – Aromas y Deco",
  whatsappNumber: "5491168690534",
  instagramUrl: undefined as string | undefined,
  defaultWhatsappMessage: "Hola! Quiero consultar por los productos de MiAiri.",
  about:
    "MiAiri es un emprendimiento familiar. En casa llenamos los difusores, armamos paquetes más chicos de sahumerios y los etiquetamos a mano. Algunos sahumerios llegan en caja armada y los presentamos así. Las fragancias son de proveedores: lo nuestro es el armado, el etiquetado y la atención personal por WhatsApp.",
  /** ISO date (YYYY-MM-DD) shown on legal pages */
  legalUpdatedAt: "2026-03-30",
} as const;

export type SiteConfig = typeof site;

export function formatLegalUpdatedAt(
  isoDate: string = site.legalUpdatedAt,
): string {
  const date = new Date(`${isoDate}T12:00:00`);
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
