import { useLanguage } from '../i18n'
import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowsOut, HandTap } from '@phosphor-icons/react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { Viewer } from './Viewer'
import './Features.css'

const keys = [
  { name: 'Space', count: '1,996', left: 209, top: 235, width: 291 },
  { name: 'Backspace', count: '1,338', left: 628, top: 82, width: 86 },
  { name: 'Enter', count: '1,305', left: 627, top: 156, width: 98 },
  { name: 'E', count: '1,222', left: 215, top: 118, width: 44 },
  { name: 'ShiftLeft', count: '1,041', left: 44, top: 195, width: 100 },
  { name: 'ControlLeft', count: '958', left: 32, top: 235, width: 58 },
]

function KeyCount({ selected, label }: { selected: typeof keys[number]; label: string }) {
  const { copy, locale } = useLanguage()
  const number = useRef<HTMLElement>(null)
  const count = Number(selected.count.replace(',', ''))
  const counter = useRef({ value: count })

  useLayoutEffect(() => {
    const target = counter.current
    const render = () => { number.current!.textContent = Math.round(target.value).toLocaleString(locale) }
    if (prefersReducedMotion() || count === target.value) {
      target.value = count
      render()
      return
    }
    const animation = gsap.to(target, { value: count, duration: .44, ease: 'power3.out', onUpdate: render })
    return () => { animation.kill() }
  }, [count, locale])

  return (
    <div className="key-count" role="status" aria-label={`${label} ${selected.count} ${copy.presses}`}>
      <span key={selected.name}>{label}</span><b ref={number} aria-hidden="true" /> {copy.presses}
    </div>
  )
}

export function Features({ dark }: { dark: boolean }) {
  const { copy, screenshot } = useLanguage()
  const keyLabel = (name: string) => name === 'ShiftLeft' ? copy.shift : name === 'ControlLeft' ? copy.ctrl : name
  const [selected, setSelected] = useState(keys[0])
  const [preview, setPreview] = useState(false)
  return (
    <section className="features container" id="features">
      <div className="heatmap" data-reveal>
        <div>
          <h2>{copy.keyLead}<em>{copy.keyEnd}</em></h2>
          <p>{copy.keySummary}</p>
          <KeyCount selected={selected} label={keyLabel(selected.name)} />
        </div>
        <div className="keyboard">
          <div className="key-photo">
            <img src={dark ? '/art/keyboard-dark.webp' : '/art/keyboard.webp'} width={1880} height={650} alt={copy.keyboardAlt} loading="lazy" />
            {keys.map(key => (
              <button type="button" key={key.name} aria-label={keyLabel(key.name)} aria-pressed={key === selected}
                style={{ left: key.left / 9.4 + '%', top: key.top / 3.25 + '%', width: key.width / 9.4 + '%' }}
                onClick={() => setSelected(key)} onFocus={() => setSelected(key)}
                onPointerEnter={event => { if (event.pointerType === 'mouse') setSelected(key) }} />
            ))}
          </div>
          <p><HandTap size={19} />{copy.keyHint}</p>
        </div>
      </div>
      <article className="journal" data-reveal>
        <button type="button" className="journal-preview" aria-label={copy.cover} onClick={() => setPreview(true)}>
          <img src="/window.svg" alt="" width={500} height={500} loading="lazy" />
          <span><ArrowsOut size={19} /></span>
        </button>
        <div>
          <h2>{copy.journalTitle}<br />{copy.journalEnd}</h2>
          <p>{copy.journalBody}</p>
          <a href="https://github.com/Nerakolox/Snoop/blob/main/docs/报告与年度手账.md" target="_blank" rel="noopener noreferrer">
            {copy.journalLink} <ArrowUpRight size={19} />
          </a>
        </div>
      </article>
      {preview && <Viewer title={copy.annual.title} src={screenshot('annual')} onClose={() => setPreview(false)} />}
    </section>
  )
}
