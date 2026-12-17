import { useLanguage } from '../i18n'
import { ArrowUp } from '@phosphor-icons/react'
import { GITHUB_RELEASES } from '../lib/download'
import type { Release } from '../lib/useRelease'

export function Footer({ release }: { release: Release }) {
  const { copy } = useLanguage()
  return (
    <footer>
      <div className="container footer-inner">
        <span><img src="/icon.svg" width="33" height="33" alt="Snoop" />© 2026 <a href="https://www.duskbit.dev/" target="_blank" rel="noopener noreferrer">Duskbit</a></span>
        <div>
          {release.installers.map(({ label, url, architecture }) => (
            <a key={url} href={url} title={architecture}>{copy.getPlatform.replace('{platform}', architecture === 'Intel' ? label + ' Intel' : label)}</a>
          ))}
          <a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer">GitHub Releases</a>
        </div>
        <a href="#top" className="icon-btn" aria-label={copy.back}><ArrowUp size={21} /></a>
      </div>
    </footer>
  )
}
