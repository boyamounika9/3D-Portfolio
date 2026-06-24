import { profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-mist/10 px-6 sm:px-10 lg:px-20 py-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-[11px] text-mist-faint">
          © {year} {profile.name}. Built from scratch.
        </span>
        <div className="flex items-center gap-6">
          <a
            href="/Boya_Mounika_Resume.pdf"
            download="Boya_Mounika_Resume.pdf"
            data-cursor="hover"
            className="font-mono text-[11px] uppercase tracking-widest2 text-mist-dim hover:text-cyan transition-colors duration-300"
          >
            Resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            className="font-mono text-[11px] uppercase tracking-widest2 text-mist-dim hover:text-cyan transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            className="font-mono text-[11px] uppercase tracking-widest2 text-mist-dim hover:text-cyan transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            data-cursor="hover"
            className="font-mono text-[11px] uppercase tracking-widest2 text-mist-dim hover:text-cyan transition-colors duration-300"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
