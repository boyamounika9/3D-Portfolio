import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from './scrollStore'

gsap.registerPlugin(ScrollTrigger)

// Smooth-scroll libraries (Lenis, etc.) add inertia/momentum on top of the
// user's input, which reads as "the page keeps moving after I stopped
// scrolling." We use native browser scrolling instead — it tracks the
// wheel/trackpad 1:1 with zero added lag, and nav-link jumps use the
// browser's own smooth-scroll, which is predictable and stops exactly at
// the target instead of drifting.

export function scrollToTarget(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function useLenis() {
  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollState.pageProgress = max > 0 ? window.scrollY / max : 0
      ScrollTrigger.update()
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })

    const onPointerMove = (e) => {
      scrollState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      scrollState.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])
}

export { gsap, ScrollTrigger }
