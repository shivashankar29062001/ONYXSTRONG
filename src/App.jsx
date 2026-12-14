import { useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import SiteFooter from './components/SiteFooter'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import SoftwarePage from './pages/SoftwarePage'
import WhyUsPage from './pages/WhyUsPage'
import ContactPage from './pages/ContactPage'
import ServiceDetailPage from './pages/ServiceDetailPage'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const location = useLocation()
  const lenisRef = useRef(null)
  const [introDone, setIntroDone] = useState(false)
  const [navState, setNavState] = useState({ isScrolled: false, isHidden: false })

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  // Smooth scrolling with Lenis + smart navbar hide/show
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

    return () => {
      gsap.ticker.remove(tick)
      lenisRef.current = null
      lenis.destroy()
    }
  }, [])

  // Magnetic CTA buttons across route changes
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (prefersReduced || !finePointer) return

    const magneticCleanups = []
    const magneticEls = document.querySelectorAll('[data-magnetic="true"]')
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
      magneticCleanups.forEach((fn) => fn())
    }
  }, [location.pathname])

  // Always open each page cleanly at top on navigation
  useEffect(() => {
    setNavState({ isScrolled: false, isHidden: false })
    window.scrollTo(0, 0)
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#333F6F]">
      <IntroLoader onComplete={handleIntroComplete} />
      <Navbar isScrolled={navState.isScrolled} isHidden={navState.isHidden} />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage introDone={introDone} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/software" element={<SoftwarePage />} />
          <Route path="/why-us" element={<WhyUsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <SiteFooter />
    </div>
  )
}
