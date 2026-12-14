import { useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, Check, FileCheck2, Layers, ShieldCheck } from 'lucide-react'
import { SERVICES_DETAIL_MAP, SERVICES_NAV_ITEMS } from '../data/servicesData'
import ContactFooter from '../components/ContactFooter'

gsap.registerPlugin(ScrollTrigger)

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const pageRef = useRef(null)
  const service = SERVICES_DETAIL_MAP[slug]

  useEffect(() => {
    if (!service) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Smooth page opening entrance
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

        // Hero & gallery image wipe reveals + scroll parallax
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

        // Staggered service scope cards on scroll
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
      }, pageRef)

      const t = window.setTimeout(() => ScrollTrigger.refresh(), 250)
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

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#333F6F]">
      <main>
        {/* Service Hero Header & Large Hero Image */}
        <section className="bg-white pt-28 pb-16 sm:pt-32 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div data-service-enter="true" className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#146B55]">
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
              <span className="uppercase tracking-[0.14em]">{service.eyebrow}</span>
            </div>

            <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
              <div data-service-enter="true" className="lg:col-span-8">
                <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#333F6F] sm:text-4xl lg:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#333F6F]/85 sm:text-lg">
                  {service.intro}
                </p>
                {service.secondaryText && (
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#333F6F]/80 sm:text-base">
                    {service.secondaryText}
                  </p>
                )}
              </div>

              <div data-service-enter="true" className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href="#contact"
                  className="btn-pill-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold shadow-md sm:text-base"
                >
                  <span>Request a proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {service.highlights && (
              <div
                data-service-enter="true"
                className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {service.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#25A687]/25 bg-[#E6F7F2]/65 px-5 py-4"
                  >
                    <p className="text-[11px] font-bold tracking-[0.14em] text-[#146B55] uppercase">
                      {item.label}
                    </p>
                    <p className="font-display mt-1 text-sm font-bold text-[#333F6F] sm:text-base">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Large Hero Image */}
            <div
              data-service-wipe="true"
              className="group mt-10 overflow-hidden rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2] shadow-[0_28px_60px_-24px_rgba(20,107,85,0.28)]"
            >
              <img
                data-service-parallax="true"
                src={service.heroImage.src}
                alt={service.heroImage.alt}
                className="h-[280px] w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-[400px] lg:h-[480px]"
              />
            </div>

            {service.complianceNote && (
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#25A687]/35 bg-[#E6F7F2]/65 p-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#146B55]" />
                <p className="text-sm font-semibold leading-relaxed text-[#146B55] sm:text-base">
                  {service.complianceNote}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Detailed PDF Service Points */}
        <section
          data-service-scope="true"
          className="bg-[#E6F7F2] py-16 lg:py-24"
        >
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
                        className="flex items-start gap-3 rounded-2xl border border-[#25A687]/20 bg-[#E6F7F2]/45 p-4"
                      >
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

        {/* Optional Standards & Execution Workflow Sections */}
        {(service.standards || service.workflow || service.deliverables) && (
          <section className="border-t border-[#25A687]/15 bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
              {service.standards && (
                <div>
                  <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
                    Codes &amp; Compliance
                  </span>
                  <h2 className="font-display mt-2 text-2xl font-bold text-[#333F6F] sm:text-3xl">
                    Governing Design Standards
                  </h2>
                  <div className="mt-8 grid gap-6 lg:grid-cols-3">
                    {service.standards.map((std) => (
                      <div
                        key={std.code}
                        className="rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/45 p-6 shadow-xs"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#146B55] px-3 py-1 text-xs font-bold text-white">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>{std.code}</span>
                        </span>
                        <h3 className="font-display mt-4 text-lg font-bold text-[#333F6F]">
                          {std.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#333F6F]/85">
                          {std.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.workflow && (
                <div>
                  <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
                    Execution Lifecycle
                  </span>
                  <h2 className="font-display mt-2 text-2xl font-bold text-[#333F6F] sm:text-3xl">
                    From Field Survey to Sanctioned Working Drawings
                  </h2>
                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {service.workflow.map((stage) => (
                      <div
                        key={stage.step}
                        className="rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/45 p-6 shadow-xs"
                      >
                        <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#146B55] text-sm font-bold text-white">
                          {stage.step}
                        </span>
                        <h3 className="font-display mt-4 text-base font-bold text-[#333F6F] sm:text-lg">
                          {stage.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#333F6F]/85">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.deliverables && (
                <div className="grid gap-8 rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/55 p-7 shadow-xs sm:p-9 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#146B55] uppercase">
                      <FileCheck2 className="h-4 w-4" />
                      <span>Submission Package</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold text-[#333F6F] sm:text-2xl">
                      Key Structural Deliverables
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#333F6F]/85">
                      Prepared for Railway Authority approvals, State PWD / NHAI
                      coordination, and contractor tendering.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {['STAAD.Pro', 'AutoCAD', 'Civil 3D', 'MicroStation'].map(
                        (tool) => (
                          <span
                            key={tool}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#25A687]/30 bg-white px-3.5 py-1 text-xs font-bold text-[#146B55]"
                          >
                            <Layers className="h-3 w-3" />
                            <span>{tool}</span>
                          </span>
                        )
                      )}
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                    {service.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-[#25A687]/20 bg-white p-4"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25A687]/25 text-[#146B55]">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span className="text-sm font-semibold leading-snug text-[#333F6F]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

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

              <a
                href="#contact"
                className="btn-pill-primary inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
              >
                <span>Request a proposal</span>
                <ArrowRight className="h-4 w-4" />
              </a>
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
                      className="h-60 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-68"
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

      <ContactFooter />
    </div>
  )
}
