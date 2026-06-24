import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { waypoints } from './waypoints'
import { scrollState } from '../lib/scrollStore'

const tmpLook = new THREE.Vector3()
const camPos = new THREE.Vector3()
const lookPos = new THREE.Vector3()

export default function CameraRig() {
  const { camera } = useThree()
  const lookTarget = useRef(new THREE.Vector3(0.45, 0, 0))

  useFrame((state, delta) => {
    const i = THREE.MathUtils.clamp(scrollState.activeIndex, 0, waypoints.length - 1)
    const next = THREE.MathUtils.clamp(i + 1, 0, waypoints.length - 1)
    const t = scrollState.ready ? scrollState.sectionProgress : 0

    const a = waypoints[i]
    const b = waypoints[next]

    camPos.set(
      THREE.MathUtils.lerp(a.camera.pos[0], b.camera.pos[0], t),
      THREE.MathUtils.lerp(a.camera.pos[1], b.camera.pos[1], t),
      THREE.MathUtils.lerp(a.camera.pos[2], b.camera.pos[2], t)
    )
    lookPos.set(
      THREE.MathUtils.lerp(a.camera.lookAt[0], b.camera.lookAt[0], t),
      THREE.MathUtils.lerp(a.camera.lookAt[1], b.camera.lookAt[1], t),
      THREE.MathUtils.lerp(a.camera.lookAt[2], b.camera.lookAt[2], t)
    )
    const fov = THREE.MathUtils.lerp(a.camera.fov, b.camera.fov, t)

    // gentle parallax from the pointer, layered on top of the scroll target
    const px = scrollState.pointer.x * 0.18
    const py = scrollState.pointer.y * 0.1

    const damp = 1 - Math.pow(0.001, delta)
    camera.position.x += (camPos.x + px - camera.position.x) * damp
    camera.position.y += (camPos.y + py - camera.position.y) * damp
    camera.position.z += (camPos.z - camera.position.z) * damp

    if (Math.abs(camera.fov - fov) > 0.001) {
      camera.fov += (fov - camera.fov) * damp
      camera.updateProjectionMatrix()
    }

    lookTarget.current.lerp(lookPos, damp)
    tmpLook.copy(lookTarget.current)
    camera.lookAt(tmpLook)
  })

  return null
}
