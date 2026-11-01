import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { DownloadBlock } from './Download'
import { QqGroup } from './QqGroup'
import { Shot } from './Shot'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    const ctx = gsap.context(() => {
      // 入场: 建立信息层级，先文案后视觉
      gsap.from('.hero-copy > *', {
        opacity: 0,
        y: 26,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
      })
      gsap.from('.hero-visual', {
        opacity: 0,
        y: 40,
        rotate: 3.5,
        duration: 1.1,
        delay: 0.25,
        ease: 'power3.out',
      })
      // 视差: 截图随滚动轻微上浮，给首屏一点纵深
      gsap.to('.hero-shot', {
        yPercent: -7,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" ref={ref}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>盯着你的每一次敲击</h1>
          <p className="hero-sub">
            本地运行的键鼠活动记录桌面工具。只统计频次，不记录内容。帮你看清一整天到底忙在哪里。
          </p>
          <div className="hero-actions">
            <DownloadBlock />
            <QqGroup />
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-shot">
            <Shot name="overview" alt="Snoop 概览界面：今日数字与 App 排行" eager />
          </div>
          <span className="hero-shot-caption">概览 · 今日快照</span>
        </div>
      </div>
    </section>
  )
}
