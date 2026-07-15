
export interface PlatformAsset {
  url: string
  sha256: string
}

export interface LatestManifest {
  version: string
  notes: string
  platforms: Partial<Record<'windows-x86_64' | 'darwin-x86_64' | 'darwin-aarch64', PlatformAsset>>
}

export const MANIFEST_URL = 'https://snoop.cn-nb1.rains3.com/latest.json'
export const ASSET_BASE = 'https://snoop.cn-nb1.rains3.com/'
export const GITHUB_RELEASES = 'https://github.com/nerakolo/snoop/releases'

export function assetUrl(relativePath: string): string {
  return ASSET_BASE + relativePath
}

export async function fetchManifest(signal?: AbortSignal): Promise<LatestManifest> {
  const res = await fetch(MANIFEST_URL, { cache: 'no-store', signal })
  if (!res.ok) throw new Error(`manifest ${res.status}`)
  return (await res.json()) as LatestManifest
}
