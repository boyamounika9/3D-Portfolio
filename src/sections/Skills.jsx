import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionLabel from '../components/SectionLabel'
import TiltCard from '../components/TiltCard'
import { useSectionStage } from '../lib/useSectionStage'
import { skills } from '../data/portfolio'

const ICONS = {
  Frontend: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M9 18L3 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 6L21 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Backend: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="7" cy="7" r="1" fill="currentColor" />
      <circle cx="7" cy="17" r="1" fill="currentColor" />
    </svg>
  ),
  Database: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="5.5" rx="8" ry="3" stroke="currentColor" strokeWidth="2" />
      <path d="M4 5.5V18.5C4 20.16 7.58 21.5 12 21.5C16.42 21.5 20 20.16 20 18.5V5.5" stroke="currentColor" strokeWidth="2" />
      <path d="M4 12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  Tooling: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.83 2.83-2-2L14.7 6.3z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
}

const GLOW = {
  Frontend: '139,92,246',
  Backend: '34,211,238',
  Database: '236,72,153',
  Tooling: '167,139,250',
}

const chipContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
}
const chipItem = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
}

export default function Skills() {
  const ref = useSectionStage(2)

  return (
    <section id="skills" ref={ref} className="relative section-shell flex items-center min-h-screen">
      <div className="content-col relative z-10 w-full lg:max-w-[56%]">
        <Reveal>
          <SectionLabel index={2} title="Skills" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-mist text-balance">
            Tools I reach for, sorted by where they live in the stack.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {skills.map((group, gi) => (
            <Reveal key={group.group} delay={0.08 + gi * 0.07} y={22}>
              <TiltCard glow={GLOW[group.group] || '139,92,246'} className="p-6 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border"
                    style={{
                      color: `rgb(${GLOW[group.group]})`,
                      borderColor: `rgba(${GLOW[group.group]},0.4)`,
                      background: `rgba(${GLOW[group.group]},0.08)`,
                    }}
                  >
                    {ICONS[group.group]}
                  </span>
                  <div>
                    <h3 className="font-display text-base text-mist">{group.group}</h3>
                    <p className="font-mono text-[10px] uppercase tracking-wide text-mist-faint">
                      {group.items.length} tools
                    </p>
                  </div>
                </div>

                <motion.div
                  variants={chipContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-10% 0px' }}
                  className="flex flex-wrap gap-2"
                >
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      variants={chipItem}
                      className="inline-flex items-center gap-1.5 rounded-full border border-mist/15 bg-ink-800/60 px-3 py-1.5 font-mono text-[11px] text-mist/90 transition-colors duration-300 hover:border-current"
                      style={{ color: undefined }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: `rgb(${GLOW[group.group]})` }}
                      />
                      {item}
                    </motion.span>
                  ))}
                </motion.div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="stage-col" aria-hidden="true" />
    </section>
  )
}
