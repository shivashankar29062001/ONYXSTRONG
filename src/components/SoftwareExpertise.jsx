import controlRoomImg from '../../assets/interlocking-control-room.webp'
import { SOFTWARE_EXPERTISE } from '../data/siteContent'

function SoftwareCard({ platform }) {
  return (
    <article className="w-[290px] shrink-0 rounded-3xl border border-[#25A687]/25 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#146B55]/50 hover:shadow-[0_18px_36px_-22px_rgba(20,107,85,0.3)] sm:w-[330px]">
      <span className="inline-flex rounded-full bg-[#E6F7F2] px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#146B55] uppercase">
        {platform.category}
      </span>
      <h3 className="font-display mt-4 text-lg font-bold text-[#333F6F] sm:text-xl">
        {platform.name}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-[#333F6F]/85">
        {platform.description}
      </p>
    </article>
  )
}

export default function SoftwareExpertise() {
  const platforms = SOFTWARE_EXPERTISE.platforms

  return (
    <section
      id="software"
      data-station="07"
      data-station-label="Software Expertise"
      className="relative overflow-hidden bg-[#E6F7F2] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
              Engineering Toolchain
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
              {SOFTWARE_EXPERTISE.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#333F6F]/85 sm:text-lg">
              {SOFTWARE_EXPERTISE.intro}
            </p>
            <span className="mt-4 hidden text-xs font-semibold tracking-wider text-[#146B55] uppercase sm:inline-block">
              Hover marquee to pause
            </span>
          </div>

          <div className="lg:col-span-5">
            <div
              data-wipe-reveal="true"
              className="group overflow-hidden rounded-3xl border border-[#25A687]/25 bg-white shadow-sm"
            >
              <img
                data-parallax-img="true"
                src={controlRoomImg}
                alt="Digital engineering and railway routing console"
                className="h-56 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-64"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Infinite Marquee (pauses on hover/focus; text-only, no third-party logos) */}
      <div className="marquee-wrapper relative mt-12 w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#E6F7F2] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#E6F7F2] to-transparent sm:w-24"
        />

        <div className="marquee-track gap-5 px-4">
          {platforms.map((platform) => (
            <SoftwareCard key={`a-${platform.name}`} platform={platform} />
          ))}
          {platforms.map((platform) => (
            <SoftwareCard key={`b-${platform.name}`} platform={platform} />
          ))}
        </div>
      </div>
    </section>
  )
}
