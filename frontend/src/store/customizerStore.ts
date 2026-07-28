'use client'

import { create } from 'zustand'
import { temporal } from 'zundo'
import type { AnyLayer, HistorySnapshot } from '@/types/design'
import type { Product, ProductDesignArea } from '@/types/product'
import { generateId } from '@/lib/utils'

interface CustomizerStore {
  // Product State
  product: Product | null
  selectedColor: string
  selectedSize: string | null
  activeDesignArea: ProductDesignArea | null

  // Layer State
  layers: AnyLayer[]
  selectedLayerId: string | null

  // Actions
  setProduct: (product: Product) => void
  setSelectedColor: (color: string) => void
  setSelectedSize: (size: string) => void
  setActiveDesignArea: (area: ProductDesignArea) => void

  addLayer: (layer: Omit<AnyLayer, 'id' | 'zIndex'>) => void
  removeLayer: (id: string) => void
  updateLayer: (id: string, updates: Partial<AnyLayer>) => void
  selectLayer: (id: string | null) => void
  duplicateLayer: (id: string) => void
  reorderLayer: (id: string, direction: 'up' | 'down') => void
  toggleLayerVisibility: (id: string) => void
  toggleLayerLock: (id: string) => void

  // History
  snapshot: () => HistorySnapshot
  restoreSnapshot: (snapshot: HistorySnapshot) => void

  reset: () => void
}

export const useCustomizerStore = create<CustomizerStore>()(
  temporal(
    (set, get) => ({
      product: null,
      selectedColor: '',
      selectedSize: null,
      activeDesignArea: null,
      layers: [],
      selectedLayerId: null,

      setProduct: (product) =>
        set({
          product,
          selectedColor: product.colors[0]?.hex ?? '',
          selectedSize: product.sizes[0] ?? null,
          activeDesignArea: product.designAreas[0] ?? null,
        }),

      setSelectedColor: (color) => set({ selectedColor: color }),
      setSelectedSize: (size) => set({ selectedSize: size }),
      setActiveDesignArea: (area) => set({ activeDesignArea: area }),

      addLayer: (layer) =>
        set((state) => ({
          layers: [
            ...state.layers,
            {
              ...layer,
              id: generateId(),
              zIndex: state.layers.length,
            },
          ],
        })),

      removeLayer: (id) =>
        set((state) => ({
          layers: state.layers.filter((l) => l.id !== id),
          selectedLayerId:
            state.selectedLayerId === id ? null : state.selectedLayerId,
        })),

      updateLayer: (id, updates) =>
        set((state) => ({
          layers: state.layers.map((l) =>
            l.id === id ? { ...l, ...updates } : l
          ),
        })),

      selectLayer: (id) => set({ selectedLayerId: id }),

      duplicateLayer: (id) => {
        const state = get()
        const layer = state.layers.find((l) => l.id === id)
        if (!layer) return
        const newLayer = {
          ...layer,
          id: generateId(),
          name: `${layer.name} (copy)`,
          zIndex: state.layers.length,
          transform: {
            ...layer.transform,
            x: layer.transform.x + 3,
            y: layer.transform.y + 3,
          },
        }
        set((s) => ({ layers: [...s.layers, newLayer] }))
      },

      reorderLayer: (id, direction) =>
        set((state) => {
          const idx = state.layers.findIndex((l) => l.id === id)
          if (idx === -1) return {}
          const newLayers = [...state.layers]
          if (direction === 'up' && idx < newLayers.length - 1) {
            ;[newLayers[idx], newLayers[idx + 1]] = [
              newLayers[idx + 1],
              newLayers[idx],
            ]
          } else if (direction === 'down' && idx > 0) {
            ;[newLayers[idx], newLayers[idx - 1]] = [
              newLayers[idx - 1],
              newLayers[idx],
            ]
          }
          return {
            layers: newLayers.map((l, i) => ({ ...l, zIndex: i })),
          }
        }),

      toggleLayerVisibility: (id) =>
        set((state) => ({
          layers: state.layers.map((l) =>
            l.id === id ? { ...l, visible: !l.visible } : l
          ),
        })),

      toggleLayerLock: (id) =>
        set((state) => ({
          layers: state.layers.map((l) =>
            l.id === id ? { ...l, locked: !l.locked } : l
          ),
        })),

      snapshot: () => ({
        layers: get().layers,
        selectedColor: get().selectedColor,
        timestamp: Date.now(),
      }),

      restoreSnapshot: (snapshot) =>
        set({
          layers: snapshot.layers,
          selectedColor: snapshot.selectedColor,
        }),

      reset: () =>
        set({
          layers: [],
          selectedLayerId: null,
          selectedColor: get().product?.colors[0]?.hex ?? '',
        }),
    }),
    { limit: 50 }
  )
)
