import { useLanguage } from '../i18n'
import { useEffect, useRef, useState } from 'react'
import { Heart } from '@phosphor-icons/react'
import { gsap } from '../lib/motion'
import { Desk } from './Desk'

function Face() {
  return (
    <g transform="translate(410 186) rotate(7) scale(1.72)">
      <defs>
        <linearGradient id="fur" x1="0" y1="0" x2=".4" y2="1">
          <stop stopColor="#fff8df" />
          <stop offset=".6" stopColor="#ffedcd" />
          <stop offset="1" stopColor="#f6cfad" />
        </linearGradient>
        <path id="face" d="M-90-8L-87-77Q-86-88-76-82L-32-54Q0-62 32-54L76-82Q86-88 87-77L90-8C107 55 65 77 0 77S-107 55-90-8Z" />
        <clipPath id="fur-mask"><use href="#face" /></clipPath>
      </defs>
      <use href="#face" fill="url(#fur)" />
      <g clipPath="url(#fur-mask)" stroke="none">
        <path fill="#fffdf1" d="M-95 10L-90-100L-32-54Q6-64 42-53L84-90L87-75Q83-82 77-77L34-50Q-1-57-34-49L-77-76Q-82-79-82-72L-86-8Q-98 34-61 63Q-95 59-95 10" />
        <path fill="#ebae98" opacity=".48" d="M83-80L94-80L107 43L51 85L-58 68Q104 77 82-12Z" />
      </g>
      <use href="#face" strokeWidth="3.8" fill="none" />
      <path fill="#ffa898" stroke="none" d="M-76-64L-47-47Q-64-42-78-29ZM76-64L47-47Q64-42 78-29Z" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 36} 8)`} stroke="none">
          <ellipse fill="#ffaf9b" opacity=".94" rx="12" ry="5.5" cx={side * 26} cy="23" />
          <g className="eye">
            <circle fill="#fff" r="26" />
            <g className="pupil">
              <ellipse fill="#392833" rx="14.2" ry="15.4" />
              <circle fill="#fff" r="3.1" cx="-4.8" cy="-6" />
            </g>
          </g>
          <path className="smile" fill="none" stroke="#392833" strokeWidth="5" d="M-15 3Q0-14 15 3" />
        </g>
      ))}
      <path fill="#fa9588" stroke="none" d="M-9 29Q0 26 9 29Q12 30 9 33L3 39Q0 42-3 39L-9 33Q-12 30-9 29Z" />
      <path d="M-84 22l-21-6m21 18-19 5M84 22l21-6M84 34l19 5" strokeWidth="3.6" />
    </g>
  )
}

export function Cat() {
  const { copy } = useLanguage()
  const notes = [copy.note1, copy.note2, copy.note3, copy.note4]
  const root = useRef<HTMLDivElement>(null)
  const [note, setNote] = useState(-1)
  const timer = useRef<number>(undefined)
  const [happy, setHappy] = useState(false)

  useEffect(() => {
    const target = root.current!
    const head = target.querySelector<SVGGElement>('.cat-head')!
    const pupils = target.querySelectorAll('.pupil')
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference) and (pointer:fine)', () => {
      const followX = gsap.quickTo(pupils, 'x', { duration: .32, ease: 'power3.out' })
      const followY = gsap.quickTo(pupils, 'y', { duration: .32, ease: 'power3.out' })
      const tilt = gsap.quickTo(head, 'rotation', { duration: .85, ease: 'power3.out' })
      gsap.set(head, { svgOrigin: '410 305' })
      gsap.set(pupils, { x: -7, y: 3 })
      const look = (event: PointerEvent) => {
        const bounds = target.getBoundingClientRect()
        if (bounds.bottom < 0) return
        const horizontal = event.clientX - bounds.left - bounds.width * .57
        const vertical = event.clientY - bounds.top - bounds.height * .42
        const distance = Math.hypot(horizontal, vertical, bounds.width * .14)
        followX(9 * horizontal / distance)
        followY(8 * vertical / distance)
        tilt(5 * horizontal / distance)
      }
      const reset = () => { followX(-7); followY(3); tilt(0) }
      document.addEventListener('pointermove', look, { passive: true })
      document.documentElement.addEventListener('pointerleave', reset)
      return () => {
        document.removeEventListener('pointermove', look)
        document.documentElement.removeEventListener('pointerleave', reset)
      }
    })
    return () => { media.revert(); window.clearTimeout(timer.current) }
  }, [])

  function greet() {
    setNote((previous) => (previous + 1) % notes.length)
    setHappy(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setHappy(false), 2700)
  }

  return (
    <div ref={root} className="cat-stage" data-happy={happy}>
      <svg className="desk" viewBox="0 0 720 484" aria-hidden="true" stroke="#50354d" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path fill="#fbe4c1" d="M280 385Q286 213 417 216Q551 216 549 385Z" />
        <path fill="#d68068" d="M315 291Q472 353 513 280L515 296Q466 374 310 309Z" />
        <g className="cat-head"><g className="nod"><Face /></g></g>
        <Desk />
      </svg>
      <button type="button" className="pet" onClick={greet} aria-label={copy.pet} />
      <div aria-live="polite" className="cat-talk">
        {happy && <span key={note}><Heart weight="fill" size={24} />{notes[note]}</span>}
      </div>
    </div>
  )
}
