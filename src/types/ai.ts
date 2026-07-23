// ============================================================
// AI Designer Types
// ============================================================

export type AIMessageRole = 'user' | 'assistant' | 'system'

export interface AIMessage {
  id: string
  role: AIMessageRole
  content: string
  imageUrl?: string    // Generated design image URL
  isLoading?: boolean
  createdAt: string
}

export interface AIConversation {
  id: string
  messages: AIMessage[]
  promptsUsed: number
  promptsLimit: number
  createdAt: string
}

export interface AIGenerationRequest {
  prompt: string
  style?: string
  productType?: string
}

export interface AIGenerationResponse {
  imageUrl: string
  prompt: string
  style: string
}
