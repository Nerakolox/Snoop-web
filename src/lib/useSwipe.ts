import { useRef, type TouchEvent } from 'react'
import { prefersReducedMotion } from './motion'

type Point = { x: number; y: number }

export function useSwipe(move?: (step: number) => void) {
  const start = useRef<Point | null>(null)
  function reset(element: HTMLElement) {
    start.current = null
    element.style.removeProperty('--drag')
  }
  return {
    onTouchStart(event: TouchEvent<HTMLElement>) {
      const touch = event.touches[0]
      reset(event.currentTarget)
      if (move && event.touches.length === 1) start.current = { x: touch.clientX, y: touch.clientY }
    },
    onTouchMove(event: TouchEvent<HTMLElement>) {
      if (!start.current) return
      const touch = event.touches[0]
      const delta = touch.clientX - start.current.x
      if (Math.abs(delta) > Math.abs(touch.clientY - start.current.y) && !prefersReducedMotion()) {
        event.currentTarget.style.setProperty('--drag', Math.tanh(delta / 150) * 26 + 'px')
      }
    },
    onTouchCancel(event: TouchEvent<HTMLElement>) { reset(event.currentTarget) },
    onTouchEnd(event: TouchEvent<HTMLElement>) {
      if (!start.current) return
      const delta = start.current.x - event.changedTouches[0].clientX
      const vertical = start.current.y - event.changedTouches[0].clientY
      if (Math.abs(delta) > 40 && Math.abs(delta) > 1.5 * Math.abs(vertical)) move?.(Math.sign(delta))
      reset(event.currentTarget)
    },
  }
}
