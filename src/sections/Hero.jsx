import { motion } from 'framer-motion'
import { useSectionStage } from '../lib/useSectionStage'
import { scrollToTarget } from '../lib/useLenis'
import { profile } from '../data/portfolio'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const ref = useSectionStage(0)

  return (
    <section id="hero" ref={ref} className="relative min-h-[100svh] flex items-center section-shell !pt-32">
      <div className="absolute inset-0 bg-aurora pointer-events-none" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="content-col relative z-10"
      >
        <motion.p variants={item} className="eyebrow mb-6">
          {profile.role}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-[13vw] sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-mist text-balance"
        >
          Hi, I&rsquo;m <span className="heading-gradient">Boya</span>
          <br />
          Mounika
        </motion.h1>

        <motion.p variants={item} className="mt-7 max-w-md text-base sm:text-lg text-mist-dim leading-relaxed text-balance">
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <button
            data-cursor="hover"
            onClick={() => scrollToTarget('#projects')}
            className="btn-primary"
          >
            View Projects
          </button>
          <a
            href="/Boya_Mounika_Resume.pdf"
            download="Boya_Mounika_Resume.pdf"
            data-cursor="hover"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-cyan">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Resume
          </a>
          <button
            data-cursor="hover"
            onClick={() => scrollToTarget('#contact')}
            className="btn-ghost"
          >
            Get in Touch
          </button>
        </motion.div>

        <motion.div variants={item} className="mt-14 flex items-center gap-5">
          {[
            { label: 'GitHub', href: profile.github },
            { label: 'LinkedIn', href: profile.linkedin },
            { label: 'Email', href: `mailto:${profile.email}` },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              data-cursor="hover"
              className="font-mono text-[11px] uppercase tracking-widest2 text-mist-dim border-b border-transparent hover:border-cyan hover:text-cyan transition-colors duration-300 pb-0.5"
            >
              {s.label}
            </a>
          ))}
        </motion.div>
      </motion.div>

      <div className="stage-col" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-6 sm:left-10 lg:left-20 flex items-center gap-3"
      >
        <span className="h-10 w-px bg-gradient-to-b from-mist/40 to-transparent" />
        <span className="font-mono text-[10px] uppercase tracking-widest2 text-mist-dim">Scroll</span>
      </motion.div>
    </section>
  )
}
