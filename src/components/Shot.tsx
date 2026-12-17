import { useLanguage } from '../i18n'
import { useEffect, useState, type ButtonHTMLAttributes } from 'react'
import { ArrowClockwise } from '@phosphor-icons/react'
import { prefersReducedMotion } from '../lib/motion'

type ShotProps = ButtonHTMLAttributes<HTMLButtonElement> & { src: string; title: string; direction?: number }
type Frame = { src: string; title: string }

export function Shot({ src, title, direction = 1, children, onClick, ...props }: ShotProps) {
  const { copy } = useLanguage()
  const [current, setCurrent] = useState<Frame>()
  const [previous, setPrevious] = useState<Frame>()
  const [failed, setFailed] = useState('')
  const [attempt, setAttempt] = useState(0)
  const loading = src !== current?.src
  const error = loading && failed === src

  useEffect(() => {
    if (!loading) return
    let cancelled = false
    const image = new Image()
    image.src = src
    image.decode().then(() => {
      if (cancelled) return
      setPrevious(prefersReducedMotion() ? undefined : current)
      setCurrent({ src, title })
      setFailed('')
    }).catch(() => {
      if (!cancelled) setFailed(src)
    })
    return () => { cancelled = true }
  }, [src, title, current, attempt, loading])

  function retry() {
    setFailed('')
    setAttempt(value => value + 1)
  }

  return (
    <button {...props} type="button" aria-busy={loading && !error}
      aria-label={error ? copy.retry : props['aria-label']}
      data-direction={direction} onClick={error ? retry : onClick}>
      {previous && <img key={previous.src} className="shot-out" src={previous.src} alt="" aria-hidden="true" draggable="false"
        onAnimationEnd={() => setPrevious(undefined)} />}
      {current && <img key={current.src} className={previous ? 'shot-in' : 'shot-current'}
        src={current.src} alt={copy.imageAlt.replace('{title}', current.title)} width={2560} height={1720} draggable="false" />}
      {error ? <span className="shot-error">{copy.imageError} <ArrowClockwise size={18} /></span> : children}
    </button>
  )
}
