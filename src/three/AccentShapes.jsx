import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../lib/scrollStore'

export default function AccentShapes() {
  const orbit = useRef()
  const shard1 = useRef()
  const shard2 = useRef()
  const ring = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (orbit.current) {
      orbit.current.rotation.y = t * 0.18
      const fade = scrollState.activeIndex === 3 ? 0.4 : 1 // recede slightly during Projects
      orbit.current.scale.setScalar(THREE.MathUtils.lerp(orbit.current.scale.x, fade, delta * 2))
    }
    if (shard1.current) {
      shard1.current.rotation.x = t * 0.6
      shard1.current.rotation.y = t * 0.4
    }
    if (shard2.current) {
      shard2.current.rotation.x = -t * 0.5
      shard2.current.rotation.z = t * 0.3
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.25
    }
  })

  return (
    <group ref={orbit} position={[2.35, -0.15, 0]}>
      <mesh ref={shard1} position={[1.15, 0.9, 0.3]}>
        <icosahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial color="#8B5CF6" roughness={0.2} metalness={0.7} emissive="#8B5CF6" emissiveIntensity={0.25} />
      </mesh>
      <mesh ref={shard2} position={[-1.05, -0.6, 0.5]}>
        <octahedronGeometry args={[0.13, 0]} />
        <meshStandardMaterial color="#22D3EE" roughness={0.15} metalness={0.8} emissive="#22D3EE" emissiveIntensity={0.3} />
      </mesh>
      <mesh ref={ring} position={[0.9, -1.0, -0.2]} rotation={[1.1, 0.3, 0]}>
        <torusGeometry args={[0.22, 0.012, 8, 32]} />
        <meshStandardMaterial color="#EC4899" roughness={0.3} metalness={0.6} emissive="#EC4899" emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}
