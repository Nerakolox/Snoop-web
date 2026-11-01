import { useEffect, useState } from 'react'
import { fetchManifest, isAssetAvailable, platformVersion, type PlatformKey } from '../lib/download'

/** 与 hero 下载块一致：优先读平台级 version，回落到顶层 version */
function FooterVersion() {
  const [v, setV] = useState<string | null>(null)
  useEffect(() => {
    const ac = new AbortController()
    fetchManifest(ac.signal)
      .then((m) => {
        const order: PlatformKey[] = ['windows-x86_64', 'darwin-aarch64', 'darwin-x86_64']
        const asset = order.map((k) => m.platforms[k]).find(isAssetAvailable)
        setV(asset ? platformVersion(asset, m) : m.version)
      })
      .catch(() => {})
    return () => ac.abort()
  }, [])
  return <span>{v ? `v${v}` : ''}</span>
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © 2026{' '}
          <a href="https://www.duskbit.dev/" target="_blank" rel="noopener noreferrer">
            Duskbit
          </a>{' '}
          · Snoop
        </span>
        <span>
          <a href="https://github.com/Nerakolox/Snoop" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {' · '}
          <FooterVersion />
        </span>
      </div>
    </footer>
  )
}
