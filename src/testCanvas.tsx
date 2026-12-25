import { Canvas } from '@react-three/fiber'
import { Mesh, BoxGeometry, MeshStandardMaterial } from 'three'

function TestScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <color attach="background" args={['#061A2B']} />

      <ambientLight intensity={1} />
      <directionalLight position={[3, 3, 3]} intensity={2} />

      <Mesh>
        <BoxGeometry args={[1, 1, 1]} />
        <MeshStandardMaterial color="#ff6600" />
      </Mesh>
    </Canvas>
  )
}

export default TestScene