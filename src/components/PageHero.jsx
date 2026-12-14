import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  showCta = true,
}) {
  return (
    <section className="bg-white pt-28 pb-14 sm:pt-32 lg:pb-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-page-enter="true"
          className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#146B55]"
        >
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
          <span className="tracking-[0.14em] uppercase">{eyebrow}</span>
        </div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <div data-page-enter="true" className="lg:col-span-8">
            <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#333F6F] sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#333F6F]/85 sm:text-lg">
                {description}
              </p>
            )}
          </div>

          {showCta && (
            <div data-page-enter="true" className="flex lg:col-span-4 lg:justify-end">
              <Link
                to="/contact"
                data-magnetic="true"
                className="btn-pill-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold shadow-md sm:text-base"
              >
                <span>Request a proposal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>

        {imageSrc && (
          <div
            data-page-wipe="true"
            className="group mt-10 overflow-hidden rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2] shadow-[0_28px_60px_-24px_rgba(20,107,85,0.28)]"
          >
            <img
              data-page-parallax="true"
              src={imageSrc}
              alt={imageAlt}
              className="h-[260px] w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-[380px] lg:h-[440px]"
            />
          </div>
        )}
      </div>
    </section>
  )
}
