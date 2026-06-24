import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined

    const move = (e) => {
      pos.current.x = e.clientX
      pos.current.y = e.clientY
    }
    window.addEventListener('pointermove', move)

    const onOver = (e) => {
      const interactive = e.target.closest('a, button, [data-cursor="hover"]')
      if (ringRef.current) {
        ringRef.current.style.width = interactive ? '54px' : '34px'
        ringRef.current.style.height = interactive ? '54px' : '34px'
        ringRef.current.style.borderColor = interactive
          ? 'rgba(34, 211, 238, 0.8)'
          : 'rgba(139, 92, 246, 0.55)'
      }
    }
    window.addEventListener('pointerover', onOver)

    let raf
    const render = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18
      ring.current.y += (pos.current.y - ring.current.y) * 0.18
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 17}px, ${ring.current.y - 17}px)`
      }
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
