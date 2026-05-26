'use client'
import { useEffect, useRef } from 'react'

export default function HeroParallax() {
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let ctx: { revert: () => void } | null = null

    import('gsap').then(({ gsap }) =>
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        if (bgRef.current) {
          ctx = gsap.context(() => {
            gsap.to(bgRef.current, {
              yPercent: 30,
              ease: 'none',
              scrollTrigger: {
                trigger: bgRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            })
          })
        }
      })
    )

    return () => ctx?.revert()
  }, [])

  return (
    <div
      ref={bgRef}
      className="absolute inset-0 will-change-transform"
      style={{
        background: 'linear-gradient(135deg, #0a0f1e 0%, #1a2744 40%, #0a1220 100%)',
      }}
    />
  )
}
