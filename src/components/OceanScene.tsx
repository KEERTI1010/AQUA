
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Mesh } from 'three'

function FloatingObject() {
  const meshRef = useRef<Mesh>(null!)

  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.5
    meshRef.current.rotation.x += delta * 0.2
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#40DDE0"
        roughness={0.3}
        metalness={0.4}
      />
    </mesh>
  )
}

export default function OceanScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <color attach="background" args={['#061A2B']} />

      <ambientLight intensity={1} />
      <directionalLight position={[3, 3, 3]} intensity={2} />

      <FloatingObject />
    </Canvas>
  )
}
