import type { ReactNode } from 'react'

const FAQ: { q: string; a: ReactNode }[] = [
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
        <p>支持。Apple Silicon（M 系列芯片）版本已提供下载，Intel 机型暂不支持。</p>
        <p>首次打开需在「系统设置 → 隐私与安全性 → 辅助功能」里给 Snoop 打勾（用于全局键鼠监听）。Gatekeeper 首次会拦一下，右键 → 打开即可。</p>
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

export function Faq() {
  return (
    <section id="faq">
      <div className="container">
        <div className="section-head" data-reveal>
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
  )
}
