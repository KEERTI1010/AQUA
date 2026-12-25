import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { useRef } from 'react'
import { planeGeometry, meshStandardMaterial } from 'three/examples/jsm'

function OceanSurface() {
  const meshRef = useRef<any>(null)

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[5, 5, 0.1]} />
      <meshStandardMaterial color="#0066ff" />
    </mesh>
  )
}

export default function App() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <color attach="background" args={['#061A2B']} />
      <ambientLight intensity={1} />
      <directionalLight position={[3, 3, 3]} intensity={2} />
      <OceanSurface />
    </Canvas>
  </Canvas>