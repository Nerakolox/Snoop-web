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
} from './lib/download'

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

function DownloadBlock() {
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
      {!hasMac && (
        <p className="dl-alts-note">macOS 版本正在准备中。</p>
      )}
      <p className="dl-alts-note">Linux 暂不支持。</p>
    </div>
  )
}

function FooterVersion() {
  const [v, setV] = useState<string | null>(null)
  useEffect(() => {
    const ac = new AbortController()
    fetchManifest(ac.signal)
      .then((m) => setV(m.version))
      .catch(() => {})
    return () => ac.abort()
  }, [])
  return <span>{v ? `v${v}` : ''}</span>
}

const FEATURES = [
  { icon: '◐', title: '概览', body: '一眼看清今日活跃度、峰值时段、常用应用，不用手工翻日志。' },
  { icon: '⌇', title: '时间线', body: '按分钟粒度回放键鼠活动强度，任何一天都能重新走一遍。' },
  { icon: '⌨', title: '键盘热力图', body: '每个按键的使用频次和分布，看清自己真实的输入习惯。' },
  { icon: '☉', title: '洞察', body: '本地生成的日报周报，把数据翻译成人话，不用自己 SQL。' },
  { icon: '=^..^=', title: '猫的吐槽', body: '一只吉祥物猫，看你干活干得怎么样，冷不丁给你一句评价。' },
  { icon: '☾', title: '深浅主题', body: '跟随系统切换，紫色品牌色一致，字体细节和主 App 对齐。' },
]

const FAQ = [
  {
    q: '会不会拖慢我的电脑？',
    a: (
      <>
        <p>不会。Snoop 后台常驻的采样进程 CPU 占用通常 &lt; 0.5%，内存几十 MB 量级，写盘也是批量小 IO。</p>
        <p>数据聚合和渲染发生在你打开主界面时，关掉窗口就只剩极轻量的采样。</p>
      </>
    ),
  },
  {
    q: '会不会跟游戏或反外挂打架？',
    a: (
      <>
        <p>Windows 端用的是 Raw Input，不是全局键盘钩子 (hook)，行为上和游戏手柄、绘图板这类外设驱动同层，绝大多数反外挂不关心这条路径。</p>
        <p>如果你玩的是特别激进的反外挂环境（如 Vanguard），可以先关闭 Snoop 再启动游戏，稳一点。</p>
      </>
    ),
  },
  {
    q: '数据存哪里？我能删吗？',
    a: (
      <>
        <p>全部本地存储，一份 SQLite 文件：</p>
        <p>Windows：<code>%APPDATA%\org.feedra.snoop\</code></p>
        <p>macOS：<code>~/Library/Application Support/org.feedra.snoop/</code></p>
        <p>直接删掉整个目录就是把 Snoop 记得的东西全部忘掉，没有云端副本。</p>
      </>
    ),
  },
  {
    q: 'Windows 首次运行 SmartScreen 拦了怎么办？',
    a: (
      <>
        <p>点「更多信息」→「仍要运行」。Snoop 是新签名的独立开发者应用，需要一定安装量后 SmartScreen 的信任评分才会自动放行。</p>
        <p>如果不放心，可以核对安装包的 SHA256 是否和本页展示的一致。</p>
      </>
    ),
  },
  {
    q: '支持 macOS 吗？',
    a: (
      <>
        <p>目前只支持 Windows。macOS 版本正在准备中，尚未提供下载。</p>
        <p>发布时会同步更新本页面，届时首次打开需在「系统设置 → 隐私与安全性」授权辅助功能。</p>
      </>
    ),
  },
  {
    q: '能不能云同步 / 多设备合并？',
    a: <p>不能，目前也没打算做。Snoop 定位是完全本地的个人工具，多设备各自独立记录，避免任何形式的数据外发。</p>,
  },
  {
    q: '支持 Linux 吗？',
    a: <p>暂不支持。Wayland 下拿全局输入需要特殊授权路径，X11 与桌面环境差异较大，短期内不打算投入维护。</p>,
  },
]

function App() {
  return (
    <div className="page">
      <header className="nav">
        <div className="container nav-inner">
          <a className="nav-brand" href="#top">
            <img src="/icon.svg" alt="" />
            Snoop
          </a>
          <nav className="nav-links">
            <a href="#features">功能</a>
            <a href="#privacy">隐私</a>
            <a href="#faq">常见问题</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <div className="hero-inner">
              <img src="/icon.svg" className="hero-icon" alt="Snoop" />
              <h1>盯着你的每一次敲击</h1>
              <p className="hero-sub">
                本地运行的键鼠活动记录桌面工具。只统计频次，不记录内容。
                帮你看清一整天到底忙在哪里。
              </p>
              <DownloadBlock />
            </div>
          </div>
        </section>

        <section id="features">
          <div className="container">
            <div className="section-head">
              <h2>它能帮你做什么</h2>
              <p>六件事，都在本地完成。</p>
            </div>
            <div className="features">
              {FEATURES.map((f) => (
                <div key={f.title} className="card">
                  <div className="card-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="privacy" className="privacy">
          <div className="container">
            <div className="section-head">
              <h2>关于隐私</h2>
              <p>一条红线，白纸黑字。</p>
            </div>
            <div className="privacy-box">
              <p className="privacy-headline">
                Snoop <b>只记录频次</b>，从不记录内容。
              </p>
              <ul>
                <li>不记录你按下的具体按键（例如密码、聊天内容、代码）</li>
                <li>不记录鼠标的具体位置轨迹，只统计点击次数与活跃时段</li>
                <li>不截屏，不录像，不监听麦克风或摄像头</li>
                <li>不上传任何数据到云端，不发送任何遥测</li>
                <li>不接入第三方分析、广告或 SDK</li>
                <li>不读取剪贴板、通知或浏览记录</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="container">
            <div className="section-head">
              <h2>常见问题</h2>
              <p>下载前你可能想问的。</p>
            </div>
            <div className="faq-list">
              {FAQ.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <div className="faq-body">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <img src="/cat.png" className="cat-decor" alt="" aria-hidden="true" />

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 Feedra · Snoop</span>
          <span>
            <a href="https://github.com/nerakolo/snoop" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            {' · '}
            <FooterVersion />
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App
