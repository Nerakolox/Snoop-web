import { useEffect, useState } from 'react'
import {
  fetchManifest,
  assetUrl,
  platformVersion,
  detectPlatform,
  isAssetAvailable,
  GITHUB_RELEASES,
  type LatestManifest,
  type PlatformKey,
} from '../lib/download'

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; manifest: LatestManifest; detected: PlatformKey | null }
  | { status: 'error' }

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  )
}

export function DownloadBlock() {
  const [state, setState] = useState<LoadState>({ status: 'loading' })

  useEffect(() => {
    const ac = new AbortController()
    Promise.all([fetchManifest(ac.signal), detectPlatform()])
      .then(([m, detected]) => {
        if (ac.signal.aborted) return
        setState({ status: 'ready', manifest: m, detected })
      })
      .catch((err) => {
        if ((err as Error).name === 'AbortError') return
        setState({ status: 'error' })
      })
    return () => ac.abort()
  }, [])

  if (state.status === 'loading') {
    return (
      <div className="dl">
        <button className="dl-primary" disabled>
          <DownloadIcon />
          载入中…
        </button>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="dl">
        <button className="dl-primary" disabled>
          <DownloadIcon />
          下载信息暂时不可用
        </button>
        <p className="dl-alts-note">
          可
          <a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer">
            前往 GitHub Releases
          </a>
          手动下载。
        </p>
      </div>
    )
  }

  const { manifest, detected } = state

  const PLATFORM_LABELS: Record<PlatformKey, string> = {
    'windows-x86_64': 'Windows',
    'darwin-aarch64': 'macOS (Apple Silicon)',
    'darwin-x86_64': 'macOS (Intel)',
  }

  const availableKeys = (Object.keys(PLATFORM_LABELS) as PlatformKey[]).filter((k) =>
    isAssetAvailable(manifest.platforms[k]),
  )

  if (availableKeys.length === 0) {
    return (
      <div className="dl">
        <button className="dl-primary" disabled>
          <DownloadIcon />
          暂无可用构建
        </button>
      </div>
    )
  }

  // 优先用检测到的平台；否则按 Windows → macOS ARM → macOS Intel 顺序回落
  const fallbackOrder: PlatformKey[] = ['windows-x86_64', 'darwin-aarch64', 'darwin-x86_64']
  const primaryKey: PlatformKey =
    (detected && isAssetAvailable(manifest.platforms[detected]) ? detected : null) ??
    fallbackOrder.find((k) => isAssetAvailable(manifest.platforms[k]))!

  const primaryAsset = manifest.platforms[primaryKey]!
  const primaryUrl = assetUrl(primaryAsset.url)
  const displayVersion = platformVersion(primaryAsset, manifest)
  const primaryLabel = PLATFORM_LABELS[primaryKey]

  const altLinks = availableKeys
    .filter((k) => k !== primaryKey)
    .map((k) => {
      const a = manifest.platforms[k]!
      return {
        key: k,
        label: PLATFORM_LABELS[k],
        url: assetUrl(a.url),
        version: platformVersion(a, manifest),
      }
    })

  const hasMac =
    isAssetAvailable(manifest.platforms['darwin-aarch64']) ||
    isAssetAvailable(manifest.platforms['darwin-x86_64'])

  return (
    <div className="dl">
      <a
        className="dl-primary"
        href={primaryUrl}
        aria-label={`下载 Snoop ${displayVersion} for ${primaryLabel}`}
      >
        <DownloadIcon />
        下载 · {primaryLabel}
      </a>
      <div className="dl-meta">
        <span>v{displayVersion}</span>
        <span>{primaryAsset.url}</span>
      </div>
      {altLinks.length > 0 && (
        <p className="dl-alts-note">
          其他平台：
          {altLinks.map((link, i) => (
            <span key={link.key}>
              {i > 0 && ' · '}
              <a href={link.url}>
                {link.label} (v{link.version})
              </a>
            </span>
          ))}
        </p>
      )}
      {!hasMac && <p className="dl-alts-note">macOS 版本正在准备中。</p>}
      <p className="dl-alts-note">Linux 暂不支持。</p>
    </div>
  )
}
