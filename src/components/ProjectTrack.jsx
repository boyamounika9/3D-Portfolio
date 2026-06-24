import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import ScrollRow from './ScrollRow'
import ProjectCard from './ProjectCard'
import { gsap, ScrollTrigger } from '../lib/useLenis'

export default function ProjectTrack({ track, items, ti }) {
  const containerRef = useRef(null)
  const trackRef = useRef(null)
  const [isDesktop, setIsDesktop] = useState(false)
  const [edges, setEdges] = useState({ left: false, right: true })

  // Listen for media query changes to determine desktop/mobile screen layout
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    setIsDesktop(mediaQuery.matches)

    const handleResize = (e) => {
      setIsDesktop(e.matches)
    }

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleResize)
    } else {
      mediaQuery.addListener(handleResize)
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleResize)
      } else {
        mediaQuery.removeListener(handleResize)
      }
    }
  }, [])

  // Initialize GSAP ScrollTrigger on desktop when container and track elements are ready
  useEffect(() => {
    let ctx = null

    if (isDesktop) {
      const container = containerRef.current
      const trackEl = trackRef.current

      if (container && trackEl) {
        ctx = gsap.context(() => {
          const getScrollAmount = () => {
            const trackWidth = trackEl.scrollWidth
            const containerWidth = container.clientWidth
            const diff = trackWidth - containerWidth
            return diff > 0 ? -diff : 0
          }

          const scrollDistance = trackEl.scrollWidth - container.clientWidth

          if (scrollDistance > 0) {
            gsap.to(trackEl, {
              x: getScrollAmount,
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                pin: true,
                start: 'center center',
                end: () => `+=${trackEl.scrollWidth - container.clientWidth}`,
                scrub: 0.5,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  setEdges({
                    left: self.progress > 0.01,
                    right: self.progress < 0.99,
                  })
                },
              },
            })
          } else {
            // No overflow, hide fade gradients
            setEdges({ left: false, right: false })
          }
        }, container)
      }
    }

    return () => {
      if (ctx) ctx.revert()
    }
  }, [isDesktop, items.length])

  return (
    <div ref={containerRef} className="w-full pb-16 last:pb-0">
      <Reveal delay={ti * 0.05}>
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-xl sm:text-2xl text-mist">{track.label}</h3>
            <p className="mt-1 text-xs text-mist-dim">{track.blurb}</p>
          </div>
          <span className="font-mono text-[11px] text-mist-faint shrink-0">
            {items.length} projects
          </span>
        </div>
      </Reveal>

      {isDesktop ? (
        <div className="relative overflow-hidden w-full">
          {/* Fade Gradients */}
          <div
            className={`pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-ink-900 to-transparent transition-opacity duration-300 ${
              edges.left ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className={`pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-ink-900 to-transparent transition-opacity duration-300 ${
              edges.right ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Inner horizontal scroll track */}
          <div
            ref={trackRef}
            className="flex gap-5 select-none w-max pb-3"
            style={{ willChange: 'transform' }}
          >
            {items.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      ) : (
        <Reveal delay={ti * 0.05 + 0.06}>
          <ScrollRow>
            {items.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </ScrollRow>
        </Reveal>
      )}
    </div>
  )
}
