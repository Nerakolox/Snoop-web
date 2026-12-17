
export interface PlatformAsset {
  url: string
  sha256: string
  version?: string
}

export interface LatestManifest {
  version: string
  notes: string
  platforms: Partial<Record<'windows-x86_64' | 'darwin-x86_64' | 'darwin-aarch64', PlatformAsset>>
}

export const MANIFEST_URL = 'https://snoop.cn-nb1.rains3.com/latest.json'
export const ASSET_BASE = 'https://snoop.cn-nb1.rains3.com/'
export const GITHUB_RELEASES = 'https://github.com/Nerakolox/Snoop/releases'

export function assetUrl(relativePath: string): string {
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    return relativePath
  }
  return ASSET_BASE + relativePath
}

/** 读平台级 version，空/缺失时回落到顶层 version */
export function platformVersion(asset: PlatformAsset, manifest: LatestManifest): string {
  return asset.version && asset.version.length > 0 ? asset.version : manifest.version
}

/** 判断一个平台条目是否真的有可用构建（服务端会给未支持平台返回空 url 占位） */
export function isAssetAvailable(asset: PlatformAsset | undefined): asset is PlatformAsset {
  return !!asset && !!asset.url && asset.url.length > 0
}

export type PlatformKey = 'windows-x86_64' | 'darwin-x86_64' | 'darwin-aarch64'

interface UADataLike {
  platform?: string
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string; platform?: string }>
}

/**
 * 检测当前浏览器所在的平台。返回 platforms 的键。
 * macOS 上 Safari/UA 会把 Apple Silicon 伪装成 Intel（兼容性考虑），
 * 因此有 userAgentData 时优先用它拿真实架构，否则默认按 aarch64（新 Mac 更多）。
 */
export async function detectPlatform(): Promise<PlatformKey | null> {
  if (typeof navigator === 'undefined') return null

  const nav = navigator as Navigator & { userAgentData?: UADataLike }
  const ua = nav.userAgent || ''
  const uaData = nav.userAgentData

  let platform = uaData?.platform || ''
  let arch: string | undefined

  if (uaData?.getHighEntropyValues) {
    try {
      const hints = await uaData.getHighEntropyValues(['architecture', 'platform'])
      arch = hints.architecture
      if (hints.platform) platform = hints.platform
    } catch {
      // ignore
    }
  }

  const isWindows = /Windows/i.test(platform) || /Windows/i.test(ua)
  if (isWindows) return 'windows-x86_64'

  if (/iPad|iPhone|iPod/i.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1)) return null
  const isMac = /macOS|Mac/i.test(platform) || /Mac OS X|Macintosh/i.test(ua)
  if (isMac) {
    if (arch === 'x86') return 'darwin-x86_64'
    // 无法确定架构时默认 Apple Silicon（近几年新 Mac 主流）
    return 'darwin-aarch64'
  }

  return null
}

export async function fetchManifest(signal?: AbortSignal): Promise<LatestManifest> {
  const res = await fetch(MANIFEST_URL, { cache: 'no-store', signal })
  if (!res.ok) throw new Error(`manifest ${res.status}`)
  return (await res.json()) as LatestManifest
}
