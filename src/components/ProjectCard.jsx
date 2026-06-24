import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="row-card card-surface group overflow-hidden flex flex-col shrink-0 w-[280px] sm:w-[320px]"
    >
      <div className={`relative aspect-[4/3] overflow-hidden ${project.video ? 'bg-ink-900' : 'bg-ink-600'}`}>
        {project.video ? (
          <video
            src={project.video}
            poster={project.image}
            controls
            muted
            playsInline
            loop
            preload="metadata"
            className="h-full w-full object-contain"
          />
        ) : (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        )}
        {!project.video && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/0 to-ink-900/0 opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
        )}
        <span className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest2 text-cyan bg-ink-900/80 backdrop-blur-sm rounded-full px-2.5 py-1 border border-cyan/25">
          {project.category}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-base sm:text-lg text-mist leading-snug">{project.name}</h3>
        <p className="mt-2 text-sm text-mist-dim leading-relaxed flex-1">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="font-mono text-[10px] uppercase tracking-wide text-mist-dim/90 border border-mist/15 rounded-full px-2 py-0.5">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-5 pt-4 border-t border-mist/10">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="font-mono text-[11px] uppercase tracking-widest2 text-mist-dim hover:text-cyan transition-colors duration-300"
            >
              Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-mist-dim hover:text-red-400 transition-colors duration-300"
            >
              {project.track === 'uiux' ? (
                'View on Drive →'
              ) : (
                <>
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                  </span>
                  <span className="text-red-500 hover:text-red-400 transition-colors duration-300">Live</span>
                </>
              )}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
