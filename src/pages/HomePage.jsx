import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from '../components/Hero'
import HomeOverview from '../components/HomeOverview'
import RailwayProgressTrack from '../components/RailwayProgressTrack'

gsap.registerPlugin(ScrollTrigger)

export default function HomePage({ introDone }) {
  const homeRef = useRef(null)
  const [trackState, setTrackState] = useState({
    progress: 0,
    activeIndex: -1,
  })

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

  // Mouse parallax on Hero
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

  // Home page ScrollTrigger animations (track + train, wipes, parallax, signal, bridge SVG)
  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const reds = homeRef.current?.querySelectorAll('[data-signal-red]') || []
      const ambers = homeRef.current?.querySelectorAll('[data-signal-amber]') || []
      const greens = homeRef.current?.querySelectorAll('[data-signal-green]') || []
      reds.forEach((el) => gsap.set(el, { opacity: 0.2, boxShadow: 'none' }))
      ambers.forEach((el) => gsap.set(el, { opacity: 0.2, boxShadow: 'none' }))
      greens.forEach((el) =>
        gsap.set(el, { backgroundColor: '#25A687', boxShadow: '0 0 12px #25A687' })
      )
      setTrackState({ progress: 1, activeIndex: 9 })
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Scroll track & moving train across Home
        ScrollTrigger.create({
          trigger: homeRef.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            setTrackState((prev) => ({
              ...prev,
              progress: self.progress,
            }))
          },
        })

        const stations = homeRef.current?.querySelectorAll('[data-station]') || []
        stations.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 62%',
            end: 'bottom 38%',
            onEnter: () => setTrackState((prev) => ({ ...prev, activeIndex: idx * 2 + 1 })),
            onEnterBack: () => setTrackState((prev) => ({ ...prev, activeIndex: idx * 2 + 1 })),
          })
        })

        // 2. Wipe reveals & vertical image parallax
        const wipeEls = homeRef.current?.querySelectorAll('[data-wipe-reveal="true"]') || []
        wipeEls.forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.9,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          )

          const innerImg = el.querySelector('[data-parallax-img="true"]')
          if (innerImg) {
            gsap.fromTo(
              innerImg,
              { yPercent: -7 },
              {
                yPercent: 7,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            )
          }
        })

        // 3. Staggered service cards & team pills
        gsap.from('[data-home-card="true"]', {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#home-services',
            start: 'top 76%',
            once: true,
          },
        })

        gsap.from('[data-home-pill="true"]', {
          x: 20,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#home-about',
            start: 'top 76%',
            once: true,
          },
        })

        // 4. Signal light Red -> Amber -> Green animation
        const homeSignal = homeRef.current?.querySelector('[data-home-signal="true"]')
        if (homeSignal) {
          const red = homeSignal.querySelector('[data-signal-red]')
          const amber = homeSignal.querySelector('[data-signal-amber]')
          const green = homeSignal.querySelector('[data-signal-green]')
          gsap
            .timeline({
              scrollTrigger: {
                trigger: '#home-engineering',
                start: 'top 76%',
                once: true,
              },
            })
            .to(red, { opacity: 0.2, boxShadow: 'none', duration: 0.3 }, 0.3)
            .to(amber, { backgroundColor: '#F59E0B', boxShadow: '0 0 12px #F59E0B', duration: 0.3 }, 0.3)
            .to(amber, { backgroundColor: 'rgba(245, 158, 11, 0.25)', boxShadow: 'none', duration: 0.25 }, 0.65)
            .to(
              green,
              { backgroundColor: '#25A687', boxShadow: '0 0 14px #25A687', scale: 1.25, duration: 0.35, ease: 'back.out(2)' },
              0.65
            )
            .to(green, { scale: 1, duration: 0.2 })
        }

        // 5. Bridge SVG line drawing
        const bridgeSvg = homeRef.current?.querySelector('[data-bridge-svg="true"]')
        if (bridgeSvg) {
          const paths = bridgeSvg.querySelectorAll('[data-bridge-stroke="true"]')
          paths.forEach((p) => {
            const len = p.getTotalLength()
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
          })
          gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 1.15,
            stagger: 0.16,
            ease: 'power2.out',
            scrollTrigger: { trigger: bridgeSvg, start: 'top 84%', once: true },
          })
        }
      }, homeRef)

      const t = window.setTimeout(() => ScrollTrigger.refresh(), 280)
      return () => {
        window.clearTimeout(t)
        ctx.revert()
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <main ref={homeRef} className="relative">
      <RailwayProgressTrack
        progress={trackState.progress}
        activeIndex={trackState.activeIndex}
        visible={introDone}
      />
      <Hero />
      <HomeOverview />
    </main>
  )
}
