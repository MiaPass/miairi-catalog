import { site } from '../config/site'
import type { CatalogProduct } from '../types/catalog'

export function useWhatsappLink() {
  function getWhatsappLink(product?: Pick<CatalogProduct, 'name' | 'category'> | null): string {
    const message = product
      ? `Hola! Quiero consultar por: ${product.name} (${product.category})`
      : site.defaultWhatsappMessage

    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
  }

  return {
    getWhatsappLink,
  }
}
