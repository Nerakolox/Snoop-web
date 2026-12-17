import { useLanguage } from '../i18n'
import { useEffect, useRef, useState } from 'react'
import { AppleLogo, ArrowUpRight, CaretDown, DownloadSimple, WindowsLogo } from '@phosphor-icons/react'
import { GITHUB_RELEASES } from '../lib/download'
import type { Release } from '../lib/useRelease'

export function DownloadBlock({ release }: { release: Release }) {
  const { copy } = useLanguage()
  const [open, setOpen] = useState(false)
  const [above, setAbove] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const { installers, status } = release
  const [primary] = installers

  useEffect(() => {
    if (!open) return
    const outside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  if (!primary) {
    const hint = status === 'loading' ? copy.loading : copy.unavailable
    return (
      <a href={GITHUB_RELEASES} className="dl fallback" title={hint} aria-description={hint} target="_blank" rel="noopener noreferrer">
        <DownloadSimple size={22} weight="bold" />{copy.getSnoop}<ArrowUpRight size={17} weight="bold" />
      </a>
    )
  }

  const Logo = primary.label === 'macOS' ? AppleLogo : WindowsLogo
  return (
    <div className="dl" ref={ref}>
      <a href={primary.url} className="dl-primary" aria-label={`${copy.getSnoop} ${primary.version} · ${primary.label} ${primary.architecture}`}>
        <Logo size={22} weight="fill" />{copy.getPlatform.replace('{platform}', primary.label)}
      </a>
      <button type="button" ref={trigger} className="platforms" aria-label={copy.choosePlatform} aria-expanded={open}
        onClick={event => {
          const bounds = event.currentTarget.getBoundingClientRect()
          const required = installers.length * 48 + 86
          setAbove(innerHeight - bounds.bottom < required && bounds.top > required + 72)
          setOpen(!open)
        }}>
        <CaretDown size={16} weight="bold" />
      </button>
      {open && (
        <div className="dl-menu" data-above={above} onClick={() => setOpen(false)}>
          {installers.map(({ url, label, architecture, version }) => {
            const Icon = label === 'macOS' ? AppleLogo : WindowsLogo
            return (
              <a key={url} href={url}>
                <Icon weight="fill" size={21} />
                <span>{label} <small>{architecture}</small></span>
                <small>v{version}</small>
              </a>
            )
          })}
          <a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer">
            {copy.releases} <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </div>
  )
}
