import catalogJson from '../src/data/catalog.json'
import { parseCatalog } from '../utils/catalogSchema'
import type { Catalog, CatalogProduct } from '../types/catalog'

let cachedCatalog: Catalog | null = null

function loadCatalog(): Catalog {
  if (!cachedCatalog) {
    cachedCatalog = parseCatalog(catalogJson)
  }
  return cachedCatalog
}

export function formatPrice(price: number | null): string {
  if (price === null) {
    return 'Consultar precio'
  }

  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}

export function useCatalog() {
  const catalog = loadCatalog()

  const products = catalog.products
  const categories = catalog.categories
  const featuredProducts = products.filter((product) => product.featured)

  function getBySlug(slug: string): CatalogProduct | undefined {
    return products.find((product) => product.slug === slug)
  }

  function filterByCategory(category: string | null | undefined): CatalogProduct[] {
    if (!category) {
      return products
    }
    return products.filter((product) => product.category === category)
  }

  return {
    catalog,
    products,
    categories,
    featuredProducts,
    getBySlug,
    filterByCategory,
    formatPrice,
  }
}

export function getCatalogForBuild(): Catalog {
  return loadCatalog()
}

export function getProductPrerenderRoutes(): string[] {
  return loadCatalog().products.map((product) => `/producto/${product.slug}`)
}
