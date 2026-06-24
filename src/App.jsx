import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Experience from './three/Experience'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import ExperienceSection from './sections/Experience'
import Education from './sections/Education'
import Contact from './sections/Contact'
import FloatingChat from './components/FloatingChat'
import Footer from './sections/Footer'
import { useLenis, ScrollTrigger } from './lib/useLenis'
import { scrollState } from './lib/scrollStore'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme')
      return saved === 'light' ? 'light' : 'dark'
    }
    return 'dark'
  })

  useLenis()

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.classList.add('light')
    } else {
      root.classList.remove('light')
    }
    localStorage.setItem('portfolio-theme', theme)
    setTimeout(() => ScrollTrigger.refresh(), 400)
  }, [theme])

  useEffect(() => {
    // Section heights can shift once webfonts / images finish loading,
    // which would throw off the GSAP ScrollTrigger boundaries — so we
    // refresh once everything has settled.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 600)
    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t)
    }
  }, [])

  const handleLoaderComplete = () => {
    scrollState.ready = true
    setLoaded(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <>
      <Loader onComplete={handleLoaderComplete} />
      <CustomCursor />
      <Experience theme={theme} />

      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}
      >
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <ExperienceSection />
          <Education />
          <Contact />
        </main>
        <FloatingChat />
        <Footer />
      </div>
    </>
  )
}
