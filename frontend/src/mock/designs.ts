import type { Design, DesignCategory } from '@/types/design'

export const mockDesigns: Design[] = []

export const getDesignsByCategory = (category: string) =>
  mockDesigns.filter((d) => d.category === (category as DesignCategory))

export const getDesignById = (id: string) =>
  mockDesigns.find((d) => d.id === id)

export const DESIGN_CATEGORIES = [
  { id: 'anime', label: 'Anime', emoji: '⛩️' },
  { id: 'gaming', label: 'Gaming', emoji: '🎮' },
  { id: 'cars', label: 'Cars', emoji: '🚗' },
  { id: 'sports', label: 'Sports', emoji: '⚡' },
  { id: 'minimal', label: 'Minimal', emoji: '◻️' },
  { id: 'streetwear', label: 'Streetwear', emoji: '🔥' },
  { id: 'cyberpunk', label: 'Cyberpunk', emoji: '💾' },
  { id: 'luxury', label: 'Luxury', emoji: '👑' },
  { id: 'abstract', label: 'Abstract', emoji: '🎨' },
  { id: 'vintage', label: 'Vintage', emoji: '📻' },
] as const
