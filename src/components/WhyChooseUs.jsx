import heroCorridorImg from '../../assets/hero-rail-corridor.webp'
import { WHY_CHOOSE_US } from '../data/siteContent'

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      data-station="08"
      data-station-label="Why Choose Us"
      className="relative bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
              Consultancy Advantage
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
              {WHY_CHOOSE_US.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#333F6F]/85 sm:text-lg">
              {WHY_CHOOSE_US.intro}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div
              data-wipe-reveal="true"
              className="group overflow-hidden rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2] shadow-sm"
            >
              <img
                data-parallax-img="true"
                src={heroCorridorImg}
                alt="High-precision ballasted railway corridor infrastructure"
                className="h-56 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-64"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 divide-y divide-[#25A687]/25 border-y border-[#25A687]/25">
          {WHY_CHOOSE_US.pillars.map((pillar) => (
            <article
              key={pillar.number}
              data-pillar-row="true"
              className="group grid gap-4 py-7 transition-colors duration-300 hover:bg-[#E6F7F2]/45 sm:px-4 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="flex items-center gap-4 md:col-span-5">
                <span className="font-display inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#25A687]/35 bg-[#E6F7F2] text-sm font-bold text-[#146B55] transition-colors duration-300 group-hover:bg-[#146B55] group-hover:text-white">
                  {pillar.number}
                </span>
                <h3 className="font-display text-lg font-bold text-[#333F6F] sm:text-xl">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#333F6F]/85 sm:text-base md:col-span-7">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
