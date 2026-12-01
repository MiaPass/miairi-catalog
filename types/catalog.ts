export interface CatalogProduct {
  id: string
  slug: string
  name: string
  category: string
  description: string
  price: number | null
  image: string | null
  featured: boolean
  available: boolean
}

export interface Catalog {
  schemaVersion: number
  updatedAt: string
  categories: string[]
  products: CatalogProduct[]
}
