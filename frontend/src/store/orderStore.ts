import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Order, OrderStatus } from '@/types/order'

interface OrderState {
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Order
  updateOrderStatus: (id: string, status: OrderStatus) => void
  deleteOrder: (id: string) => void
  getOrderById: (id: string) => Order | undefined
  clearOrders: () => void
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (orderData) => {
        const id = `ord-${Date.now()}`
        const now = new Date().toISOString()
        const newOrder: Order = {
          ...orderData,
          id,
          createdAt: now,
          updatedAt: now,
        }
        set((state) => ({
          orders: [newOrder, ...state.orders],
        }))
        return newOrder
      },

      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o
          ),
        }))
      },

      deleteOrder: (id) => {
        set((state) => ({
          orders: state.orders.filter((o) => o.id !== id),
        }))
      },

      getOrderById: (id) => {
        return get().orders.find((o) => o.id === id)
      },

      clearOrders: () => {
        set({ orders: [] })
      },
    }),
    {
      name: 'stitchify-orders-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
