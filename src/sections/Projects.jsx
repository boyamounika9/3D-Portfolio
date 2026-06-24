import Reveal from '../components/Reveal'
import SectionLabel from '../components/SectionLabel'
import ProjectTrack from '../components/ProjectTrack'
import { useSectionStage } from '../lib/useSectionStage'
import { projects, tracks } from '../data/portfolio'

export default function Projects() {
  const ref = useSectionStage(3)

  return (
    <section id="projects" ref={ref} className="relative section-shell">
      <Reveal>
        <SectionLabel index={3} title="Projects" />
      </Reveal>

      <Reveal delay={0.05}>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-mist text-balance max-w-2xl">
          A selection of things I&rsquo;ve designed, broken, and shipped.
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-4 max-w-xl text-sm text-mist-dim leading-relaxed">
          Grouped by how deep the build goes — scroll down normally to browse each category, or drag to explore.
        </p>
      </Reveal>

      <div className="mt-14">
        {tracks.map((track, ti) => {
          const items = projects.filter((p) => p.track === track.id)
          if (items.length === 0) return null
          return (
            <ProjectTrack
              key={track.id}
              track={track}
              items={items}
              ti={ti}
            />
          )
        })}
      </div>
    </section>
  )
}

