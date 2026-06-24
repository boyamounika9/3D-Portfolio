import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const rafRef = useRef()

  useEffect(() => {
    const start = performance.now()
    const duration = 1900

    const tick = (now) => {
      const elapsed = now - start
      // ease-out so the bar settles rather than ticking linearly
      const linear = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - linear, 3)
      setProgress(Math.round(eased * 100))
      if (linear < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setDone(true), 220)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink-900"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-0 bg-aurora opacity-60" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 font-display text-3xl tracking-tight text-mist"
          >
            Boya <span className="text-violet-soft">Mounika</span>
          </motion.div>

          <div className="relative z-10 mt-8 h-px w-56 overflow-hidden bg-mist/10">
            <motion.div
              className="h-full bg-gradient-to-r from-violet via-cyan to-magenta"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="relative z-10 mt-4 font-mono text-xs tracking-widest2 text-mist-dim">
            {String(progress).padStart(2, '0')}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
