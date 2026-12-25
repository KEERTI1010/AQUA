
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Mesh, PlaneGeometry, ShaderMaterial } from 'three'

function OceanSurface() {
  const meshRef = useRef<Mesh>(null!)
  const startTime = useRef(0)

  useFrame((state) => {
    if (!startTime.current) startTime.current = state.clock.getElapsedTime()
    const t = state.clock.getElapsedTime() - startTime.current
    meshRef.current.material.uniforms.uTime = t
  })

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[500, 500]} />
      <shaderMaterial
        vertexShader={`
          varying vec2 vU;
          void main() {
            vU = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          precision mediump float;
          uniform float uTime;
          varying vec2 vU;
          void main() {
            float wave = sin(vU.x * 20.0 + uTime) * 0.02;
            vec3 base = mix(vec3(0.0, 0.1, 0.3), vec3(0.0, 0.5, 0.7), vU.y);
            gl_FragColor = vec4(base + wave, 0.8);
          }
        `}
        uniforms={{ uTime: 0 }}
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

      <OceanSurface />
    </Canvas>
  )
}
