import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/** 彩蛋: 猫随页面滚动从右下角慢慢探出头来 */
export function Cat() {
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { yPercent: 70 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.page',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return <img ref={ref} src="/cat.png" className="cat-peek" alt="" aria-hidden="true" />
}
