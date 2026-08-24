const RULES = [
  '不记录你按下的具体按键（例如密码、聊天内容、代码）',
  '不记录鼠标的具体位置轨迹，只统计点击次数与活跃时段',
  '不截屏，不录像，不监听麦克风或摄像头',
  '不上传任何数据到云端，不发送任何遥测',
  '不接入第三方分析、广告或 SDK',
  '不读取剪贴板、通知或浏览记录',
]

export function Privacy() {
  return (
    <section id="privacy" className="privacy">
      <div className="container">
        <p className="privacy-statement" data-reveal>
          Snoop <b>只记录频次</b>，从不记录内容。
        </p>
        <ul className="privacy-list">
          {RULES.map((r) => (
            <li key={r} data-reveal>
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
