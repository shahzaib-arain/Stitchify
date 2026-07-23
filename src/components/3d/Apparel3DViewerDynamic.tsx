'use client'

import dynamic from 'next/dynamic'
import React from 'react'

const Apparel3DViewer = dynamic(() => import('./Apparel3DViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[380px] bg-slate-50 rounded-3xl flex items-center justify-center border border-slate-200">
      <div className="flex flex-col items-center gap-2 text-slate-400 font-mono text-xs">
        <div className="w-6 h-6 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
        <span>Initializing 360° Studio Engine...</span>
      </div>
    </div>
  ),
})

export default Apparel3DViewer
