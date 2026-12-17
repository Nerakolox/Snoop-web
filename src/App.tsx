import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { gsap, prefersReducedMotion } from './lib/motion'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Showcase } from './components/Showcase'
import { Features } from './components/Features'
import { Privacy } from './components/Privacy'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { useRelease } from './lib/useRelease'
import { LanguageContext, useLanguageSettings } from './i18n'

function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const release = useRelease()
  const language = useLanguageSettings()

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target && !window.scrollY) target.scrollIntoView({ behavior: 'instant' })
  }, [])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element.children, {
          opacity: .67, y: 25, duration: .95, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: element, start: 'top 97%', once: true },
        })
      })
    })
    return () => media.revert()
  }, [])

  function applyTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('snoop-theme', theme) } catch {}
    setDark(!dark)
  }

  function toggleTheme(origin: HTMLElement) {
    if (!document.startViewTransition || prefersReducedMotion()) return applyTheme()
    const button = origin.getBoundingClientRect()
    const center = `${button.left + button.width / 2}px ${button.top + button.height / 2}px`
    const transition = document.startViewTransition(() => flushSync(applyTheme))
    transition.ready.then(() => {
      document.documentElement.animate({
        clipPath: [`circle(0 at ${center})`, `circle(145vmax at ${center})`],
      }, { duration: 820, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' })
    }).catch(() => {})
  }

  return (
    <LanguageContext.Provider value={language}>
      <a className="skip" href="#showcase">{language.copy.skip}</a>
      <span id="nav-sentinel" aria-hidden="true" />
      <Nav dark={dark} toggleTheme={toggleTheme} />
      <main id="top">
        <Hero release={release} dark={dark} toggleTheme={toggleTheme} />
        <Showcase dark={dark} />
        <Features dark={dark} />
        <Privacy dark={dark} />
        <Faq />
      </main>
      <Footer release={release} />
    </LanguageContext.Provider>
  )
}

export default App
