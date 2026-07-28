'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Product, ProductCategory } from '@/types/product'
import { api, type ApiProduct } from '@/lib/api'

/** Map ApiProduct (snake_case backend DTO) → frontend Product type */
function mapApiProduct(p: ApiProduct): Product {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    description: p.description,
    category: p.category as ProductCategory,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    currency: p.currency,
    sizes: p.sizes as Product['sizes'],
    colors: p.colors.map((c) => ({ name: c.name, hex: c.hex, stock: c.stock })),
    images: p.images ?? [],
    designAreas: (p.designAreas ?? []).map((da) => ({
      id: da.id,
      label: da.label,
      width: da.width,
      height: da.height,
      position: { x: da.posX, y: da.posY },
    })),
    rating: p.rating,
    reviewCount: p.reviewCount,
    stock: p.stock,
    tags: p.tags ?? [],
    isFeatured: p.isFeatured,
    isNew: p.isNew,
    isBestseller: p.isBestseller,
    createdAt: p.createdAt,
  }
}

interface ProductState {
  products: Product[]
  isLoading: boolean
  error: string | null
  /** Fetch products from backend (with optional filters) */
  fetchProducts: (params?: { category?: string; search?: string; sort?: string }) => Promise<void>
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Product
  updateProduct: (id: string, updates: Partial<Product>) => void
  deleteProduct: (id: string) => void
  getProductBySlug: (slug: string) => Product | undefined
  getProductsByCategory: (category: string) => Product[]
  clearProducts: () => void
}

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: [],
      isLoading: false,
      error: null,

      fetchProducts: async (params) => {
        set({ isLoading: true, error: null })
        try {
          const apiProducts = await api.products.list(params)
          const products = apiProducts.map(mapApiProduct)
          set({ products, isLoading: false })
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Failed to load products'
          set({ error: message, isLoading: false })
          console.error('[ProductStore] fetchProducts error:', message)
        }
      },

      addProduct: (productData) => {
        const id = `prod-${Date.now()}`
        const newProduct: Product = { ...productData, id, createdAt: new Date().toISOString() }
        set((state) => ({ products: [newProduct, ...state.products] }))
        return newProduct
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        }))
      },

      deleteProduct: (id) => {
        set((state) => ({ products: state.products.filter((p) => p.id !== id) }))
      },

      getProductBySlug: (slug) => get().products.find((p) => p.slug === slug),

      getProductsByCategory: (category) => {
        const { products } = get()
        if (category === 'all') return products
        return products.filter((p) => p.category === (category as ProductCategory))
      },

      clearProducts: () => set({ products: [] }),
    }),
    {
      name: 'stitchify-products-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
