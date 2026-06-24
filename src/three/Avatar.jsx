import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { waypoints } from './waypoints'
import { scrollState } from '../lib/scrollStore'

const SKIN = '#C68863'
const SKIN_SHADOW = '#A86F4D'
const HAIR = '#1B1410'
const CLOTH = '#2A2049'
const TRIM = '#22D3EE'
const INK = '#171522'
const SCLERA = '#F6F5FF'

const targetPos = new THREE.Vector3()
const targetRot = new THREE.Euler()

export default function Avatar() {
  const group = useRef()
  const head = useRef()
  const leftEye = useRef()
  const rightEye = useRef()
  const ponytail = useRef()
  const rightArm = useRef()
  const badge = useRef()

  const blink = useRef({ next: 2.5, start: 0, active: false })

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const i = THREE.MathUtils.clamp(scrollState.activeIndex, 0, waypoints.length - 1)
    const next = THREE.MathUtils.clamp(i + 1, 0, waypoints.length - 1)
    const p = scrollState.ready ? scrollState.sectionProgress : 0
    const a = waypoints[i].avatar
    const b = waypoints[next].avatar

    targetPos.set(
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], p),
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], p) + Math.sin(t * 1.1) * 0.09,
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], p)
    )
    targetRot.set(
      THREE.MathUtils.lerp(a.rot[0], b.rot[0], p),
      THREE.MathUtils.lerp(a.rot[1], b.rot[1], p) + Math.sin(t * 0.5) * 0.025,
      THREE.MathUtils.lerp(a.rot[2], b.rot[2], p) + Math.sin(t * 0.8) * 0.015
    )
    const scale = THREE.MathUtils.lerp(a.scale, b.scale, p)

    const damp = 1 - Math.pow(0.0008, delta)
    if (group.current) {
      group.current.position.lerp(targetPos, damp)
      group.current.rotation.x += (targetRot.x - group.current.rotation.x) * damp
      group.current.rotation.y += (targetRot.y - group.current.rotation.y) * damp
      group.current.rotation.z += (targetRot.z - group.current.rotation.z) * damp
      group.current.scale.setScalar(
        group.current.scale.x + (scale - group.current.scale.x) * damp
      )
    }

    // head tracks the pointer within a small, natural range
    if (head.current) {
      const ry = THREE.MathUtils.clamp(scrollState.pointer.x, -1, 1) * 0.28
      const rx = THREE.MathUtils.clamp(scrollState.pointer.y, -1, 1) * -0.16
      head.current.rotation.y += (ry - head.current.rotation.y) * Math.min(1, delta * 4)
      head.current.rotation.x += (rx - head.current.rotation.x) * Math.min(1, delta * 4)
    }

    // ponytail sway, lags slightly behind head movement
    if (ponytail.current) {
      ponytail.current.rotation.z = Math.sin(t * 1.6) * 0.1 + (head.current?.rotation.y || 0) * 0.3
      ponytail.current.rotation.x = -0.25 + Math.sin(t * 1.3) * 0.05
    }

    // a quiet wave during the contact section, resting otherwise
    if (rightArm.current) {
      const isContact = i === waypoints.length - 1 || next === waypoints.length - 1
      const restRot = -0.15
      const waveRot = -0.15 + Math.sin(t * 4) * 0.45 * (isContact ? p : 0)
      rightArm.current.rotation.z += ((isContact ? waveRot : restRot) - rightArm.current.rotation.z) * 0.1
    }

    // blink cycle
    const bk = blink.current
    if (!bk.active && t > bk.next) {
      bk.active = true
      bk.start = t
    }
    let eyeScale = 1
    if (bk.active) {
      const bt = (t - bk.start) / 0.16
      if (bt >= 1) {
        bk.active = false
        bk.next = t + 2.5 + Math.random() * 3
        eyeScale = 1
      } else {
        eyeScale = 1 - Math.sin(bt * Math.PI) * 0.92
      }
    }
    if (leftEye.current) leftEye.current.scale.y = eyeScale
    if (rightEye.current) rightEye.current.scale.y = eyeScale

    if (badge.current) {
      badge.current.position.y = 1.85 + Math.sin(t * 1.1) * 0.09
      badge.current.lookAt(state.camera.position)
    }
  })

  return (
    <group ref={group} position={[2.35, -0.15, 0]} scale={1.12}>
      {/* head + face */}
      <group ref={head} position={[0, 1.02, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.58, 36, 36]} />
          <meshStandardMaterial color={SKIN} roughness={0.65} metalness={0.05} />
        </mesh>

        {/* hair cap */}
        <mesh position={[0, 0.16, -0.05]} scale={[1.04, 0.92, 1.08]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color={HAIR} roughness={0.5} metalness={0.15} />
        </mesh>
        {/* hairline front trim */}
        <mesh position={[0, 0.42, 0.42]} rotation={[0.5, 0, 0]}>
          <boxGeometry args={[0.78, 0.16, 0.05]} />
          <meshStandardMaterial color={HAIR} roughness={0.5} />
        </mesh>

        {/* ponytail */}
        <group ref={ponytail} position={[0, 0.18, -0.52]} rotation={[-0.25, 0, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <capsuleGeometry args={[0.13, 0.55, 4, 10]} />
            <meshStandardMaterial color={HAIR} roughness={0.5} />
          </mesh>
        </group>

        {/* eyebrows */}
        <mesh position={[0.22, 0.22, 0.5]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[0.18, 0.035, 0.04]} />
          <meshStandardMaterial color={INK} roughness={0.7} />
        </mesh>
        <mesh position={[-0.22, 0.22, 0.5]} rotation={[0, 0, 0.08]}>
          <boxGeometry args={[0.18, 0.035, 0.04]} />
          <meshStandardMaterial color={INK} roughness={0.7} />
        </mesh>

        {/* eyes */}
        <group ref={leftEye} position={[0.22, 0.06, 0.52]}>
          <mesh>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial color={SCLERA} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.07]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color={INK} roughness={0.2} />
          </mesh>
        </group>
        <group ref={rightEye} position={[-0.22, 0.06, 0.52]}>
          <mesh>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial color={SCLERA} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.07]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color={INK} roughness={0.2} />
          </mesh>
        </group>

        {/* nose */}
        <mesh position={[0, -0.06, 0.58]} rotation={[0.3, 0, 0]}>
          <coneGeometry args={[0.06, 0.14, 12]} />
          <meshStandardMaterial color={SKIN_SHADOW} roughness={0.6} />
        </mesh>

        {/* smile */}
        <mesh position={[0, -0.24, 0.52]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.16, 0.025, 8, 16, Math.PI]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
      </group>

      {/* neck */}
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.17, 0.2, 0.26, 20]} />
        <meshStandardMaterial color={SKIN_SHADOW} roughness={0.65} />
      </mesh>

      {/* shoulders / torso bust */}
      <mesh position={[0, -0.32, -0.02]}>
        <capsuleGeometry args={[0.56, 0.55, 6, 20]} />
        <meshStandardMaterial color={CLOTH} roughness={0.45} metalness={0.2} />
      </mesh>
      {/* collar trim */}
      <mesh position={[0, 0.27, 0.18]} rotation={[1.4, 0, 0]}>
        <torusGeometry args={[0.32, 0.018, 8, 24, Math.PI]} />
        <meshStandardMaterial color={TRIM} emissive={TRIM} emissiveIntensity={0.6} roughness={0.3} />
      </mesh>

      {/* arms */}
      <group ref={rightArm} position={[0.56, 0.05, 0]} rotation={[0, 0, -0.15]}>
        <mesh position={[0.18, -0.28, 0]}>
          <capsuleGeometry args={[0.13, 0.5, 4, 12]} />
          <meshStandardMaterial color={CLOTH} roughness={0.5} />
        </mesh>
      </group>
      <mesh position={[-0.56, -0.18, 0]} rotation={[0, 0, 0.1]}>
        <capsuleGeometry args={[0.13, 0.5, 4, 12]} />
        <meshStandardMaterial color={CLOTH} roughness={0.5} />
      </mesh>
    </group>
  )
}
