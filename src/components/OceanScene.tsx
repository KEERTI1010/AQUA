import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import { Mesh, BoxGeometry, MeshStandardMaterial } from 'three'

function OceanSurface() {
  const meshRef = useRef<Mesh>(null!);

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[10, 10, 0.1]} />
      <meshStandardMaterial color="#0066ff" />
    </mesh>
  );
}

export default function OceanScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <color attach="background" args={['#061A2B']} />

      <ambientLight intensity={1} />
      <directionalLight position={[3, 3, 3]} intensity={2} />

      <OceanSurface />
    </Canvas>
  )
}