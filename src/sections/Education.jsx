import Reveal from '../components/Reveal'
import SectionLabel from '../components/SectionLabel'
import { useSectionStage } from '../lib/useSectionStage'
import { education } from '../data/portfolio'

export default function Education() {
  const ref = useSectionStage(5)

  return (
    <section id="education" ref={ref} className="relative section-shell flex items-center min-h-screen">
      <div className="content-col relative z-10">
        <Reveal>
          <SectionLabel index={5} title="Education" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-mist text-balance">
            The classrooms that got me here.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-8">
          {education.map((ed, i) => (
            <Reveal key={ed.degree} delay={0.1 + i * 0.08}>
              <div className="relative pl-7 border-l border-mist/15">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet shadow-[0_0_12px_rgba(139,92,246,0.7)]" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg text-mist">{ed.degree}</h3>
                  <span className="font-mono text-xs text-mist-faint">{ed.period}</span>
                </div>
                <div className="mt-1 text-sm text-mist-dim">{ed.school}</div>
                <div className="mt-2 font-mono text-xs uppercase tracking-wide text-cyan/80">{ed.detail}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="stage-col" aria-hidden="true" />
    </section>
  )
}
