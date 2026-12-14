import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Hero from '../components/Hero'

export default function HomePage({ introDone }) {
  const homeRef = useRef(null)

  // Hero entrance choreography: line-by-line rise + clip-path wipe + slow zoom
  useEffect(() => {
    if (!introDone) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.hero-line',
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        )

        gsap.fromTo(
          '.hero-media-frame',
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.0,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
          }
        )

        gsap.fromTo(
          '.hero-media-img',
          { scale: 1.18 },
          {
            scale: 1,
            duration: 4.5,
            ease: 'power1.out',
          }
        )

        gsap.fromTo(
          '.hero-strip-frame',
          { clipPath: 'inset(100% 0 0 0)', y: 24 },
          {
            clipPath: 'inset(0% 0 0 0)',
            y: 0,
            duration: 0.95,
            delay: 0.18,
            ease: 'power3.inOut',
            clearProps: 'clipPath,transform',
          }
        )
      }, homeRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [introDone])

  // Mouse parallax on Hero + magnetic CTA buttons
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (prefersReduced || !finePointer) return

    const heroParallax = homeRef.current?.querySelector('[data-hero-parallax]')
    let cleanupHero = null

    if (heroParallax) {
      const setX = gsap.quickTo(heroParallax, 'x', { duration: 0.65, ease: 'power2.out' })
      const setY = gsap.quickTo(heroParallax, 'y', { duration: 0.65, ease: 'power2.out' })
      const onHeroMove = (event) => {
        const nx = (event.clientX / window.innerWidth - 0.5) * 2
        const ny = (event.clientY / window.innerHeight - 0.5) * 2
        setX(nx * -20)
        setY(ny * -14)
      }
      window.addEventListener('mousemove', onHeroMove, { passive: true })
      cleanupHero = () => window.removeEventListener('mousemove', onHeroMove)
    }

    return () => {
      cleanupHero?.()
    }
  }, [])

  return (
    <main ref={homeRef}>
      <Hero />
    </main>
  )
}
