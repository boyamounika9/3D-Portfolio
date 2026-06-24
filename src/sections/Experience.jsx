import Reveal from '../components/Reveal'
import SectionLabel from '../components/SectionLabel'
import { useSectionStage } from '../lib/useSectionStage'
import { experience } from '../data/portfolio'

export default function Experience() {
  const ref = useSectionStage(4)

  return (
    <section id="experience" ref={ref} className="relative section-shell flex items-center min-h-screen">
      <div className="content-col relative z-10">
        <Reveal>
          <SectionLabel index={4} title="Experience" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-mist text-balance">
            On-the-job, where the bugs are real.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-10">
          {experience.map((e, i) => (
            <Reveal key={e.org} delay={0.1 + i * 0.08}>
              <div className="relative pl-7 border-l border-mist/15">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_12px_rgba(34,211,238,0.7)]" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl text-mist">{e.role}</h3>
                  <span className="font-mono text-xs text-mist-faint">{e.period}</span>
                </div>
                <div className="mt-1 font-mono text-xs uppercase tracking-wide text-violet-soft/80">
                  {e.org}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {e.points.map((pt, j) => (
                    <li key={j} className="text-sm text-mist-dim leading-relaxed flex gap-3">
                      <span className="text-cyan/70 mt-0.5">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="stage-col" aria-hidden="true" />
    </section>
  )
}
