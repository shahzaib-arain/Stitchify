'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Design, DesignCategory } from '@/types/design'
import { api, type ApiSticker } from '@/lib/api'

/** Map backend ApiSticker → frontend Design type */
function mapApiSticker(s: ApiSticker): Design {
  return {
    id: s.id,
    name: s.name,
    category: s.category as DesignCategory,
    imageUrl: s.imageUrl,
    previewUrl: s.previewUrl,
    tags: s.tags ?? [],
    isPremium: s.isPremium,
    usageCount: s.usageCount,
    createdAt: s.createdAt,
  }
}

interface DesignState {
  designs: Design[]
  isLoading: boolean
  error: string | null
  /** Fetch sticker library from the real backend */
  fetchDesigns: (params?: { category?: string; search?: string }) => Promise<void>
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
      isLoading: false,
      error: null,

      fetchDesigns: async (params) => {
        set({ isLoading: true, error: null })
        try {
          const apiStickers = await api.stickers.list(params)
          const designs = apiStickers.map(mapApiSticker)
          set({ designs, isLoading: false })
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Failed to load design library'
          set({ error: message, isLoading: false })
          console.error('[DesignStore] fetchDesigns error:', message)
        }
      },

      addDesign: (designData) => {
        const id = `d-${Date.now()}`
        const newDesign: Design = { ...designData, id, usageCount: 0, createdAt: new Date().toISOString() }
        set((state) => ({ designs: [newDesign, ...state.designs] }))
        return newDesign
      },

      deleteDesign: (id) => {
        set((state) => ({ designs: state.designs.filter((d) => d.id !== id) }))
      },

      getDesignsByCategory: (category) => {
        const { designs } = get()
        if (category === 'all') return designs
        return designs.filter((d) => d.category === (category as DesignCategory))
      },

      getDesignById: (id) => get().designs.find((d) => d.id === id),

      clearDesigns: () => set({ designs: [] }),
    }),
    {
      name: 'stitchify-designs-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
