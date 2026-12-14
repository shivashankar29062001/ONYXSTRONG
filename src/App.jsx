import { useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RailwayProgressTrack from './components/RailwayProgressTrack'
import WhoWeAre from './components/WhoWeAre'
import RailwayEngineering from './components/RailwayEngineering'
import SignallingTelecom from './components/SignallingTelecom'
import ElectricalRoads from './components/ElectricalRoads'
import BridgesStructures from './components/BridgesStructures'
import SurveyGeospatial from './components/SurveyGeospatial'
import InfrastructureStrip from './components/InfrastructureStrip'
import SoftwareExpertise from './components/SoftwareExpertise'
import WhyChooseUs from './components/WhyChooseUs'
import VisionMission from './components/VisionMission'
import ContactFooter from './components/ContactFooter'
import ServiceDetailPage from './pages/ServiceDetailPage'

gsap.registerPlugin(ScrollTrigger)

function HomePage({
  introDone,
  setTrackState,
}) {
  const homeRef = useRef(null)

  // Hero entrance choreography: line-by-line rise + wipe + slow continuous zoom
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

  // Mouse parallax on Hero + Magnetic CTA buttons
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

    const magneticCleanups = []
    const magneticEls = homeRef.current?.querySelectorAll('[data-magnetic="true"]') || []
    magneticEls.forEach((el) => {
      const qx = gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power2.out' })
      const qy = gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power2.out' })

      const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        const relX = e.clientX - rect.left - rect.width / 2
        const relY = e.clientY - rect.top - rect.height / 2
        qx(Math.max(-10, Math.min(10, relX * 0.28)))
        qy(Math.max(-10, Math.min(10, relY * 0.28)))
      }

      const onLeave = () => {
        qx(0)
        qy(0)
      }

      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)
      magneticCleanups.push(() => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => {
      cleanupHero?.()
      magneticCleanups.forEach((fn) => fn())
    }
  }, [])

  // Full-page Scroll Railway Track + All Section GSAP ScrollTrigger Animations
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
        // 1. Continuous Full-Page Railway Track & Moving Train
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

        const stationEls = homeRef.current?.querySelectorAll('[data-station]') || []
        stationEls.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => setTrackState((prev) => ({ ...prev, activeIndex: idx })),
            onEnterBack: () => setTrackState((prev) => ({ ...prev, activeIndex: idx })),
          })
        })

        // 2. Wipe reveal & vertical parallax on all non-pinned section images
        const wipeEls = homeRef.current?.querySelectorAll('[data-wipe-reveal="true"]') || []
        wipeEls.forEach((el) => {
          if (el.closest('[data-railway-pin="true"]')) return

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

        // 3. Who We Are: Staggered team discipline pills
        gsap.from('[data-team-pill="true"]', {
          x: 28,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 74%',
            once: true,
          },
        })

        // 4. Railway Engineering: Pinned Horizontal Sideways Scroll on Desktop (>= 1024px)
        const railwaySection = homeRef.current?.querySelector('[data-railway-pin="true"]')
        const railwayViewport = railwaySection?.querySelector('[data-railway-viewport="true"]')
        const railwayTrack = railwaySection?.querySelector('[data-railway-track="true"]')

        if (railwaySection && railwayViewport && railwayTrack && window.innerWidth >= 1024) {
          const stepPills = railwaySection.querySelectorAll('[data-railway-step-pill]')

          const getDistance = () =>
            Math.max(0, railwayTrack.scrollWidth - railwayViewport.clientWidth)

          const railWipes = railwaySection.querySelectorAll('[data-wipe-reveal="true"]')
          gsap.fromTo(
            railWipes,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.85,
              stagger: 0.12,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: railwaySection,
                start: 'top 82%',
                once: true,
              },
            }
          )

          gsap.to(railwayTrack, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: railwaySection,
              start: 'top top+=44',
              end: () => `+=${Math.max(700, getDistance() + 180)}`,
              pin: true,
              anticipatePin: 1,
              scrub: 0.7,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress
                const idx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2
                stepPills.forEach((pill, i) => {
                  const isActive = i === idx
                  pill.classList.toggle('bg-[#146B55]', isActive)
                  pill.classList.toggle('text-white', isActive)
                  pill.classList.toggle('text-[#333F6F]/75', !isActive)
                })
              },
            },
          })
        }

        // 5. Signalling & Telecom: Signal lights cycle Red -> Amber -> Green on scroll
        const signalCards = homeRef.current?.querySelectorAll('[data-signal-card]') || []
        signalCards.forEach((card, idx) => {
          const redLamp = card.querySelector('[data-signal-red]')
          const amberLamp = card.querySelector('[data-signal-amber]')
          const greenLamp = card.querySelector('[data-signal-green]')

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '#signalling',
              start: 'top 72%',
              once: true,
            },
            delay: idx * 0.24,
          })

          tl.fromTo(
            card,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity' }
          )
            .to(redLamp, { opacity: 0.2, boxShadow: 'none', duration: 0.25 }, 0.35)
            .to(
              amberLamp,
              {
                backgroundColor: '#F59E0B',
                boxShadow: '0 0 12px #F59E0B',
                duration: 0.25,
              },
              0.35
            )
            .to(
              amberLamp,
              { backgroundColor: 'rgba(245, 158, 11, 0.25)', boxShadow: 'none', duration: 0.25 },
              0.65
            )
            .to(
              greenLamp,
              {
                backgroundColor: '#25A687',
                boxShadow: '0 0 14px #25A687',
                scale: 1.25,
                duration: 0.35,
                ease: 'back.out(2)',
              },
              0.65
            )
            .to(greenLamp, { scale: 1, duration: 0.2 })
        })

        // 6. Electrical, OHE & Roads: Opposing panel vertical parallax
        if (window.innerWidth >= 1024) {
          gsap.fromTo(
            '[data-split-panel="ohe"]',
            { y: 28 },
            {
              y: -22,
              ease: 'none',
              scrollTrigger: {
                trigger: '#ohe-roads',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
          gsap.fromTo(
            '[data-split-panel="roads"]',
            { y: -22 },
            {
              y: 28,
              ease: 'none',
              scrollTrigger: {
                trigger: '#ohe-roads',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        }

        // 7. Bridges & Structures: Progressive SVG bridge line-drawing on scroll
        const bridgeSvg = homeRef.current?.querySelector('[data-bridge-svg="true"]')
        if (bridgeSvg) {
          const bridgePaths = bridgeSvg.querySelectorAll('[data-bridge-stroke="true"]')
          bridgePaths.forEach((path) => {
            const len = path.getTotalLength()
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
          })

          gsap.to(bridgePaths, {
            strokeDashoffset: 0,
            duration: 1.15,
            stagger: 0.16,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bridgeSvg,
              start: 'top 82%',
              once: true,
            },
          })
        }

        // 8. Survey & Geospatial: Drone flies across scrubbed to scroll + reveals contours & points
        const surveyCanvas = homeRef.current?.querySelector('[data-survey-canvas="true"]')
        if (surveyCanvas) {
          const contours = surveyCanvas.querySelectorAll('[data-contour-path="true"]')
          const points = surveyCanvas.querySelectorAll('[data-survey-point]')
          const drone = surveyCanvas.querySelector('[data-survey-drone="true"]')

          contours.forEach((path) => {
            const len = path.getTotalLength()
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
          })
          gsap.set(points, { scale: 0, transformOrigin: '50% 50%', opacity: 0 })

          const surveyTl = gsap.timeline({
            scrollTrigger: {
              trigger: surveyCanvas,
              start: 'top 84%',
              end: 'center 42%',
              scrub: 0.75,
            },
          })

          surveyTl
            .fromTo(
              drone,
              { x: -390, y: 80, rotation: -8 },
              { x: 0, y: 0, rotation: 0, duration: 1, ease: 'power1.inOut' },
              0
            )
            .to(
              contours,
              {
                strokeDashoffset: 0,
                duration: 0.85,
                stagger: 0.08,
                ease: 'power1.out',
              },
              0.08
            )
            .to(
              points,
              {
                scale: 1,
                opacity: 1,
                duration: 0.25,
                stagger: 0.1,
                ease: 'back.out(1.8)',
              },
              0.25
            )
        }

        // 9. Why Choose Us: Pillar rows reveal cleanly
        gsap.from('[data-pillar-row="true"]', {
          x: -20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#why-us',
            start: 'top 76%',
            once: true,
          },
        })
      }, homeRef)

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350)
      const onLoad = () => ScrollTrigger.refresh()
      window.addEventListener('load', onLoad)

      return () => {
        window.clearTimeout(refreshTimer)
        window.removeEventListener('load', onLoad)
        ctx.revert()
      }
    })

    return () => mm.revert()
  }, [setTrackState])

  return (
    <div ref={homeRef}>
      <main>
        <Hero />
        <WhoWeAre />
        <RailwayEngineering />
        <SignallingTelecom />
        <ElectricalRoads />
        <BridgesStructures />
        <SurveyGeospatial />
        <InfrastructureStrip />
        <SoftwareExpertise />
        <WhyChooseUs />
        <VisionMission />
      </main>
      <ContactFooter />
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const lenisRef = useRef(null)
  const [introDone, setIntroDone] = useState(false)
  const [navState, setNavState] = useState({ isScrolled: false, isHidden: false })
  const [trackState, setTrackState] = useState({
    progress: 0,
    activeIndex: -1,
  })

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  // Smooth scrolling with Lenis + smart navbar hide/show + anchor links
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      const onScroll = () => {
        setNavState({ isScrolled: window.scrollY > 32, isHidden: false })
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ({ scroll, direction }) => {
      ScrollTrigger.update()
      setNavState({
        isScrolled: scroll > 32,
        isHidden: scroll > 140 && direction > 0,
      })
    })

    const tick = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const onAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return
      const targetEl = document.querySelector(href)
      if (!targetEl) return
      event.preventDefault()
      lenis.scrollTo(targetEl, { offset: -72 })
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      document.removeEventListener('click', onAnchorClick)
      gsap.ticker.remove(tick)
      lenisRef.current = null
      lenis.destroy()
    }
  }, [])

  // Scroll to top cleanly on every route navigation (or to hash target if coming back to /#section)
  useEffect(() => {
    setNavState((prev) => ({ ...prev, isHidden: false }))

    if (location.hash) {
      const targetTimer = window.setTimeout(() => {
        const target = document.querySelector(location.hash)
        if (target) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -72 })
          } else {
            target.scrollIntoView({ behavior: 'smooth' })
          }
        }
      }, 420)
      return () => window.clearTimeout(targetTimer)
    }

    window.scrollTo(0, 0)
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [location.pathname, location.hash])

  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen bg-white text-[#333F6F]">
      <IntroLoader onComplete={handleIntroComplete} />
      <Navbar isScrolled={navState.isScrolled} isHidden={navState.isHidden} />
      {isHome && (
        <RailwayProgressTrack
          progress={trackState.progress}
          activeIndex={trackState.activeIndex}
          visible={introDone}
        />
      )}

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              introDone={introDone}
              setTrackState={setTrackState}
            />
          }
        />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
