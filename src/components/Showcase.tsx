import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'
import { Shot } from './Shot'

const PANELS = [
  {
    name: 'overview',
    title: '概览',
    body: '今日数字、App 排行、24 小时强度热力条，一眼看清今天忙在哪。',
  },
  {
    name: 'timeline',
    title: '时间线',
    body: '每个 App 一条泳道，按分钟回放一整天。超过 2 小时的空白自动压缩，不占版面。',
  },
  {
    name: 'input',
    title: '输入',
    body: '真实键盘布局热力图，40 到 104 多种配列一键切换，看清每根手指的习惯。',
  },
  {
    name: 'insights',
    title: '规律',
    body: '跨周趋势、App 环比涨跌、7×24 作息热力网格，看穿你以为的规律。',
  },
]

export function Showcase() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 只在宽屏且允许动效时接管滚动做横向平移；窄屏/减动效回落为纵向堆叠
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const wrap = wrapRef.current
      const track = trackRef.current
      if (!wrap || !track) return
      const distance = () => track.scrollWidth - wrap.clientWidth

      // 叙事: 纵向滚动驱动界面巡览，四屏依次滑过
      // pin 在距顶部 8% 处，区块保持自然高度，进入时不留空白
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 8%',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 8%',
          end: () => `+=${distance()}`,
          scrub: 1,
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="showcase" className="showcase">
      <div className="showcase-viewport" ref={wrapRef}>
        <div className="container">
          <div className="section-head showcase-head" data-reveal>
            <h2>四个界面，看清一整天</h2>
            <p>从今天到这一周，从按键到作息。</p>
          </div>
        </div>
        <div className="showcase-track" ref={trackRef}>
          {PANELS.map((p) => (
            <div className="showcase-panel" key={p.name}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="showcase-shot">
                <Shot name={p.name} alt={`Snoop ${p.title}界面截图`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="showcase-progress">
        <div className="showcase-progress-bar">
          <div className="showcase-progress-fill" ref={progressRef} />
        </div>
      </div>
    </section>
  )
}
