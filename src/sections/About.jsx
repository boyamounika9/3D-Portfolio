import Reveal from '../components/Reveal'
import SectionLabel from '../components/SectionLabel'
import { useSectionStage } from '../lib/useSectionStage'
import { about, stats } from '../data/portfolio'

export default function About() {
  const ref = useSectionStage(1)

  return (
    <section id="about" ref={ref} className="relative section-shell flex items-center min-h-screen">
      <div className="content-col relative z-10">
        <Reveal>
          <SectionLabel index={1} title="About" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-mist text-balance">
            {about.heading}
          </h2>
        </Reveal>

        <div className="mt-8 space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="text-mist-dim leading-relaxed text-balance">{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.35}>
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-mist/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl sm:text-3xl text-cyan">{s.value}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-mist-dim">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="stage-col" aria-hidden="true" />
    </section>
  )
}
