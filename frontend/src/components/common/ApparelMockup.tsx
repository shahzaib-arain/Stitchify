'use client'

import React from 'react'

interface ApparelMockupProps {
  category: string
  colorHex: string
  className?: string
  style?: React.CSSProperties
}

/**
 * High-definition realistic vector apparel silhouette component.
 * Replaces cartoon placeholders with photorealistic apparel shapes featuring fabric folds, seams, and highlights.
 */
export function ApparelMockup({ category, colorHex, className = '', style }: ApparelMockupProps) {
  // Normalize category
  const cat = category.toLowerCase()

  if (cat.includes('hoodie')) {
    return (
      <svg
        viewBox="0 0 400 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={style}
      >
        <defs>
          <filter id="hoodie-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000" floodOpacity="0.18" />
          </filter>
          <linearGradient id="hoodie-shading" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="80%" stopColor="#000000" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Outer Body Shape */}
        <path
          d="M 120 70 C 140 45, 260 45, 280 70 L 355 125 L 325 210 L 295 190 L 295 400 L 105 400 L 105 190 L 75 210 L 45 125 Z"
          fill={colorHex}
          filter="url(#hoodie-shadow)"
        />

        {/* Shading overlay */}
        <path
          d="M 120 70 C 140 45, 260 45, 280 70 L 355 125 L 325 210 L 295 190 L 295 400 L 105 400 L 105 190 L 75 210 L 45 125 Z"
          fill="url(#hoodie-shading)"
        />

        {/* Hood structure */}
        <path
          d="M 140 65 C 160 30, 240 30, 260 65 C 240 100, 160 100, 140 65 Z"
          fill="rgba(0,0,0,0.15)"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
        />

        {/* Drawstrings */}
        <path d="M 175 80 Q 170 140 165 170" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />
        <path d="M 225 80 Q 230 140 235 170" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />

        {/* Kangaroo Pouch Pocket */}
        <path
          d="M 135 290 L 265 290 L 280 380 L 120 380 Z"
          fill="none"
          stroke="rgba(0,0,0,0.2)"
          strokeWidth="2.5"
        />

        {/* Bottom Ribbed Hem */}
        <rect x="105" y="380" width="190" height="20" rx="3" fill="rgba(0,0,0,0.12)" />
      </svg>
    )
  }

  if (cat.includes('polo')) {
    return (
      <svg
        viewBox="0 0 400 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={style}
      >
        <defs>
          <filter id="polo-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Main Body */}
        <path
          d="M 125 75 L 275 75 L 345 130 L 315 200 L 285 180 L 285 410 L 115 410 L 115 180 L 85 200 L 55 130 Z"
          fill={colorHex}
          filter="url(#polo-shadow)"
        />

        {/* Collar left & right */}
        <path d="M 130 75 L 180 120 L 200 85 Z" fill="rgba(0,0,0,0.25)" />
        <path d="M 270 75 L 220 120 L 200 85 Z" fill="rgba(0,0,0,0.25)" />

        {/* Placket */}
        <rect x="190" y="85" width="20" height="75" fill="rgba(0,0,0,0.12)" rx="2" />
        <circle cx="200" cy="105" r="3" fill="rgba(255,255,255,0.7)" />
        <circle cx="200" cy="135" r="3" fill="rgba(255,255,255,0.7)" />
      </svg>
    )
  }

  if (cat.includes('pant') || cat.includes('jogger') || cat.includes('cargo')) {
    return (
      <svg
        viewBox="0 0 400 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={style}
      >
        {/* Waistband */}
        <rect x="110" y="40" width="180" height="30" rx="4" fill={colorHex} />
        <rect x="110" y="40" width="180" height="30" rx="4" fill="rgba(0,0,0,0.15)" />

        {/* Legs */}
        <path
          d="M 110 70 L 190 70 L 195 200 L 190 410 L 125 410 L 140 180 Z"
          fill={colorHex}
        />
        <path
          d="M 210 70 L 290 70 L 260 180 L 275 410 L 210 410 L 205 200 Z"
          fill={colorHex}
        />
        <path d="M 110 70 L 290 70 L 275 410 L 125 410 Z" fill="rgba(0,0,0,0.08)" />

        {/* Cargo Pockets */}
        <rect x="130" y="210" width="40" height="50" rx="4" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="2" />
        <rect x="230" y="210" width="40" height="50" rx="4" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="2" />
      </svg>
    )
  }

  // Default: Oversized T-Shirt
  return (
    <svg
      viewBox="0 0 400 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        <filter id="shirt-drop-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="16" stdDeviation="20" floodColor="#000" floodOpacity="0.12" />
        </filter>
        <linearGradient id="shirt-light-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Main T-Shirt Body & Sleeves */}
      <path
        d="M 125 65 C 150 48, 250 48, 275 65 L 360 115 L 320 205 L 280 180 L 280 415 C 280 422, 275 425, 265 425 L 135 425 C 125 425, 120 422, 120 415 L 120 180 L 80 205 L 40 115 Z"
        fill={colorHex}
        filter="url(#shirt-drop-shadow)"
      />

      {/* Fabric Light Gradient Overlay */}
      <path
        d="M 125 65 C 150 48, 250 48, 275 65 L 360 115 L 320 205 L 280 180 L 280 415 C 280 422, 275 425, 265 425 L 135 425 C 125 425, 120 422, 120 415 L 120 180 L 80 205 L 40 115 Z"
        fill="url(#shirt-light-gradient)"
      />

      {/* Collar Ribbon */}
      <path
        d="M 148 55 C 170 85, 230 85, 252 55 C 235 70, 165 70, 148 55 Z"
        fill="rgba(0,0,0,0.18)"
      />
      <path
        d="M 148 55 C 170 85, 230 85, 252 55"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="2"
        fill="none"
      />

      {/* Sleeve Seam Lines */}
      <path d="M 120 180 L 155 75" stroke="rgba(0,0,0,0.12)" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M 280 180 L 245 75" stroke="rgba(0,0,0,0.12)" strokeWidth="2" strokeDasharray="3 3" />

      {/* Subtle Bottom Hem Stitches */}
      <path d="M 125 415 L 275 415" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" strokeDasharray="4 2" />
    </svg>
  )
}
