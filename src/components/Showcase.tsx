import { useLanguage } from '../i18n'
import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowsOut, BookOpen, ChartBarHorizontal, ChartLine, Keyboard, Sparkle, SquaresFour } from '@phosphor-icons/react'
import { Shot } from './Shot'
import { useSwipe } from '../lib/useSwipe'
import { Viewer } from './Viewer'
import './Showcase.css'

const panels = [
  { id: 'overview', icon: SquaresFour },
  { id: 'timeline', icon: ChartBarHorizontal },
  { id: 'heatmap', icon: Keyboard },
  { id: 'patterns', icon: ChartLine },
  { id: 'ai', icon: Sparkle },
  { id: 'annual', icon: BookOpen },
] as const

export function Showcase({ dark }: { dark: boolean }) {
  const { copy, screenshot } = useLanguage()
  const [index, setIndex] = useState(() => {
    const view = new URLSearchParams(window.location.search).get('view')
    return Math.max(0, panels.findIndex(panel => panel.id === view))
  })
  const [direction, setDirection] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const tabs = useRef<HTMLDivElement>(null)
  const panel = panels[index]
  const { title, detail } = copy[panel.id]
  const image = screenshot(panel.id, dark)
  const swipe = useSwipe(step => select(index + step))

  function select(position: number, focus = false) {
    const next = (position + panels.length) % panels.length
    if (next === index) return
    setDirection(Math.sign(position - index))
    setIndex(next)
    if (focus) tabs.current?.querySelectorAll('button')[next].focus({ preventScroll: true })
  }

  function onKey(event: KeyboardEvent) {
    const keys: Record<string, number> = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: panels.length - 1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    select(keys[event.key], true)
  }

  return (
    <section className="showcase container" id="showcase" aria-label={copy.preview}>
      <div ref={tabs} className="shot-tabs" role="tablist" aria-label={copy.selectView} onKeyDown={onKey}>
        <span className="tab-highlight" aria-hidden="true" style={{ translate: `${index * 100}%` }} />
        {panels.map(({ id, icon: Icon }, position) => (
          <button type="button" key={id} id={id} role="tab" aria-controls="preview" aria-selected={position === index}
            tabIndex={position === index ? 0 : -1} onClick={() => select(position)}>
            <Icon size={21} weight={position === index ? 'fill' : 'regular'} />{copy[id].title}
          </button>
        ))}
      </div>
      <figure id="preview" role="tabpanel" aria-labelledby={panel.id}>
        <Shot src={image} title={title} className="preview-frame" direction={direction}
          aria-label={copy.expand.replace('{title}', title)} onClick={() => setExpanded(true)} {...swipe}>
          <span className="expand"><ArrowsOut size={21} /></span>
        </Shot>
        <figcaption aria-live="polite">
          <p key={image}>{detail}</p>
          <small>{copy.sample}{panel.id === 'annual' ? '' : ' · ' + copy.enabled}</small>
        </figcaption>
      </figure>
      {expanded && <Viewer src={image} title={title} direction={direction}
        navigation={{ index, total: panels.length, select }} onClose={() => setExpanded(false)} />}
    </section>
  )
}
