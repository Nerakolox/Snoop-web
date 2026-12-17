import { useLanguage } from '../i18n'
import { useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { useSwipe } from '../lib/useSwipe'
import { CaretLeft, CaretRight, MagnifyingGlassMinus, MagnifyingGlassPlus, X } from '@phosphor-icons/react'
import { prefersReducedMotion } from '../lib/motion'
import { Shot } from './Shot'

type Point = { x: number; y: number }
type Navigation = { index: number; total: number; select: (target: number) => void }

interface ViewerProps {
  src: string
  title: string
  onClose: () => void
  direction?: number
  navigation?: Navigation
}

export function Viewer({ title, src, direction, navigation, onClose }: ViewerProps) {
  const { copy } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const anchor = useRef<Point>({ x: .5, y: .5 })
  const beforeZoom = useRef<DOMRect | null>(null)
  const drag = useRef<Point | null>(null)
  const moved = useRef(false)
  const [zoom, setZoom] = useState(false)
  const swipe = useSwipe(!zoom && navigation ? step => navigation.select(navigation.index + step) : undefined)

  useLayoutEffect(() => {
    dialog.current?.showModal()
  }, [])

  useLayoutEffect(() => {
    const viewport = body.current!
    viewport.scrollTo({
      left: zoom ? viewport.scrollWidth * anchor.current.x - viewport.clientWidth / 2 : 0,
      top: zoom ? viewport.scrollHeight * anchor.current.y - viewport.clientHeight / 2 : 0,
      behavior: 'instant',
    })
    const from = beforeZoom.current
    beforeZoom.current = null
    if (!from || prefersReducedMotion()) return
    const photo = viewport.querySelector('button')!
    const to = photo.getBoundingClientRect()
    const animation = photo.animate([
      { transformOrigin: 'top left', transform: `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.width / to.width})` },
      { transformOrigin: 'top left', transform: 'none' },
    ], { duration: 350, easing: 'cubic-bezier(.22,.8,.2,1)' })
    return () => animation.cancel()
  }, [zoom, src])

  function toggleZoom(event?: MouseEvent<HTMLButtonElement>) {
    if (event && moved.current && event.detail) return
    const bounds = body.current!.querySelector('button')!.getBoundingClientRect()
    beforeZoom.current = bounds
    anchor.current = event?.detail ? {
      x: (event.clientX - bounds.left) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
    } : { x: .5, y: .5 }
    setZoom(!zoom)
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    moved.current = false
    if (!zoom || event.pointerType !== 'mouse' || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, y: event.clientY }
  }

  function pan(event: PointerEvent<HTMLButtonElement>) {
    if (!drag.current) return
    const left = drag.current.x - event.clientX
    const top = drag.current.y - event.clientY
    if (!moved.current && Math.hypot(left, top) < 4) return
    moved.current = true
    body.current!.scrollBy(left, top)
    drag.current = { x: event.clientX, y: event.clientY }
  }

  function select(target: number) {
    setZoom(false)
    navigation?.select(target)
  }

  return (
    <dialog className="viewer" ref={dialog} aria-label={copy.viewer} onClose={onClose}
      onKeyDown={event => {
        if (!navigation || zoom || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
        event.preventDefault()
        select(navigation.index + (event.key === 'ArrowLeft' ? -1 : 1))
      }}>
      <div className="viewer-top">
        <strong aria-live="polite">{title}</strong>
        <div>
          <button className="icon-btn" onClick={() => toggleZoom()} aria-label={zoom ? copy.zoomOut : copy.zoomIn}>
            {zoom ? <MagnifyingGlassMinus size={23} /> : <MagnifyingGlassPlus size={23} />}
          </button>
          <button className="icon-btn" onClick={() => dialog.current?.close()} aria-label={copy.close}><X size={23} /></button>
        </div>
      </div>
      <div className="viewer-body" ref={body} {...swipe} data-zoom={zoom}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <Shot src={src} title={title} direction={direction} onClick={toggleZoom}
          onPointerDown={startDrag} onPointerMove={pan} onLostPointerCapture={() => { drag.current = null }}
          aria-label={zoom ? copy.fit : copy.details} />
      </div>
      <div className="viewer-bottom">
        {navigation ? <>
          <button className="icon-btn" onClick={() => select(navigation.index - 1)} aria-label={copy.prev}><CaretLeft size={21} /></button>
          <span aria-live="polite">{navigation.index + 1} / {navigation.total}</span>
          <button className="icon-btn" onClick={() => select(navigation.index + 1)} aria-label={copy.next}><CaretRight size={21} /></button>
        </> : <small>{copy.sample}</small>}
      </div>
    </dialog>
  )
}
