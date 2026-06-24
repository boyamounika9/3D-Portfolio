import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

export default function ScrollRow({ children }) {
  const trackRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false })
  const [edges, setEdges] = useState({ left: false, right: true })

  const updateEdges = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setEdges({
      left: el.scrollLeft > 8,
      right: el.scrollLeft < max - 8,
    })
  }, [])

  const scrollBy = (dir) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.82, behavior: 'smooth' })
  }

  const onPointerDown = (e) => {
    const el = trackRef.current
    if (!el) return
    if (e.target.closest('video, button, a')) return
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false }
    el.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    const el = trackRef.current
    if (!el || !drag.current.active) return
    const dx = e.clientX - drag.current.startX
    if (Math.abs(dx) > 4) drag.current.moved = true
    el.scrollLeft = drag.current.startScroll - dx
  }
  const endDrag = (e) => {
    const el = trackRef.current
    drag.current.active = false
    if (el) {
      try {
        el.releasePointerCapture(e.pointerId)
      } catch {
        // already released — safe to ignore
      }
    }
  }
  // prevents a drag-release from also firing a click on the card underneath
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  return (
    <div className="relative">
      <div
        className={`pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-ink-900 to-transparent transition-opacity duration-300 ${edges.left ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-ink-900 to-transparent transition-opacity duration-300 ${edges.right ? 'opacity-100' : 'opacity-0'}`}
      />

      <div
        ref={trackRef}
        onScroll={updateEdges}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        className="row-scroll flex gap-5 overflow-x-auto pb-3 cursor-grab active:cursor-grabbing select-none"
      >
        {children}
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollBy(-1)}
          disabled={!edges.left}
          data-cursor="hover"
          aria-label="Scroll left"
          className="h-9 w-9 rounded-full border border-mist/15 flex items-center justify-center text-mist-dim hover:border-cyan/60 hover:text-cyan transition-colors duration-300 disabled:opacity-30 disabled:pointer-events-none"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollBy(1)}
          disabled={!edges.right}
          data-cursor="hover"
          aria-label="Scroll right"
          className="h-9 w-9 rounded-full border border-mist/15 flex items-center justify-center text-mist-dim hover:border-cyan/60 hover:text-cyan transition-colors duration-300 disabled:opacity-30 disabled:pointer-events-none"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      </div>
    </div>
  )
}
