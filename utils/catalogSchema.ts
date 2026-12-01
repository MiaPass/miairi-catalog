import { z } from 'zod'
import type { Catalog } from '../types/catalog'

const productSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  category: z.string().min(1),
  description: z.string(),
  price: z.number().nullable(),
  image: z
    .string()
    .regex(/^\/catalog\/.+/, 'Image must be an absolute path under /catalog/')
    .nullable(),
  featured: z.boolean(),
  available: z.boolean(),
})

export const catalogSchema = z.object({
  schemaVersion: z.literal(1),
  updatedAt: z.string().refine(
    (value) => !Number.isNaN(Date.parse(value)),
    'Must be a valid ISO date',
  ),
  categories: z.array(z.string().min(1)).min(1),
  products: z.array(productSchema),
})

function formatZodIssues(error: z.ZodError): string {
  return error.issues
    .map((issue) => {
      const path = issue.path.join('.')
      const productMatch = path.match(/^products\.(\d+)(?:\.(.+))?$/)

      if (productMatch) {
        const index = Number(productMatch[1])
        const field = productMatch[2] ?? '(root)'
        return `product index ${index} field "${field}": ${issue.message}`
      }

      return `${path || '(root)'}: ${issue.message}`
    })
    .join('; ')
}

export function parseCatalog(data: unknown): Catalog {
  const result = catalogSchema.safeParse(data)

  if (!result.success) {
    const details = formatZodIssues(result.error)
    const enriched = result.error.issues.map((issue) => {
      const productIndex = issue.path[0] === 'products' ? issue.path[1] : undefined
      if (typeof productIndex === 'number' && data && typeof data === 'object' && 'products' in data) {
        const products = (data as { products?: Array<{ id?: string; name?: string }> }).products
        const product = products?.[productIndex]
        const label = product?.id ?? product?.name ?? `index ${productIndex}`
        const field = issue.path.slice(2).join('.') || '(root)'
        return `product "${label}" field "${field}": ${issue.message}`
      }
      return null
    }).filter(Boolean)

    const message = enriched.length > 0 ? enriched.join('; ') : details
    throw new Error(`Invalid catalog: ${message}`)
  }

  return result.data
}
