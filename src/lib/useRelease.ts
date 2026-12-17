import { useEffect, useState } from 'react'
import { assetUrl, detectPlatform, fetchManifest, isAssetAvailable, platformVersion } from './download'

const platforms = [
  { id: 'windows-x86_64', label: 'Windows', architecture: 'x64' },
  { id: 'darwin-aarch64', label: 'macOS', architecture: 'Apple Silicon' },
  { id: 'darwin-x86_64', label: 'macOS', architecture: 'Intel' },
] as const

export type Installer = {
  label: string
  architecture: string
  version: string
  url: string
}

export interface Release {
  installers: Installer[]
  version?: string
  status: 'loading' | 'ready' | 'error'
}

export function useRelease(): Release {
  const [release, setRelease] = useState<Release>({ status: 'loading', installers: [] })

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => {
      controller.abort()
      setRelease({ status: 'error', installers: [] })
    }, 6500)
    Promise.all([fetchManifest(controller.signal), detectPlatform()])
      .then(([manifest, detected]) => {
        if (controller.signal.aborted) return
        const installers: Installer[] = []
        for (const { id, label, architecture } of platforms) {
          const asset = manifest.platforms[id]
          if (!isAssetAvailable(asset)) continue
          const installer = { label, architecture, url: assetUrl(asset.url), version: platformVersion(asset, manifest) }
          if (id === detected) installers.unshift(installer)
          else installers.push(installer)
        }
        setRelease({ installers, version: manifest.version, status: 'ready' })
      })
      .catch(() => {
        if (!controller.signal.aborted) setRelease({ status: 'error', installers: [] })
      })
      .finally(() => window.clearTimeout(timeout))
    return () => { window.clearTimeout(timeout); controller.abort() }
  }, [])

  return release
}
