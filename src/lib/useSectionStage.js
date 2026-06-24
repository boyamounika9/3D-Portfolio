import { useEffect, useRef } from 'react'
import { ScrollTrigger } from './useLenis'
import { scrollState } from './scrollStore'

export function useSectionStage(index) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return undefined

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => {
        scrollState.activeIndex = index
      },
      onEnterBack: () => {
        scrollState.activeIndex = index
      },
      onUpdate: (self) => {
        if (scrollState.activeIndex === index) {
          scrollState.sectionProgress = self.progress
        }
      },
    })

    return () => trigger.kill()
  }, [index])

  return ref
}
