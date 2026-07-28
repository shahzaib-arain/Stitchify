'use client'

import React, { useState, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Float, Environment } from '@react-three/drei'
import { ShirtModel } from './ShirtModel'
import { RotateCw, RefreshCw, Eye, Move } from 'lucide-react'

interface Apparel3DViewerProps {
  colorHex: string
  category?: string
  imageUrl?: string
  frontImageUrl?: string
  backImageUrl?: string
  className?: string
}

export default function Apparel3DViewer({
  colorHex,
  category = 'shirts',
  imageUrl,
  frontImageUrl,
  backImageUrl,
  className = '',
}: Apparel3DViewerProps) {
  const [isAutoRotating, setIsAutoRotating] = useState(false)
  const controlsRef = useRef<any>(null)

  const setAngle = (angleRad: number) => {
    if (controlsRef.current) {
      controlsRef.current.setAzimuthalAngle(angleRad)
      controlsRef.current.update()
    }
  }

  const resetView = () => {
    if (controlsRef.current) {
      controlsRef.current.reset()
    }
  }

  return (
    <div className={`relative w-full h-full min-h-[380px] bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 shadow-inner ${className}`}>
      {/* 360° Interactive Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        {/* Studio Lighting */}
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-5, 3, -5]} intensity={0.4} />

        {/* 3D Model with Floating Effect & Suspense Fallback */}
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <Suspense fallback={null}>
            <ShirtModel
              colorHex={colorHex}
              imageUrl={imageUrl}
              frontImageUrl={frontImageUrl}
              backImageUrl={backImageUrl}
              isRotating={isAutoRotating}
            />
          </Suspense>
        </Float>

        {/* Realistic Floor Shadow */}
        <ContactShadows
          position={[0, -1.4, 0]}
          opacity={0.4}
          scale={5}
          blur={2}
          far={4}
        />

        {/* 360 Orbit Controls */}
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={5.5}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>

      {/* 360 Badge Overlay */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 shadow-xs">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
          <RotateCw className="w-3.5 h-3.5 text-indigo-600" />
          Interactive 360° View
        </span>
      </div>

      {/* Control Overlay Buttons */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        {/* Angle Presets */}
        <div className="flex gap-1.5 pointer-events-auto bg-white/90 backdrop-blur-md p-1 rounded-xl border border-slate-200 shadow-sm">
          <button
            onClick={() => setAngle(0)}
            className="px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Front
          </button>
          <button
            onClick={() => setAngle(Math.PI / 2)}
            className="px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Side
          </button>
          <button
            onClick={() => setAngle(Math.PI)}
            className="px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Back
          </button>
        </div>

        {/* Auto Spin & Reset Controls */}
        <div className="flex gap-1.5 pointer-events-auto bg-white/90 backdrop-blur-md p-1 rounded-xl border border-slate-200 shadow-sm">
          <button
            onClick={() => setIsAutoRotating(!isAutoRotating)}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${isAutoRotating ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
            title="Auto 360 Spin"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isAutoRotating ? 'animate-spin' : ''}`} />
            <span className="text-[11px]">Spin</span>
          </button>
          <button
            onClick={resetView}
            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            title="Reset View"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
