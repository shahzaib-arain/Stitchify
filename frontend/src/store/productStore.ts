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
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<Product>
  updateProduct: (id: string, updates: Partial<Product>) => void
  deleteProduct: (id: string) => Promise<void>
  getProductBySlug: (slug: string) => Product | undefined
  getProductsByCategory: (category: string) => Product[]
  clearProducts: () => Promise<void>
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
          console.warn('[ProductStore] fetchProducts network warning:', message)
        }
      },

      addProduct: async (productData) => {
        try {
          const apiReq = {
            name: productData.name,
            slug: productData.slug,
            tagline: productData.tagline,
            description: productData.description,
            category: productData.category,
            price: productData.price,
            compareAtPrice: productData.compareAtPrice,
            currency: productData.currency,
            images: productData.images,
            colors: productData.colors,
            sizes: productData.sizes,
            designAreas: productData.designAreas?.map((da) => da.id),
            tags: productData.tags,
            stock: productData.stock,
            isFeatured: productData.isFeatured,
            isNew: productData.isNew,
            isBestseller: productData.isBestseller,
          }
          const savedApiProduct = await api.products.create(apiReq)
          const savedProduct = mapApiProduct(savedApiProduct)
          set((state) => ({ products: [savedProduct, ...state.products.filter((p) => p.id !== savedProduct.id)] }))
          return savedProduct
        } catch (err) {
          console.error('[ProductStore] addProduct API error, falling back to local entry:', err)
          const fallbackId = `prod-${Date.now()}`
          const fallbackProduct: Product = { ...productData, id: fallbackId, createdAt: new Date().toISOString() }
          set((state) => ({ products: [fallbackProduct, ...state.products] }))
          return fallbackProduct
        }
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        }))
      },

      deleteProduct: async (id) => {
        set((state) => ({ products: state.products.filter((p) => p.id !== id) }))
        try {
          await api.products.delete(id)
        } catch (err) {
          console.error('[ProductStore] deleteProduct API error:', err)
        }
      },

      getProductBySlug: (slug) => get().products.find((p) => p.slug === slug),

      getProductsByCategory: (category) => {
        const { products } = get()
        if (category === 'all') return products
        return products.filter((p) => p.category === (category as ProductCategory))
      },

      clearProducts: async () => {
        set({ products: [] })
        try {
          await api.products.clearAll()
        } catch (err) {
          console.error('[ProductStore] clearProducts API error:', err)
        }
      },
    }),
    {
      name: 'stitchify-products-storage-v3',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
