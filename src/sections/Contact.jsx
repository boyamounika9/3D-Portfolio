import { useState } from 'react'
import Reveal from '../components/Reveal'
import SectionLabel from '../components/SectionLabel'
import { useSectionStage } from '../lib/useSectionStage'
import { profile } from '../data/portfolio'

function CopyField({ label, value, href }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // clipboard not available — ignore silently
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-mist/10">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest2 text-mist-faint">{label}</div>
        <a href={href} className="mt-1 block font-display text-lg sm:text-xl text-mist hover:text-cyan transition-colors duration-300">
          {value}
        </a>
      </div>
      <button
        onClick={copy}
        data-cursor="hover"
        className="font-mono text-[10px] uppercase tracking-widest2 text-mist-dim border border-mist/15 rounded-full px-3.5 py-2 hover:border-cyan/60 hover:text-cyan transition-colors duration-300 shrink-0"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}

export default function Contact() {
  const ref = useSectionStage(6)

  return (
    <section id="contact" ref={ref} className="relative section-shell flex items-center min-h-screen">
      <div className="content-col relative z-10">
        <Reveal>
          <SectionLabel index={6} title="Contact" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] leading-[1.1] text-mist text-balance">
            Got a build in mind?
            <br />
            <span className="heading-gradient">Let&rsquo;s talk it through.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-md text-mist-dim leading-relaxed text-balance">
            I&rsquo;m wrapping up my degree and looking for full-stack or frontend roles where
            design and engineering meet. Reach out — I reply quickly.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-10">
            <CopyField label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <CopyField label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, '')}`} />
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/Boya_Mounika_Resume.pdf"
              download="Boya_Mounika_Resume.pdf"
              data-cursor="hover"
              className="btn-primary inline-flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="btn-ghost"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="btn-ghost"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-10 font-mono text-xs text-mist-faint">{profile.location}</p>
        </Reveal>
      </div>

      <div className="stage-col" aria-hidden="true" />
    </section>
  )
}
