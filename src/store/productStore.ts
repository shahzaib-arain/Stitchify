import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Product, ProductCategory } from '@/types/product'

interface ProductState {
  products: Product[]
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

      addProduct: (productData) => {
        const id = `prod-${Date.now()}`
        const newProduct: Product = {
          ...productData,
          id,
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          products: [newProduct, ...state.products],
        }))
        return newProduct
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        }))
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }))
      },

      getProductBySlug: (slug) => {
        return get().products.find((p) => p.slug === slug)
      },

      getProductsByCategory: (category) => {
        const { products } = get()
        if (category === 'all') return products
        return products.filter((p) => p.category === (category as ProductCategory))
      },

      clearProducts: () => {
        set({ products: [] })
      },
    }),
    {
      name: 'stitchify-products-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
