'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, CartState } from '@/types/cart'
import { generateId } from '@/lib/utils'
import { api } from '@/lib/api'

interface CartStore extends CartState {
  addItem: (item: Omit<CartItem, 'id' | 'addedAt'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  applyCoupon: (code: string) => void
  removeCoupon: () => void
  getTotalItems: () => number
  getSubtotal: () => number
  getTotal: () => number
}

const FREE_SHIPPING_THRESHOLD = 5000
const SHIPPING_COST = 250

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: undefined,
      couponDiscount: undefined,

      addItem: (item) => {
        set((state) => {
          const existing = state.items.find(
            (i) =>
              i.productId === item.productId &&
              i.size === item.size &&
              i.color === item.color &&
              !item.customization?.hasCustomization &&
              !i.customization?.hasCustomization
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === existing.id
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            }
          }
          return {
            items: [
              ...state.items,
              { ...item, id: generateId(), addedAt: new Date().toISOString() },
            ],
          }
        })
      },

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        }))
      },

      clearCart: () => set({ items: [], couponCode: undefined, couponDiscount: undefined }),

      applyCoupon: async (code) => {
        const subtotal = get().items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0)
        try {
          const result = await api.coupons.validate(code, subtotal)
          if (result.valid && result.discountPercentage != null) {
            set({ couponCode: result.code, couponDiscount: result.discountPercentage })
          } else {
            // Return validation message so UI can show it
            throw new Error(result.message ?? 'Invalid coupon')
          }
        } catch (err) {
          throw err
        }
      },

      removeCoupon: () =>
        set({ couponCode: undefined, couponDiscount: undefined }),

      getTotalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0),

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
        const couponDiscount = get().couponDiscount
        const discountAmount = couponDiscount
          ? Math.floor((subtotal * couponDiscount) / 100)
          : 0
        return subtotal + shipping - discountAmount
      },
    }),
    { name: 'stitchify-cart' }
  )
)
