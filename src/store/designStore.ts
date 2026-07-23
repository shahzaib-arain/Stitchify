import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Design, DesignCategory } from '@/types/design'

interface DesignState {
  designs: Design[]
  addDesign: (design: Omit<Design, 'id' | 'createdAt' | 'usageCount'>) => Design
  deleteDesign: (id: string) => void
  getDesignsByCategory: (category: string) => Design[]
  getDesignById: (id: string) => Design | undefined
  clearDesigns: () => void
}

export const useDesignStore = create<DesignState>()(
  persist(
    (set, get) => ({
      designs: [],

      addDesign: (designData) => {
        const id = `d-${Date.now()}`
        const newDesign: Design = {
          ...designData,
          id,
          usageCount: 0,
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          designs: [newDesign, ...state.designs],
        }))
        return newDesign
      },

      deleteDesign: (id) => {
        set((state) => ({
          designs: state.designs.filter((d) => d.id !== id),
        }))
      },

      getDesignsByCategory: (category) => {
        const { designs } = get()
        if (category === 'all') return designs
        return designs.filter((d) => d.category === (category as DesignCategory))
      },

      getDesignById: (id) => {
        return get().designs.find((d) => d.id === id)
      },

      clearDesigns: () => {
        set({ designs: [] })
      },
    }),
    {
      name: 'stitchify-designs-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
