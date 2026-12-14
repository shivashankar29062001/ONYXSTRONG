import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'
import heroPanoramicImg from '../../assets/hero-panoramic.webp'
import coverRailYardImg from '../../assets/cover-rail-yard.png'
import { HERO_CONTENT, COMPANY_INFO } from '../data/siteContent'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-white pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Full-width background hero image with clip wipe + slow continuous zoom + mouse parallax */}
      <div
        data-hero-parallax="true"
        className="hero-media-frame pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={heroPanoramicImg}
          alt="Sweeping multi-track Indian railway corridor and curved highway interchange in morning daylight"
          className="hero-media-img h-full w-full scale-105 object-cover object-center"
        />
        {/* Crisp white & light-green veil keeping white dominant and navy typography 100% legible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-[#E6F7F2]/35 lg:via-white/85 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/65 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-8 xl:col-span-7">
            <div className="mb-5 flex flex-wrap gap-2.5">
              {HERO_CONTENT.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-full border border-[#25A687]/40 bg-[#E6F7F2]/95 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#146B55] uppercase shadow-xs backdrop-blur-xs"
                >
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#333F6F] sm:text-5xl lg:text-[3.1rem] xl:text-[3.45rem]">
              {HERO_CONTENT.headlineLines.map((line) => (
                <span key={line} className="block overflow-hidden pb-1.5">
                  <span className="hero-line block">{line}</span>
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-xl rounded-2xl bg-white/85 p-4 text-base leading-relaxed text-[#333F6F] shadow-xs backdrop-blur-xs sm:bg-transparent sm:p-0 sm:text-lg sm:shadow-none sm:backdrop-blur-none">
              {HERO_CONTENT.subtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                data-magnetic="true"
                className="btn-pill-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold shadow-md sm:text-base"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/services/railway-engineering"
                data-magnetic="true"
                className="btn-pill-secondary inline-flex items-center gap-2.5 rounded-full bg-white/95 px-7 py-3.5 text-sm font-bold shadow-xs sm:text-base"
              >
                <Compass className="h-4 w-4 text-[#146B55]" />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </Link>
            </div>

            <div className="mt-9 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-[#25A687]/25 bg-white/90 px-5 py-3 text-xs font-semibold text-[#146B55] shadow-xs backdrop-blur-xs sm:text-sm">
              <span>{COMPANY_INFO.name}</span>
              <span aria-hidden="true" className="text-[#25A687]">
                •
              </span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="underline decoration-[#25A687]/60 underline-offset-4 transition-colors hover:text-[#333F6F]"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          {/* Right Accent: tall narrow frame specifically for cover-rail-yard.png (182x680) */}
          <div className="hidden justify-end lg:col-span-4 lg:flex xl:col-span-5">
            <div className="hero-strip-frame w-36 overflow-hidden rounded-3xl border-2 border-white bg-[#E6F7F2] shadow-[0_28px_60px_-20px_rgba(20,107,85,0.35)] xl:w-40">
              <img
                src={coverRailYardImg}
                alt="Railway yard and freight track layout"
                className="h-[460px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
