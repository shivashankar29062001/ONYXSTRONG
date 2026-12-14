import { Zap, Route, Check } from 'lucide-react'
import oheTrackImg from '../../assets/ohe-track.png'
import oheElectrificationImg from '../../assets/ohe-electrification.webp'
import roadWorksImg from '../../assets/road-works.png'
import highwayCorridorImg from '../../assets/highway-corridor.webp'
import { ELECTRICAL_ROADS } from '../data/siteContent'

const PANEL_IMAGES = {
  ohe: {
    primary: oheElectrificationImg,
    primaryAlt: '25kV railway overhead electrification portal frames and catenary wires',
    secondary: oheTrackImg,
    secondaryAlt: 'Overhead railway electrification masts beside curved ballasted track',
  },
  roads: {
    primary: highwayCorridorImg,
    primaryAlt: 'Multi-lane highway geometric alignment and lined drainage channels',
    secondary: roadWorksImg,
    secondaryAlt: 'Multi-lane highway construction and pavement works',
  },
}

export default function ElectricalRoads() {
  return (
    <section
      id="ohe-roads"
      data-station="04"
      data-station-label="Electrical, OHE & Roads"
      className="relative bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
            Integrated Infrastructure
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
            {ELECTRICAL_ROADS.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#333F6F]/85 sm:text-lg">
            {ELECTRICAL_ROADS.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {ELECTRICAL_ROADS.panels.map((panel) => {
            const Icon = panel.id === 'ohe' ? Zap : Route
            const media = PANEL_IMAGES[panel.imageKey]
            return (
              <article
                key={panel.id}
                data-split-panel={panel.id}
                className="group overflow-hidden rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/55 shadow-[0_18px_40px_-24px_rgba(51,63,111,0.2)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                {/* Dual-image header showcase */}
                <div className="grid grid-cols-3 gap-1.5 bg-white p-1.5">
                  <div
                    data-wipe-reveal="true"
                    className="col-span-2 overflow-hidden rounded-2xl bg-[#E6F7F2]"
                  >
                    <img
                      data-parallax-img="true"
                      src={media.primary}
                      alt={media.primaryAlt}
                      className="h-56 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-68"
                    />
                  </div>
                  <div
                    data-wipe-reveal="true"
                    className="col-span-1 overflow-hidden rounded-2xl bg-[#E6F7F2]"
                  >
                    <img
                      data-parallax-img="true"
                      src={media.secondary}
                      alt={media.secondaryAlt}
                      className="h-56 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-68"
                    />
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#146B55] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#333F6F] sm:text-2xl">
                      {panel.title}
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {panel.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm font-medium text-[#333F6F]/90 sm:text-base"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25A687]/20 text-[#146B55]">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
