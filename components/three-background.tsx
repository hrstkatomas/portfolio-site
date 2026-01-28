'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { memo, useEffect, useRef } from 'react'
import * as THREE from 'three'

const RotatingBox = memo(() => {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#6366f1" metalness={0.3} roughness={0.4} />
    </mesh>
  )
})

RotatingBox.displayName = 'RotatingBox'

const MouseReactiveCamera = memo(() => {
  const { camera } = useThree()
  const targetRotation = useRef({ x: 0, y: 0 })
  const currentRotation = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse position to -1 to 1 range
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1

      // Set target rotation (subtle effect with 0.3 multiplier)
      targetRotation.current.x = y * 0.3
      targetRotation.current.y = x * 0.3
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        const touch = event.touches[0]
        const x = (touch.clientX / window.innerWidth) * 2 - 1
        const y = -(touch.clientY / window.innerHeight) * 2 + 1

        targetRotation.current.x = y * 0.3
        targetRotation.current.y = x * 0.3
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  useFrame(() => {
    // Smooth interpolation (lerp) for natural movement
    const lerpFactor = 0.1
    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * lerpFactor
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * lerpFactor

    // Apply rotation to camera
    camera.rotation.x = currentRotation.current.x
    camera.rotation.y = currentRotation.current.y
  })

  return null
})

MouseReactiveCamera.displayName = 'MouseReactiveCamera'

export const ThreeBackground = memo(() => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
        frameloop="always"
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <RotatingBox />
        <MouseReactiveCamera />
      </Canvas>
    </div>
  )
})

ThreeBackground.displayName = 'ThreeBackground'
