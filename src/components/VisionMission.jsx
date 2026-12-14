import { Link } from 'react-router-dom'
import { ArrowRight, Info } from 'lucide-react'
import trackLayingImg from '../../assets/track-laying.webp'
import { VISION_MISSION } from '../data/siteContent'

const AREA_ROUTES = {
  'Railway Siding Projects': '/services/railway-engineering',
  'Industrial Rail Connectivity': '/services/railway-engineering',
  'Railway Yard Engineering': '/services/railway-engineering',
  'Signalling & Interlocking': '/services/signalling-telecom',
  'Roads & Highway Infrastructure': '/services/roads-highways',
  'Bridges & Structures': '/services/bridges-structures',
  'Topographical & DGPS Surveys': '/services/survey-geospatial',
  'Detailed Project Reports (DPR)': '/services/railway-engineering',
}

export default function VisionMission() {
  return (
    <section
      id="vision"
      className="relative bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display max-w-3xl text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
          {VISION_MISSION.title}
        </h2>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Vision & Mission Card + Alignment Photo */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="flex flex-1 flex-col justify-between rounded-3xl bg-[#146B55] p-7 text-white shadow-[0_24px_48px_-20px_rgba(20,107,85,0.4)] sm:p-9">
              <div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {VISION_MISSION.visionTitle}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/95 sm:text-base">
                  {VISION_MISSION.visionText}
                </p>
              </div>

              <div className="my-7 h-px w-full bg-white/25" />

              <div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {VISION_MISSION.missionTitle}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/95 sm:text-base">
                  {VISION_MISSION.missionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#9EE8D5]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              data-wipe-reveal="true"
              className="group overflow-hidden rounded-3xl border border-[#25A687]/30 bg-[#E6F7F2] shadow-sm"
            >
              <img
                data-parallax-img="true"
                src={trackLayingImg}
                alt="Curving railway track alignment on concrete sleepers in soft morning light"
                className="h-52 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-60"
              />
            </div>
          </div>

          {/* Right Areas of Expertise */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/55 p-7 sm:p-9 lg:col-span-6">
            <div>
              <h3 className="font-display text-xl font-bold text-[#333F6F] sm:text-2xl">
                {VISION_MISSION.areasTitle}
              </h3>
              <ul className="mt-6 divide-y divide-[#25A687]/20">
                {VISION_MISSION.areas.map((area) => (
                  <li key={area}>
                    <Link
                      to={AREA_ROUTES[area] || '/services/railway-engineering'}
                      className="group flex items-center justify-between py-4 text-base font-semibold text-[#333F6F] transition-colors hover:text-[#146B55]"
                    >
                      <span>{area}</span>
                      <ArrowRight className="h-4 w-4 text-[#25A687] transition-transform duration-200 group-hover:translate-x-2 group-hover:text-[#146B55]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Proposal Callout Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#25A687]/35 bg-[#E6F7F2]/60 px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#146B55]" />
            <p className="text-sm font-medium leading-relaxed text-[#333F6F]">
              {VISION_MISSION.proposalBanner}
            </p>
          </div>
          <Link
            to="/contact"
            data-magnetic="true"
            className="btn-pill-primary shrink-0 rounded-full px-5 py-2.5 text-sm font-bold"
          >
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  )
}
