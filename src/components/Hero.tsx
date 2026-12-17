import { useLanguage } from '../i18n'
import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, PawPrint, Sparkle } from '@phosphor-icons/react'
import { gsap } from '../lib/motion'
import { GITHUB_RELEASES } from '../lib/download'
import type { Release } from '../lib/useRelease'
import { Cat } from './Cat'
import { DownloadBlock } from './Download'
import { QqGroup } from './QqGroup'
import './Hero.css'

interface HeroProps {
  release: Release
  dark: boolean
  toggleTheme: (origin: HTMLElement) => void
}

export function Hero({ release, dark, toggleTheme }: HeroProps) {
  const { copy } = useLanguage()
  const hero = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro.from('.headline-line > span', { yPercent: 100, rotate: 2, duration: .86, stagger: .085, clearProps: 'transform' })
        .from('.release,.hero-copy p,.hero-actions', { y: 12, opacity: 0, duration: .7, stagger: .12, clearProps: 'transform,opacity' }, .08)
        .from('.cat-stage', { y: 32, opacity: 0, duration: .84, clearProps: 'transform,opacity' }, 0)
        .from('.nod', { y: 36, rotation: -7, duration: 1, ease: 'back.out(1.8)', clearProps: 'transform' }, .12)
      const landscape = gsap.timeline({
        scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: .55 },
        defaults: { ease: 'none' },
      })
      landscape.to('.clouds', { yPercent: 26, xPercent: 4 }, 0)
        .to('.horizon', { yPercent: 16 }, 0)
        .to('.sunlight', { yPercent: 96 }, 0)
        .to('.sparkles', { yPercent: 9 }, 0)
    }, hero)
    return () => media.revert()
  }, [])

  return (
    <section id="intro" className="hero" ref={hero}>
      <div className="scenery">
        <button className="sunlight" onClick={event => toggleTheme(event.currentTarget)}
          aria-label={dark ? copy.day : copy.night}>
          <span className="sun" />
        </button>
        <div className="clouds" />
        <div className="horizon" />
        <div className="sparkles" aria-hidden="true">
          {[23, 12, 17, 28, 13, 15, 23, 11].map((size, index) =>
            <Sparkle key={index} weight="fill" size={size} />)}
          <span className="starlight" />
        </div>
      </div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <a className="release" href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer">
            <PawPrint size={17} weight="fill" />
            {release.version ? copy.release.replace('{version}', release.version) : copy.free}
            <ArrowUpRight size={14} weight="bold" />
          </a>
          <h1><span className="headline-line"><span>{copy.headline}</span></span>
            <em className="headline-line"><span>{copy.emphasis}</span></em>
          </h1>
          <p>{copy.intro}{copy.secondLine && <><br />{copy.secondLine}</>}</p>
          <div className="hero-actions">
            <DownloadBlock release={release} />
            <QqGroup />
          </div>
        </div>
        <div className="desk-layer"><Cat /></div>
      </div>
      <div aria-hidden="true" className="hero-foot" />
    </section>
  )
}
