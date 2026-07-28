'use client'

import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshStandardMaterial, Group } from 'three'
import type { Mesh } from 'three'

interface ShirtModelProps {
  colorHex: string
  isRotating?: boolean
}

/**
 * Procedural 3D T-Shirt Mesh with realistic torso, collar, and sleeves.
 * Implements smooth fabric materials, realistic lighting response, and optional auto-rotation.
 */
export function ShirtModel({ colorHex, isRotating = false }: ShirtModelProps) {
  const groupRef = useRef<Group>(null)

  // Smooth continuous auto-rotation if enabled
  useFrame((_, delta) => {
    if (isRotating && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.6
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.6, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Torso Mesh */}
      <mesh castShadow receiveShadow position={[0, 0.8, 0]}>
        <boxGeometry args={[1.4, 1.8, 0.5, 32, 32, 16]} />
        <meshStandardMaterial
          color={colorHex}
          roughness={0.65}
          metalness={0.05}
        />
      </mesh>

      {/* Left Sleeve */}
      <mesh castShadow receiveShadow position={[-0.95, 1.35, 0]} rotation={[0, 0, 0.4]}>
        <cylinderGeometry args={[0.3, 0.35, 0.7, 32]} />
        <meshStandardMaterial
          color={colorHex}
          roughness={0.65}
          metalness={0.05}
        />
      </mesh>

      {/* Right Sleeve */}
      <mesh castShadow receiveShadow position={[0.95, 1.35, 0]} rotation={[0, 0, -0.4]}>
        <cylinderGeometry args={[0.3, 0.35, 0.7, 32]} />
        <meshStandardMaterial
          color={colorHex}
          roughness={0.65}
          metalness={0.05}
        />
      </mesh>

      {/* Collar Ribbon */}
      <mesh position={[0, 1.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.32, 0.05, 16, 32]} />
        <meshStandardMaterial
          color={colorHex}
          roughness={0.8}
        />
      </mesh>
    </group>
  )
}
