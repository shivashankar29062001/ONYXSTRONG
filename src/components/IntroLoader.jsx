import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function IntroLoader({ onComplete }) {
  const overlayRef = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!visible) {
      onComplete?.()
      return
    }

    const ctx = gsap.context(() => {
      const rails = overlayRef.current.querySelectorAll('[data-loader-rail]')
      rails.forEach((path) => {
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      })

      const ties = overlayRef.current.querySelectorAll('[data-loader-tie]')
      gsap.set(ties, { scaleY: 0, transformOrigin: '50% 50%', opacity: 0 })

      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false)
          onComplete?.()
        },
      })

      tl.to(rails, {
        strokeDashoffset: 0,
        duration: 0.78,
        ease: 'power2.inOut',
        stagger: 0.08,
      })
        .to(
          ties,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.3,
            stagger: 0.025,
            ease: 'power2.out',
          },
          0.16
        )
        .fromTo(
          '[data-loader-train]',
          { x: -30, opacity: 0 },
          { x: 265, opacity: 1, duration: 0.78, ease: 'power2.inOut' },
          0.15
        )
        .to(
          '[data-loader-badge]',
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
          },
          0.25
        )
        .to(
          '[data-loader-signal]',
          {
            fill: '#25A687',
            duration: 0.25,
          },
          0.7
        )
        .to(overlayRef.current, {
          yPercent: -100,
          duration: 0.48,
          ease: 'power3.inOut',
          delay: 0.14,
        })
    }, overlayRef)

    return () => ctx.revert()
  }, [visible, onComplete])

  if (!visible) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#E6F7F2] px-6"
    >
      <div className="w-full max-w-md rounded-3xl border border-[#25A687]/30 bg-white p-8 text-center shadow-[0_28px_60px_-24px_rgba(20,107,85,0.28)]">
        <svg viewBox="0 0 340 74" className="mx-auto h-18 w-full" fill="none">
          {/* Sleeper ties */}
          {[24, 52, 80, 108, 136, 164, 192, 220, 248, 276, 304].map((x) => (
            <line
              key={x}
              data-loader-tie="true"
              x1={x}
              y1="20"
              x2={x}
              y2="58"
              stroke="#25A687"
              strokeOpacity="0.65"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          ))}

          {/* Twin steel rails */}
          <path
            data-loader-rail="true"
            d="M14 28 H318"
            stroke="#333F6F"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            data-loader-rail="true"
            d="M14 50 H318"
            stroke="#146B55"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Signal post at right end */}
          <line x1="316" y1="8" x2="316" y2="26" stroke="#333F6F" strokeWidth="3" />
          <circle data-loader-signal="true" cx="316" cy="10" r="6" fill="#EF4444" />

          {/* Moving Locomotive along the rails */}
          <g data-loader-train="true">
            <rect x="0" y="22" width="44" height="34" rx="8" fill="#333F6F" />
            <rect x="6" y="28" width="18" height="10" rx="3" fill="#E6F7F2" />
            <rect x="28" y="28" width="10" height="10" rx="3" fill="#25A687" />
            <circle cx="11" cy="56" r="4" fill="#146B55" />
            <circle cx="33" cy="56" r="4" fill="#146B55" />
          </g>
        </svg>

        <div data-loader-badge="true" className="mt-4 translate-y-2 opacity-0">
          <p className="font-display text-sm font-bold tracking-[0.22em] text-[#333F6F] uppercase">
            ONYXSTRONG WORKS
          </p>
          <p className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-[#146B55] uppercase">
            Railways · Roads · Infrastructure
          </p>
        </div>
      </div>
    </div>
  )
}
