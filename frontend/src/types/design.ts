// ============================================================
// Design / Sticker Types
// ============================================================

export type DesignCategory =
  | 'anime'
  | 'gaming'
  | 'cars'
  | 'sports'
  | 'minimal'
  | 'streetwear'
  | 'cyberpunk'
  | 'luxury'
  | 'abstract'
  | 'vintage'
  | 'ai-generated'

export interface Design {
  id: string
  name: string
  category: DesignCategory
  imageUrl: string        // PNG with transparent background
  previewUrl: string
  tags: string[]
  isPremium: boolean
  usageCount: number
  createdAt: string
}

// ============================================================
// Customizer Layer Types
// ============================================================

export type LayerType = 'design' | 'text' | 'ai-design' | 'upload'

export interface DesignTransform {
  x: number         // percentage of canvas width
  y: number         // percentage of canvas height
  width: number     // percentage of canvas width
  height: number    // percentage of canvas height
  rotation: number  // degrees
  opacity: number   // 0-1
  scaleX: number    // 1 = normal, -1 = flipped
  scaleY: number    // 1 = normal, -1 = flipped
}

export interface DesignLayer {
  id: string
  type: LayerType
  name: string
  imageUrl: string
  transform: DesignTransform
  locked: boolean
  visible: boolean
  zIndex: number
  designAreaId: string  // which product part this is on
}

export interface TextLayer extends DesignLayer {
  type: 'text'
  text: string
  fontFamily: string
  fontSize: number
  color: string
  bold: boolean
  italic: boolean
}

export type AnyLayer = DesignLayer | TextLayer

export interface HistorySnapshot {
  layers: AnyLayer[]
  selectedColor: string
  timestamp: number
}
