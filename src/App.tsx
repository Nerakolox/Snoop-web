import { useEffect } from 'react'
import { gsap, prefersReducedMotion } from './lib/motion'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Showcase } from './components/Showcase'
import { Features } from './components/Features'
import { Privacy } from './components/Privacy'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Cat } from './components/Cat'

function App() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    // 入场揭示: 各内容块进入视口时浮出，建立阅读节奏
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div className="page">
      <span id="nav-sentinel" aria-hidden="true" />
      <Nav />
      <main id="top">
        <Hero />
        <Showcase />
        <Features />
        <Privacy />
        <Faq />
      </main>
      <Cat />
      <Footer />
    </div>
  )
}

export default App
