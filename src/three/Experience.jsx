import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment } from '@react-three/drei'
import CameraRig from './CameraRig'
import Avatar from './Avatar'
import AccentShapes from './AccentShapes'

export default function Experience({ theme = 'dark' }) {
  const isDark = theme === 'dark'
  const bgColor = isDark ? '#06060B' : '#F9FAFB'

  return (
    <div className="fixed inset-0 -z-0 pointer-events-none">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 7.4], fov: 32, near: 0.1, far: 50 }}
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 9, 16]} />

        <ambientLight intensity={isDark ? 0.45 : 0.7} />
        <directionalLight
          position={[3, 4, 5]}
          intensity={isDark ? 1.1 : 1.3}
          color={isDark ? '#A78BFA' : '#8B5CF6'}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3, -1, -2]} intensity={isDark ? 1.2 : 0.8} color="#22D3EE" />
        <pointLight position={[1.5, 2.5, -3]} intensity={isDark ? 0.6 : 0.4} color="#EC4899" />

        <Suspense fallback={null}>
          <Environment preset="city" background={false} />
          <Avatar />
          <AccentShapes />
          <ContactShadows
            position={[2.35, -1.55, 0]}
            opacity={0.45}
            scale={5}
            blur={2.8}
            far={3}
            color="#8B5CF6"
          />
        </Suspense>

        <CameraRig />
      </Canvas>
    </div>
  )
}
