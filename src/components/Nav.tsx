import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, GithubLogo, Moon, Sun } from '@phosphor-icons/react'

import { useLanguage } from '../i18n'
import { LanguagePicker } from './LanguagePicker'

const links = ['showcase', 'features', 'privacy', 'faq'] as const

export function Nav({ dark, toggleTheme }: { dark: boolean; toggleTheme: (origin: HTMLElement) => void }) {
  const [open, setOpen] = useState(false)
  const { copy } = useLanguage()
  const [active, setActive] = useState('')
  const ref = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const header = ref.current!
    const pin = new IntersectionObserver(([entry]) => {
      header.classList.toggle('is-scrolled', !entry.isIntersecting)
    })
    pin.observe(document.getElementById('nav-sentinel')!)
    const targets = links.map(id => document.getElementById(id)!)
    const footer = document.querySelector('footer')!
    const sections = new IntersectionObserver(() => {
      const current = targets.filter(section => section.getBoundingClientRect().top < innerHeight * .35).at(-1)
      setActive(footer.getBoundingClientRect().bottom <= innerHeight + 1 ? 'faq' : current?.id ?? '')
    }, { rootMargin: '0px 0px -66% 0px' })
    for (const target of targets) sections.observe(target)
    const bottom = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio === 1) setActive('faq')
    }, { threshold: 1 })
    bottom.observe(footer)
    const desktop = matchMedia('(min-width: 801px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    return () => {
      pin.disconnect()
      sections.disconnect()
      bottom.disconnect()
      desktop.removeEventListener('change', close)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    ref.current?.querySelector<HTMLAnchorElement>('.nav-links a')?.focus({ preventScroll: true })
    const close = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header className="nav" ref={ref} data-open={open}>
      <div className="container nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img src="/icon.svg" width="39" height="39" alt="" />Snoop
        </a>
        <nav id="links" className="nav-links" aria-label={copy.navigation} data-open={open}>
          <span className="nav-cursor" aria-hidden="true"
            style={{ opacity: active ? 1 : 0, transform: `translateX(${Math.max(0, links.findIndex(id => id === active)) * 100}%)` }} />
          {links.map((id, index) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              style={{ animationDelay: index * 45 + 'ms' }}
              aria-current={active === id ? 'location' : undefined}>{copy[id]}<ArrowUpRight size={20} /></a>
          ))}
        </nav>
        <div className="nav-actions">
          <LanguagePicker onOpen={() => setOpen(false)} />
          <button className="icon-btn theme" onClick={event => toggleTheme(event.currentTarget)} aria-label={dark ? copy.light : copy.dark}>
            <Sun size={22} /><Moon size={21} />
          </button>
          <a className="github" href="https://github.com/Nerakolox/Snoop" target="_blank" rel="noopener noreferrer" aria-label={copy.repo}>
            <GithubLogo size={21} weight="fill" /><span>GitHub</span><ArrowUpRight weight="bold" size={15} />
          </a>
          <button ref={toggle} className="icon-btn mobile-menu" aria-label={open ? copy.closeMenu : copy.openMenu} aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
