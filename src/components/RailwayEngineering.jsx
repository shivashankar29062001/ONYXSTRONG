import { TrainTrack, Check, ArrowRight } from 'lucide-react'
import trackLayingImg from '../../assets/track-laying.webp'
import sidingYardImg from '../../assets/railway-siding-yard.webp'
import heroCorridorImg from '../../assets/hero-rail-corridor.webp'
import { RAILWAY_ENGINEERING } from '../data/siteContent'

const CARD_MEDIA = [
  {
    src: trackLayingImg,
    alt: 'Precision ballasted railway track alignment on concrete sleepers',
  },
  {
    src: sidingYardImg,
    alt: 'Multi-track railway siding yard with turnouts and switches',
  },
  {
    src: heroCorridorImg,
    alt: 'Industrial rail connectivity corridor and track linking geometry',
  },
]

export default function RailwayEngineering() {
  return (
    <section
      id="services"
      data-station="02"
      data-station-label="Railway Engineering"
      data-railway-pin="true"
      className="relative overflow-hidden bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#25A687]/35 bg-[#E6F7F2] px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-[#146B55] uppercase">
              <TrainTrack className="h-3.5 w-3.5" />
              <span>Core Discipline · Scroll Sideways</span>
            </div>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
              {RAILWAY_ENGINEERING.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#333F6F]/85">
              {RAILWAY_ENGINEERING.intro}
            </p>
          </div>

          <div
            data-railway-steps="true"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-[#25A687]/30 bg-[#E6F7F2] p-1.5 lg:flex"
          >
            {RAILWAY_ENGINEERING.columns.map((col, idx) => (
              <span
                key={col.code}
                data-railway-step-pill={idx}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300 ${
                  idx === 0
                    ? 'bg-[#146B55] text-white shadow-xs'
                    : 'text-[#333F6F]/75'
                }`}
              >
                {col.code} {col.title.split(' ')[0]}
              </span>
            ))}
          </div>
        </div>

        {/* Sideways Pinned Horizontal Track Wrapper (Desktop) / Stacked Grid (Mobile) */}
        <div data-railway-viewport="true" className="mt-10 overflow-hidden">
          <div
            data-railway-track="true"
            className="grid gap-6 lg:flex lg:w-max lg:flex-row lg:gap-7"
          >
            {RAILWAY_ENGINEERING.columns.map((column, index) => {
              const media = CARD_MEDIA[index % CARD_MEDIA.length]
              return (
                <article
                  key={column.title}
                  data-railway-col={index}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#25A687]/30 bg-[#E6F7F2]/60 shadow-[0_18px_40px_-24px_rgba(51,63,111,0.2)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(20,107,85,0.28)] lg:w-[520px] lg:shrink-0 xl:w-[560px]"
                >
                  {/* Large Card Image with Wipe & Hover Zoom */}
                  <div
                    data-wipe-reveal="true"
                    className="relative h-52 w-full overflow-hidden bg-white sm:h-60"
                  >
                    <img
                      data-parallax-img="true"
                      src={media.src}
                      alt={media.alt}
                      className="h-full w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span className="font-display absolute top-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#146B55] text-sm font-bold text-white shadow-md">
                      {column.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#333F6F]">
                        {column.title}
                      </h3>

                      <ul className="mt-5 space-y-3">
                        {column.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm font-medium text-[#333F6F]/90 sm:text-base"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25A687]/25 text-[#146B55]">
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              )
            })}

            {/* 4th Sideways Card: Authority Approval & Closing Note */}
            <article className="flex flex-col justify-between rounded-3xl bg-[#146B55] p-8 text-white shadow-[0_24px_48px_-20px_rgba(20,107,85,0.4)] lg:w-[440px] lg:shrink-0">
              <div>
                <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#9EE8D5] uppercase">
                  Railway Authority Ready
                </span>
                <h3 className="font-display mt-5 text-2xl font-bold leading-snug text-white">
                  Construction-Ready Drawing Packages
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/95 sm:text-base">
                  {RAILWAY_ENGINEERING.closing}
                </p>
              </div>

              <a
                href="#contact"
                data-magnetic="true"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#146B55] transition-transform duration-200 hover:scale-105"
              >
                <span>Discuss a railway project</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
