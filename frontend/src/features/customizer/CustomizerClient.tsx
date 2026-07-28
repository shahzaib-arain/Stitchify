'use client'

import { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Layers, Upload, Sparkles, Undo2, Redo2, RotateCcw, ShoppingCart,
  Eye, EyeOff, Trash2, Copy, Lock, Unlock, AlignCenter, ImageIcon, X, Sliders
} from 'lucide-react'
import { useCustomizerStore } from '@/store/customizerStore'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { useDesignStore } from '@/store/designStore'
import { DESIGN_CATEGORIES } from '@/mock/designs'
import { AI_EXAMPLE_PROMPTS, getInitialAIMessage, PROMPT_LIMIT } from '@/mock/aiResponses'
import { api } from '@/lib/api'
import type { AIMessage } from '@/types/ai'
import { generateId, cn, resolveImageUrl } from '@/lib/utils'
import type { AnyLayer, DesignTransform, Design } from '@/types/design'
import type { ProductSize } from '@/types/product'
import { toast } from 'sonner'
import { ApparelMockup } from '@/components/common/ApparelMockup'
import Apparel3DViewerDynamic from '@/components/3d/Apparel3DViewerDynamic'
import { RotateCw } from 'lucide-react'

type RightTab = 'library' | 'upload' | 'ai' | 'layers'

// ─── Design Library Tab ───────────────────────────────────────────────────────

function DesignLibraryTab() {
  const { designs, fetchDesigns } = useDesignStore()
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [search, setSearch] = useState('')
  const { addLayer, activeDesignArea } = useCustomizerStore()

  // Load sticker library from the real backend
  useEffect(() => {
    fetchDesigns()
  }, [fetchDesigns])

  const filtered = designs.filter((d) => {
    const matchCat = activeCategory === 'all' || d.category === activeCategory
    const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.tags.some((t) => t.includes(search.toLowerCase()))
    return matchCat && matchSearch
  })

  const handleApply = (design: Design) => {
    addLayer({
      type: 'design',
      name: design.name,
      imageUrl: design.imageUrl,
      transform: {
        x: 35, y: 25, width: 30, height: 30,
        rotation: 0, opacity: 1, scaleX: 1, scaleY: 1,
      },
      locked: false,
      visible: true,
      designAreaId: activeDesignArea?.id ?? 'front',
    })
    toast.success(`"${design.name}" added to canvas!`)
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-3 border-b border-slate-200">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search studio graphics..."
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:border-slate-900 transition-colors"
        />
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 p-3 overflow-x-auto no-scrollbar border-b border-slate-100 bg-slate-50">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${activeCategory === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}
        >
          All
        </button>
        {DESIGN_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${activeCategory === cat.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-2 gap-2">
          {filtered.map((design) => (
            <button
              key={design.id}
              onClick={() => handleApply(design)}
              className="group relative aspect-square rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-900 overflow-hidden transition-all flex flex-col items-center justify-center p-2"
              title={design.name}
            >
              <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs mb-1.5 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                ✦
              </div>
              <p className="text-slate-900 text-[11px] font-semibold truncate w-full text-center">{design.name}</p>
              <span className="text-slate-400 text-[9px] uppercase font-mono mt-0.5">{design.category}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Upload Tab ───────────────────────────────────────────────────────────────

function UploadTab() {
  const { addLayer, activeDesignArea } = useCustomizerStore()
  const [dragOver, setDragOver] = useState(false)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file')
      return
    }
    const url = URL.createObjectURL(file)
    addLayer({
      type: 'upload',
      name: file.name,
      imageUrl: url,
      transform: {
        x: 30, y: 20, width: 40, height: 40,
        rotation: 0, opacity: 1, scaleX: 1, scaleY: 1,
      },
      locked: false,
      visible: true,
      designAreaId: activeDesignArea?.id ?? 'front',
    })
    toast.success('Design uploaded!')
  }, [addLayer, activeDesignArea])

  return (
    <div className="p-4 flex flex-col gap-4 bg-white h-full">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          const file = e.dataTransfer.files[0]
          if (file) handleFile(file)
        }}
        className={cn(
          'border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer bg-slate-50',
          dragOver ? 'border-slate-900 bg-slate-100' : 'border-slate-300 hover:border-slate-400'
        )}
        onClick={() => {
          const input = document.createElement('input')
          input.type = 'file'
          input.accept = 'image/*'
          input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0]
            if (file) handleFile(file)
          }
          input.click()
        }}
      >
        <Upload className="w-8 h-8 mx-auto mb-2 text-slate-400" />
        <p className="text-slate-900 text-xs font-semibold">Click or drop custom PNG / SVG</p>
        <p className="text-slate-400 text-[10px] mt-1">High resolution transparent artwork</p>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
        <h4 className="text-slate-800 text-xs font-bold uppercase tracking-wider mb-2">Print Guidelines</h4>
        <ul className="space-y-1 text-slate-600 text-xs">
          <li>• Transparent PNG / Vector SVG</li>
          <li>• Min 300 DPI for high-definition print</li>
          <li>• Direct-To-Film sharp placement</li>
        </ul>
      </div>
    </div>
  )
}

// ─── AI Designer Tab ──────────────────────────────────────────────────────────

function AIDesignerTab() {
  const [messages, setMessages] = useState<AIMessage[]>([getInitialAIMessage()])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [promptsUsed, setPromptsUsed] = useState(0)
  const { addLayer, activeDesignArea } = useCustomizerStore()
  const remaining = PROMPT_LIMIT - promptsUsed

  const handleSend = async () => {
    if (!input.trim() || isLoading || remaining <= 0) return

    const userMsg: AIMessage = {
      id: generateId(),
      role: 'user',
      content: input,
      createdAt: new Date().toISOString(),
    }
    const loadingMsg: AIMessage = {
      id: generateId(),
      role: 'assistant',
      content: '',
      isLoading: true,
      createdAt: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMsg, loadingMsg])
    setInput('')
    setIsLoading(true)

    try {
      // Call real backend AI generation endpoint
      const response = await api.ai.generate(input)

      const aiMsg: AIMessage = {
        id: generateId(),
        role: 'assistant',
        content: response.message,
        imageUrl: response.imageUrl,
        createdAt: new Date().toISOString(),
      }

      setMessages((prev) => prev.filter((m) => !m.isLoading).concat(aiMsg))
      setPromptsUsed((p) => p + 1)

      addLayer({
        type: 'ai-design',
        name: `AI: ${input.slice(0, 24)}`,
        imageUrl: response.imageUrl,
        transform: {
          x: 30, y: 20, width: 40, height: 40,
          rotation: 0, opacity: 1, scaleX: 1, scaleY: 1,
        },
        locked: false,
        visible: true,
        designAreaId: activeDesignArea?.id ?? 'front',
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'AI generation failed'
      const errMsg: AIMessage = {
        id: generateId(),
        role: 'assistant',
        content: `⚠️ ${errorMessage}. Please try again.`,
        createdAt: new Date().toISOString(),
      }
      setMessages((prev) => prev.filter((m) => !m.isLoading).concat(errMsg))
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-700">Free AI Prompts</span>
        <span className="text-xs font-mono font-bold text-slate-900">{remaining} / {PROMPT_LIMIT} left</span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={cn(
              'max-w-[88%] rounded-xl text-xs p-3',
              msg.role === 'user' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800'
            )}>
              {msg.isLoading ? (
                <span className="text-slate-500 font-mono">Generating artwork vector...</span>
              ) : (
                <p className="leading-relaxed">{msg.content}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-slate-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Describe your design..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-slate-900"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading || remaining <= 0}
            className="px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold disabled:opacity-50"
          >
            Generate
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Layers Tab ───────────────────────────────────────────────────────────────

function LayersTab() {
  const { layers, selectedLayerId, selectLayer, removeLayer, duplicateLayer, toggleLayerVisibility, toggleLayerLock } = useCustomizerStore()

  if (layers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center text-slate-400 text-xs">
        <Layers className="w-8 h-8 mb-2 text-slate-300" />
        No active artwork layers.
      </div>
    )
  }

  return (
    <div className="p-3 space-y-2 bg-white">
      {layers.map((layer) => (
        <div
          key={layer.id}
          onClick={() => selectLayer(layer.id)}
          className={cn(
            'flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition-all',
            selectedLayerId === layer.id ? 'border-slate-900 bg-slate-50 font-semibold' : 'border-slate-200 bg-white'
          )}
        >
          <span className="truncate max-w-[120px]">{layer.name}</span>
          <div className="flex items-center gap-1">
            <button onClick={(e) => { e.stopPropagation(); toggleLayerVisibility(layer.id) }} className="p-1 text-slate-400 hover:text-slate-900">
              {layer.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>
            <button onClick={(e) => { e.stopPropagation(); removeLayer(layer.id) }} className="p-1 text-slate-400 hover:text-red-600">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Main Customizer Client ───────────────────────────────────────────────────

export default function CustomizerClient({ productSlug, initialTab }: { productSlug: string; initialTab?: string }) {
  const [rightTab, setRightTab] = useState<RightTab>((initialTab as RightTab) ?? 'library')
  const [viewMode, setViewMode] = useState<'2d' | '360'>('2d')
  const { product, selectedColor, selectedSize, activeDesignArea, layers, selectedLayerId, setActiveDesignArea, setSelectedColor, setSelectedSize } = useCustomizerStore()
  const { addItem } = useCartStore()

  const temporalStore = (useCustomizerStore as any).temporal
  const handleUndo = () => temporalStore?.getState()?.undo?.()
  const handleRedo = () => temporalStore?.getState()?.redo?.()

  const handleAddToCart = () => {
    if (!product) return
    addItem({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      productImage: product.images[0] ?? '',
      size: (selectedSize ?? 'M') as ProductSize,
      color: product.colors.find((c) => c.hex === selectedColor)?.name ?? 'Obsidian Black',
      colorHex: selectedColor,
      quantity: 1,
      unitPrice: product.price,
      customization: layers.length > 0 ? { layers, hasCustomization: true } : undefined,
    })
    toast.success('Piece added to cart!')
    useUIStore.getState().toggleCart()
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center justify-center text-center px-6 bg-slate-50">
        <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-900 mb-4 shadow-xs">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h1 className="font-display font-bold text-3xl text-slate-950">No Garment Found To Customize</h1>
        <p className="text-slate-500 text-sm mt-2 max-w-md">
          There are currently no products in the catalog. Log in to the Super Admin Panel to upload your own products.
        </p>
        <div className="flex gap-3 mt-6">
          <Link
            href="/admin"
            className="px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors shadow-sm"
          >
            Go to Super Admin Panel
          </Link>
          <Link
            href="/collections"
            className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors"
          >
            View Catalog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-64px)] mt-16 bg-slate-100">
      {/* ─── Left Sidebar — Studio Settings ──────────────────────────────────── */}
      <div className="hidden lg:flex flex-col w-64 border-r border-slate-200 bg-white">
        <div className="p-4 border-b border-slate-100">
          <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider">Garment Config</h3>
        </div>

        {/* Design Areas */}
        <div className="p-4 border-b border-slate-100 space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Print Placement</label>
          {product.designAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => { setActiveDesignArea(area); setViewMode('2d') }}
              className={cn(
                'w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all',
                activeDesignArea?.id === area.id && viewMode === '2d' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              <span>{area.label}</span>
              {layers.filter((l) => l.designAreaId === area.id).length > 0 && (
                <span className="w-4 h-4 rounded-full bg-indigo-500 text-white text-[10px] flex items-center justify-center">
                  {layers.filter((l) => l.designAreaId === area.id).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Color Palette */}
        <div className="p-4 border-b border-slate-100">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Garment Color</label>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color.hex}
                onClick={() => setSelectedColor(color.hex)}
                title={color.name}
                className={cn(
                  'w-8 h-8 rounded-lg border-2 transition-all',
                  selectedColor === color.hex ? 'border-slate-900 scale-110 shadow-sm' : 'border-slate-200'
                )}
                style={{ background: color.hex }}
              />
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div className="p-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Size</label>
          <div className="grid grid-cols-3 gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  'py-1.5 rounded-md text-xs font-bold border transition-colors',
                  selectedSize === size ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Center Canvas Studio Environment ─────────────────────────────────── */}
      <div className="flex-1 flex flex-col">
        {/* Canvas Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-2">
            <button onClick={handleUndo} className="p-2 rounded-lg text-slate-600 hover:bg-slate-100" title="Undo">
              <Undo2 className="w-4 h-4" />
            </button>
            <button onClick={handleRedo} className="p-2 rounded-lg text-slate-600 hover:bg-slate-100" title="Redo">
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Switcher Pills */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('2d')}
              className={cn(
                'px-3.5 py-1 text-xs font-bold rounded-lg transition-colors',
                viewMode === '2d' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              )}
            >
              2D Print Proof
            </button>
            <button
              onClick={() => setViewMode('360')}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-1 text-xs font-bold rounded-lg transition-colors',
                viewMode === '360' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <RotateCw className="w-3.5 h-3.5" />
              360° Interactive 3D
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add Custom Piece
          </button>
        </div>

        {/* Interactive Apparel Canvas */}
        <div className="flex-1 flex items-center justify-center p-8 bg-slate-100 relative overflow-hidden">
          {viewMode === '360' ? (
            <div className="w-full max-w-xl h-full max-h-[500px]">
              <Apparel3DViewerDynamic
                colorHex={selectedColor}
                category={product.category}
                frontImageUrl={resolveImageUrl(product?.images?.[0])}
                backImageUrl={resolveImageUrl(product?.images?.[1])}
              />
            </div>
          ) : (
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center bg-white rounded-3xl p-8 border border-slate-200 shadow-xl">
              {/* Exact Uploaded Shirt Representation (Front vs Back) */}
              {product?.images?.[0] ? (
                <img
                  src={
                    activeDesignArea?.id === 'back' && product.images[1]
                      ? resolveImageUrl(product.images[1])
                      : resolveImageUrl(product.images[0])
                  }
                  alt={`${product.name} ${activeDesignArea?.id === 'back' ? 'Back' : 'Front'}`}
                  className="w-full h-full object-contain drop-shadow-xl select-none"
                />
              ) : (
                <ApparelMockup category={product?.category ?? 'shirts'} colorHex={selectedColor} className="w-full h-full drop-shadow-xl" />
              )}

              {/* Applied Layers Render */}
              {layers
                .filter((l) => l.designAreaId === activeDesignArea?.id && l.visible)
                .map((layer) => (
                  <div
                    key={layer.id}
                    className="absolute cursor-move select-none border border-dashed border-indigo-500 rounded p-1 bg-white/40 backdrop-blur-xs"
                    style={{
                      left: `${layer.transform.x}%`,
                      top: `${layer.transform.y}%`,
                      width: `${layer.transform.width}%`,
                      height: `${layer.transform.height}%`,
                      transform: `rotate(${layer.transform.rotation}deg)`,
                      opacity: layer.transform.opacity,
                    }}
                  >
                    <div className="w-full h-full flex items-center justify-center text-xs font-bold text-slate-900 border border-slate-300 rounded bg-white/80">
                      🎨 {layer.name}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* ─── Right Tools Sidebar ──────────────────────────────────────────────── */}
      <div className="w-72 border-l border-slate-200 bg-white flex flex-col">
        <div className="flex border-b border-slate-200">
          {[
            { id: 'library' as const, label: 'Graphics' },
            { id: 'upload' as const, label: 'Upload' },
            { id: 'ai' as const, label: 'AI Vault' },
            { id: 'layers' as const, label: 'Layers' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setRightTab(tab.id)}
              className={cn(
                'flex-1 py-3 text-xs font-semibold border-b-2 transition-colors',
                rightTab === tab.id ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-hidden">
          {rightTab === 'library' && <DesignLibraryTab />}
          {rightTab === 'upload' && <UploadTab />}
          {rightTab === 'ai' && <AIDesignerTab />}
          {rightTab === 'layers' && <LayersTab />}
        </div>
      </div>
    </div>
  )
}
