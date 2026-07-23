import type { Product, ProductCategory } from '@/types/product'

export const mockProducts: Product[] = []

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return mockProducts
  return mockProducts.filter((p) => p.category === (category as ProductCategory))
}
