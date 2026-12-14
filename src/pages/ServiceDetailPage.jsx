import { useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { SERVICES_DETAIL_MAP, SERVICES_NAV_ITEMS } from '../data/servicesData'

gsap.registerPlugin(ScrollTrigger)

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const pageRef = useRef(null)
  const service = SERVICES_DETAIL_MAP[slug]

  useEffect(() => {
    if (!service) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: reduce)', () => {
      const reds = pageRef.current?.querySelectorAll('[data-signal-red]') || []
      const ambers = pageRef.current?.querySelectorAll('[data-signal-amber]') || []
      const greens = pageRef.current?.querySelectorAll('[data-signal-green]') || []
      reds.forEach((el) => gsap.set(el, { opacity: 0.2, boxShadow: 'none' }))
      ambers.forEach((el) => gsap.set(el, { opacity: 0.2, boxShadow: 'none' }))
      greens.forEach((el) =>
        gsap.set(el, { backgroundColor: '#25A687', boxShadow: '0 0 12px #25A687' })
      )
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-service-enter="true"]',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        )

        const wipeEls = pageRef.current?.querySelectorAll('[data-service-wipe="true"]') || []
        wipeEls.forEach((el, idx) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.9,
              delay: idx === 0 ? 0.1 : 0,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger:
                idx === 0
                  ? undefined
                  : {
                      trigger: el,
                      start: 'top 86%',
                      once: true,
                    },
            }
          )

          const innerImg = el.querySelector('[data-service-parallax="true"]')
          if (innerImg) {
            gsap.fromTo(
              innerImg,
              { yPercent: -5 },
              {
                yPercent: 5,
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

        gsap.from('[data-service-card="true"]', {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-service-scope="true"]',
            start: 'top 82%',
            once: true,
          },
        })

        // Signalling Red -> Amber -> Green animation
        const signalDots = pageRef.current?.querySelectorAll('[data-signal-lamp]') || []
        signalDots.forEach((lamp, idx) => {
          const red = lamp.querySelector('[data-signal-red]')
          const amber = lamp.querySelector('[data-signal-amber]')
          const green = lamp.querySelector('[data-signal-green]')
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '[data-service-scope="true"]',
              start: 'top 78%',
              once: true,
            },
            delay: idx * 0.22,
          })
          tl.to(red, { opacity: 0.2, boxShadow: 'none', duration: 0.25 }, 0.25)
            .to(
              amber,
              { backgroundColor: '#F59E0B', boxShadow: '0 0 12px #F59E0B', duration: 0.25 },
              0.25
            )
            .to(
              amber,
              { backgroundColor: 'rgba(245, 158, 11, 0.25)', boxShadow: 'none', duration: 0.25 },
              0.55
            )
            .to(
              green,
              {
                backgroundColor: '#25A687',
                boxShadow: '0 0 14px #25A687',
                scale: 1.25,
                duration: 0.35,
                ease: 'back.out(2)',
              },
              0.55
            )
            .to(green, { scale: 1, duration: 0.2 })
        })

        // Bridge SVG line drawing
        const bridgeSvg = pageRef.current?.querySelector('[data-bridge-svg="true"]')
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
            scrollTrigger: { trigger: bridgeSvg, start: 'top 85%', once: true },
          })
        }

        // Survey Drone flight across contours
        const surveyCanvas = pageRef.current?.querySelector('[data-survey-canvas="true"]')
        if (surveyCanvas) {
          const contours = surveyCanvas.querySelectorAll('[data-contour-path="true"]')
          const points = surveyCanvas.querySelectorAll('[data-survey-point]')
          const drone = surveyCanvas.querySelector('[data-survey-drone="true"]')
          contours.forEach((p) => {
            const len = p.getTotalLength()
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
          })
          gsap.set(points, { scale: 0, transformOrigin: '50% 50%', opacity: 0 })

          gsap
            .timeline({
              scrollTrigger: {
                trigger: surveyCanvas,
                start: 'top 85%',
                end: 'center 45%',
                scrub: 0.75,
              },
            })
            .fromTo(
              drone,
              { x: -390, y: 80, rotation: -8 },
              { x: 0, y: 0, rotation: 0, duration: 1 },
              0
            )
            .to(contours, { strokeDashoffset: 0, duration: 0.85, stagger: 0.08 }, 0.08)
            .to(
              points,
              { scale: 1, opacity: 1, duration: 0.25, stagger: 0.1, ease: 'back.out(1.8)' },
              0.25
            )
        }
      }, pageRef)

      const t = window.setTimeout(() => ScrollTrigger.refresh(), 260)
      return () => {
        window.clearTimeout(t)
        ctx.revert()
      }
    })

    return () => mm.revert()
  }, [slug, service])

  if (!service) {
    return <Navigate to="/" replace />
  }

  const otherServices = SERVICES_NAV_ITEMS.filter((item) => item.slug !== slug)
  const isThreeColumnGroups = service.groups.length === 3
  const isRightAligned = service.heroAlign === 'right'

  const handleExploreScope = (event) => {
    event.preventDefault()
    const target = document.querySelector('#scope')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <main ref={pageRef} className="min-h-screen bg-white text-[#333F6F]">
      {/* Full-Page Service Hero with Full-Bleed Image & High-Legibility Matter Card */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[94vh] lg:pt-32 lg:pb-24">
        {/* Full-Bleed Hero Image */}
        <div
          data-service-wipe="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#E6F7F2]"
        >
          <img
            data-service-parallax="true"
            src={service.heroImage.src}
            alt={service.heroImage.alt}
            style={{ objectPosition: service.heroImage.objectPosition || 'center' }}
            className="absolute -top-[8%] left-0 h-[116%] w-full object-cover"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${
              isRightAligned
                ? 'bg-gradient-to-l from-white/85 via-white/45 to-transparent sm:via-white/35'
                : 'bg-gradient-to-r from-white/85 via-white/45 to-transparent sm:via-white/35'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/80 via-white/35 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#E6F7F2] via-[#E6F7F2]/60 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-service-enter="true"
            className={`max-w-2xl rounded-3xl border border-white/85 bg-white/88 p-6 shadow-[0_24px_60px_-20px_rgba(20,107,85,0.28)] backdrop-blur-md sm:p-8 lg:p-10 ${
              isRightAligned ? 'lg:ml-auto' : ''
            }`}
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#146B55]">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#25A687]/35 bg-[#E6F7F2] px-3.5 py-1.5 transition-colors hover:bg-[#146B55] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home</span>
              </Link>
              <span aria-hidden="true" className="text-[#25A687]">
                /
              </span>
              <span className="tracking-[0.14em] uppercase">{service.eyebrow}</span>
            </div>

            <h1 className="font-display mt-5 text-2xl font-bold leading-[1.14] tracking-tight text-[#333F6F] sm:text-4xl lg:text-[2.65rem]">
              {service.title}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#333F6F]/95 sm:text-base sm:leading-relaxed">
              {service.intro}
            </p>

            {service.secondaryText && (
              <p className="mt-3 text-sm leading-relaxed text-[#333F6F]/90 sm:text-base sm:leading-relaxed">
                {service.secondaryText}
              </p>
            )}

            {service.complianceNote && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#25A687]/40 bg-[#E6F7F2]/90 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#146B55]" />
                <p className="text-xs font-semibold leading-relaxed text-[#146B55] sm:text-sm">
                  {service.complianceNote}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                data-magnetic="true"
                className="btn-pill-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-md sm:px-7 sm:py-3.5 sm:text-base"
              >
                <span>Request a proposal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#scope"
                onClick={handleExploreScope}
                className="btn-pill-secondary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-xs sm:px-7 sm:py-3.5 sm:text-base"
              >
                <span>Explore scope</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Interactive Visuals for Bridges & Survey */}
      {(slug === 'bridges-structures' || slug === 'survey-geospatial') && (
        <section className="bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {slug === 'bridges-structures' && (
              <div className="rounded-3xl border border-[#25A687]/30 bg-[#E6F7F2]/45 p-5 shadow-xs">
                <div className="mb-2 flex items-center justify-between text-[11px] font-bold tracking-[0.14em] text-[#146B55] uppercase">
                  <span>Structural Span Schematic</span>
                  <span>GAD / Substructure / Superstructure</span>
                </div>
                <svg
                  data-bridge-svg="true"
                  viewBox="0 0 640 150"
                  className="h-36 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    data-bridge-stroke="true"
                    d="M16 132 H624"
                    stroke="#25A687"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <path
                    data-bridge-stroke="true"
                    d="M28 52 H612 M28 64 H612"
                    stroke="#333F6F"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    data-bridge-stroke="true"
                    d="M44 40 H596 M44 40 V52 M120 40 V52 M200 40 V52 M280 40 V52 M360 40 V52 M440 40 V52 M520 40 V52 M596 40 V52"
                    stroke="#25A687"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    data-bridge-stroke="true"
                    d="M90 132 C110 72, 230 72, 250 132 M250 132 C270 72, 370 72, 390 132 M390 132 C410 72, 530 72, 550 132"
                    stroke="#146B55"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    data-bridge-stroke="true"
                    d="M84 64 V132 M96 64 V132 M244 64 V132 M256 64 V132 M384 64 V132 M396 64 V132 M544 64 V132 M556 64 V132"
                    stroke="#333F6F"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <path
                    data-bridge-stroke="true"
                    d="M44 52 L120 40 L200 52 L280 40 L360 52 L440 40 L520 52 L596 40"
                    stroke="#25A687"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            )}

            {slug === 'survey-geospatial' && (
              <div
                data-survey-canvas="true"
                className="overflow-hidden rounded-3xl border border-[#25A687]/35 bg-[#E6F7F2]/65 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold tracking-[0.14em] text-[#146B55] uppercase">
                  <span>UAV Flight &amp; Topographic Contours</span>
                  <span>DGPS · Total Station</span>
                </div>
                <svg viewBox="0 0 560 200" className="mt-3 h-48 w-full" fill="none" aria-hidden="true">
                  <path
                    data-contour-path="true"
                    d="M12 162 C95 114, 180 180, 280 132 C370 88, 455 140, 548 84"
                    stroke="#25A687"
                    strokeWidth="2.2"
                  />
                  <path
                    data-contour-path="true"
                    d="M12 126 C110 76, 200 142, 296 94 C390 50, 465 102, 548 52"
                    stroke="#146B55"
                    strokeOpacity="0.75"
                    strokeWidth="2.2"
                  />
                  <path
                    data-contour-path="true"
                    d="M12 90 C125 46, 220 100, 315 58 C410 16, 475 64, 548 24"
                    stroke="#25A687"
                    strokeOpacity="0.55"
                    strokeWidth="1.8"
                  />
                  <path
                    data-contour-path="true"
                    d="M24 182 Q260 112 536 40"
                    stroke="#333F6F"
                    strokeWidth="2.6"
                    strokeDasharray="7 6"
                  />
                  {[
                    { x: 96, y: 150 },
                    { x: 196, y: 122 },
                    { x: 304, y: 92 },
                    { x: 418, y: 66 },
                    { x: 492, y: 48 },
                  ].map((pt, idx) => (
                    <g key={idx} data-survey-point={idx}>
                      <circle cx={pt.x} cy={pt.y} r="11" fill="#25A687" fillOpacity="0.25" />
                      <circle cx={pt.x} cy={pt.y} r="4.5" fill="#146B55" />
                    </g>
                  ))}
                  <g data-survey-drone="true" transform="translate(445, 38)">
                    <polygon points="0,8 -38,95 38,95" fill="#25A687" fillOpacity="0.18" />
                    <rect x="-18" y="-8" width="36" height="16" rx="8" fill="#333F6F" />
                    <line x1="-28" y1="-15" x2="28" y2="15" stroke="#146B55" strokeWidth="3" />
                    <line x1="28" y1="-15" x2="-28" y2="15" stroke="#146B55" strokeWidth="3" />
                    <circle cx="-28" cy="-15" r="9" stroke="#25A687" strokeWidth="2.2" fill="#FFFFFF" />
                    <circle cx="28" cy="-15" r="9" stroke="#25A687" strokeWidth="2.2" fill="#FFFFFF" />
                    <circle cx="-28" cy="15" r="9" stroke="#25A687" strokeWidth="2.2" fill="#FFFFFF" />
                    <circle cx="28" cy="15" r="9" stroke="#25A687" strokeWidth="2.2" fill="#FFFFFF" />
                    <circle cx="0" cy="7" r="4" fill="#25A687" />
                  </g>
                </svg>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Detailed PDF Service Points */}
      <section id="scope" data-service-scope="true" className="bg-[#E6F7F2] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid gap-8 ${
              isThreeColumnGroups
                ? 'lg:grid-cols-3'
                : service.groups.length === 2
                  ? 'lg:grid-cols-2'
                  : 'lg:grid-cols-1'
            }`}
          >
            {service.groups.map((group) => (
              <div
                key={group.title}
                data-service-card="true"
                className="rounded-3xl border border-[#25A687]/25 bg-white p-7 shadow-xs sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display inline-flex rounded-2xl bg-[#146B55] px-3.5 py-1.5 text-xs font-bold tracking-wider text-white">
                    {group.code}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#25A687]" />
                </div>

                <h2 className="font-display mt-5 text-xl font-bold text-[#333F6F] sm:text-2xl">
                  {group.title}
                </h2>

                <div
                  className={`mt-6 grid gap-4 ${
                    service.groups.length === 1 ? 'sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {group.items.map((item) => (
                    <div
                      key={item.title}
                      className="flex flex-col justify-between rounded-2xl border border-[#25A687]/20 bg-[#E6F7F2]/45 p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25A687]/25 text-[#146B55]">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </span>
                          <div>
                            <h3 className="font-display text-sm font-bold text-[#333F6F] sm:text-base">
                              {item.title}
                            </h3>
                            {item.description && (
                              <p className="mt-1.5 text-sm leading-relaxed text-[#333F6F]/85">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {slug === 'signalling-telecom' && (
                          <div
                            data-signal-lamp="true"
                            aria-hidden="true"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#333F6F] px-2.5 py-1"
                          >
                            <span
                              data-signal-red="true"
                              className="h-2.5 w-2.5 rounded-full bg-[#EF4444] shadow-[0_0_8px_#EF4444]"
                            />
                            <span
                              data-signal-amber="true"
                              className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/25"
                            />
                            <span
                              data-signal-green="true"
                              className="h-2.5 w-2.5 rounded-full bg-[#25A687]/25"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {service.closingNote && (
            <p className="mt-8 rounded-2xl border-l-4 border-[#146B55] bg-white px-6 py-5 text-sm leading-relaxed font-medium text-[#333F6F] shadow-xs sm:text-base">
              {service.closingNote}
            </p>
          )}
        </div>
      </section>

      {/* Related Engineering Visuals Gallery (2 or 3 images) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
                Discipline Visuals
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#333F6F] sm:text-3xl">
                Engineering Scope Highlights
              </h2>
            </div>

            <Link
              to="/contact"
              data-magnetic="true"
              className="btn-pill-primary inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              <span>Request a proposal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            className={`mt-10 grid gap-6 ${
              service.gallery.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {service.gallery.map((img) => (
              <figure
                key={img.caption}
                data-service-wipe="true"
                className="group overflow-hidden rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/50 shadow-xs"
              >
                <div className="overflow-hidden">
                  <img
                    data-service-parallax="true"
                    src={img.src}
                    alt={img.alt}
                    className="h-60 w-full scale-112 object-cover transition-transform duration-700 ease-out group-hover:scale-118 sm:h-68"
                  />
                </div>
                <figcaption className="px-5 py-4 font-display text-sm font-bold text-[#333F6F]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Explore Other Disciplines */}
          <div className="mt-16 rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/60 p-7 sm:p-8">
            <h3 className="font-display text-lg font-bold text-[#333F6F] sm:text-xl">
              Explore Other Engineering Services
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={`/services/${other.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#25A687]/20 bg-white px-4 py-3 text-xs font-bold text-[#333F6F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#146B55] hover:text-[#146B55]"
                >
                  <span>{other.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#25A687] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
