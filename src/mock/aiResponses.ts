import type { AIMessage } from '@/types/ai'

export const PROMPT_LIMIT = 3

export const mockAIResponses: Record<string, { message: string; imageUrl: string }> = {
  default: {
    message: "I've created your design based on your prompt. It's been applied to the front of your garment — you can resize, reposition, and rotate it using the controls on the right. Want me to try a different style?",
    imageUrl: '/designs/ai-generated/default.png',
  },
  dragon: {
    message: "Here's your Japanese tattoo-style dragon! I've used bold black linework with traditional irezumi techniques — coiled body, detailed scales, and a fierce expression. Applied to the front. You can mirror it for the back too!",
    imageUrl: '/designs/ai-generated/dragon.png',
  },
  minimal: {
    message: "Clean and minimal as requested. I've gone with a single-line geometric abstract — perfect for that 'less is more' luxury aesthetic. Applied to the front center.",
    imageUrl: '/designs/ai-generated/minimal.png',
  },
  typography: {
    message: "Your typography design is ready! I've used a bold condensed typeface with a slight vintage distress effect. Works great as a chest or back print.",
    imageUrl: '/designs/ai-generated/typography.png',
  },
}

export const UPGRADE_PROMPTS = [
  "You've used your 3 free AI generations for today.",
  "Upgrade to Premium to unlock unlimited AI designs, priority generation, and exclusive styles.",
]

export const AI_STYLE_SUGGESTIONS = [
  'Japanese Tattoo / Irezumi',
  'Minimalist Line Art',
  'Cyberpunk / Neon',
  'Vintage Distressed',
  'Luxury Monogram',
  'Anime / Manga',
  'Abstract Expressionism',
  'Streetwear Bold',
  'Nature / Botanical',
  'Geometric Sacred',
]

export const AI_EXAMPLE_PROMPTS = [
  'Create a dragon in Japanese tattoo style',
  'Design a minimal geometric mountain landscape',
  'Generate a cyberpunk city skyline at night',
  'Make a vintage rose with thorns',
  'Design a wolf howling at the moon',
  'Create a koi fish in ukiyo-e style',
  'Generate an abstract liquid marble texture',
  'Make a street art graffiti skull',
]

export function getInitialAIMessage(): AIMessage {
  return {
    id: 'msg-welcome',
    role: 'assistant',
    content: "Hey! I'm Stitch AI 🧵 — your personal design assistant. Tell me what design you want, describe your style, and I'll generate it in seconds. You have 3 free generations today.\n\nTry something like:\n\"Create a dragon in Japanese tattoo style\"\n\"Minimal geometric mountain landscape\"\n\"Cyberpunk skull with neon lighting\"",
    createdAt: new Date().toISOString(),
  }
}
