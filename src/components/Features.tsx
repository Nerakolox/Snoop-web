import { ChartBar, Cat, Clock, Keyboard, Lightbulb, MoonStars } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { Shot } from './Shot'

interface Feature {
  icon: ReactNode
  title: string
  body: string
  wide: boolean
  media?: string
  cat?: boolean
}

const FEATURES: Feature[] = [
  {
    icon: <Keyboard size={20} weight="duotone" />,
    title: '键盘热力图',
    body: '每个按键的使用频次和分布，看清自己真实的输入习惯。',
    wide: true,
    media: 'input',
  },
  {
    icon: <Cat size={20} weight="duotone" />,
    title: '猫的吐槽',
    body: '一只吉祥物猫，看你干活干得怎么样，冷不丁给你一句评价。毒舌度可调，也可以关掉。',
    wide: false,
    cat: true,
  },
  {
    icon: <ChartBar size={20} weight="duotone" />,
    title: '概览',
    body: '一眼看清今日活跃度、峰值时段、常用应用，不用手工翻日志。',
    wide: false,
  },
  {
    icon: <Clock size={20} weight="duotone" />,
    title: '时间线',
    body: '按分钟粒度回放键鼠活动强度，任何一天都能重新走一遍。',
    wide: true,
    media: 'timeline',
  },
  {
    icon: <Lightbulb size={20} weight="duotone" />,
    title: '洞察',
    body: '本地生成的日报周报，把数据翻译成人话，不用自己 SQL。',
    wide: true,
  },
  {
    icon: <MoonStars size={20} weight="duotone" />,
    title: '深浅主题',
    body: '跟随系统切换，紫色品牌色一致，字体细节和主 App 对齐。',
    wide: false,
  },
]

export function Features() {
  return (
    <section id="features">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>它能帮你做什么</h2>
          <p>六件事，都在本地完成。</p>
        </div>
        <div className="bento">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`bento-cell ${f.wide ? 'bento-a' : 'bento-b'}`}
              data-reveal
            >
              <div className="bento-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
              {f.media && (
                <div className="bento-media">
                  <Shot name={f.media} alt="" />
                </div>
              )}
              {f.cat && <img className="bento-cat-img" src="/cat.png" alt="" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
