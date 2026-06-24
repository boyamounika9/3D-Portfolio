import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export default function TiltCard({ children, glow = '139,92,246', className = '' }) {
  const ref = useRef(null)
  const [style, setStyle] = useState({})
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 })

  const onMove = (e) => {
    if (isCoarsePointer() || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * 10
    const rotateX = (0.5 - py) * 10
    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`,
      transition: 'transform 0.08s linear',
    })
    setSpot({ x: px * 100, y: py * 100, opacity: 1 })
  }

  const onLeave = () => {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)',
      transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
    })
    setSpot((s) => ({ ...s, opacity: 0 }))
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={style}
      className={`relative card-surface overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(${glow},0.16), transparent 65%)`,
        }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  )
}
