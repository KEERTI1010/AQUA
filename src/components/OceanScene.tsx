import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import { BoxGeometry, MeshStandardMaterial } from 'three'

function OceanScene() {
  const meshRef = useRef(null)

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <color attach="background" args={['#061A2B']} />

      <ambientLight intensity={1} />
      <directionalLight position={[3, 3, 3]} intensity={2} />

      <mesh ref={meshRef}>
        <boxgeometry args={[5, 5, 0.1]} />
        <meshstandardmaterial color="#0066ff" />
      </mesh>
    </Canvas>
  )
}

export default OceanScene