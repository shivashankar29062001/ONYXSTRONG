import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShieldCheck, Layers } from 'lucide-react'
import aboutTeamImg from '../../assets/about-team-work.webp'
import sidingYardImg from '../../assets/railway-siding-yard.webp'
import signallingMastImg from '../../assets/signalling-mast.webp'
import oheElectrificationImg from '../../assets/ohe-electrification.webp'
import highwayCorridorImg from '../../assets/highway-corridor.webp'
import railwayBridgeImg from '../../assets/railway-bridge-arch.webp'
import droneSurveyImg from '../../assets/drone-survey-terrain.webp'
import controlRoomImg from '../../assets/interlocking-control-room.webp'
import trackLayingImg from '../../assets/track-laying.webp'
import {
  WHO_WE_ARE,
  SIGNALLING_TELECOM,
  VISION_MISSION,
  SOFTWARE_EXPERTISE,
} from '../data/siteContent'
import { SERVICES_NAV_ITEMS } from '../data/servicesData'
import InfrastructureStrip from './InfrastructureStrip'

const SERVICE_IMAGES = {
  'railway-engineering': {
    src: sidingYardImg,
    alt: 'Industrial railway siding yard with turnout switches and concrete sleepers',
    highlights: ['Alignment Plans & Geometry', 'Yard & Siding Design', 'DPR & BOQ Estimation'],
  },
  'signalling-telecom': {
    src: signallingMastImg,
    alt: 'Trackside railway signal mast displaying green and amber aspects',
    highlights: ['Interlocking Plans (PI/SIP)', 'Route Control Charts', 'Panel, EI & Wiring Diagrams'],
  },
  'electrical-ohe': {
    src: oheElectrificationImg,
    alt: '25kV railway overhead electrification portal frames and catenary wires',
    highlights: ['Power Supply & Cable Schedules', 'OHE Coordination Drawings', 'Yard & Station Illumination'],
  },
  'roads-highways': {
    src: highwayCorridorImg,
    alt: 'Multi-lane highway corridor with geometric curves and drainage channels',
    highlights: ['Road Alignment & Geometry', 'Pavement & Cross Drainage', 'Traffic Circulation & DPRs'],
  },
  'bridges-structures': {
    src: railwayBridgeImg,
    alt: 'Steel truss and concrete pier railway bridge spanning a river valley',
    highlights: ['Major & Minor Railway Bridges', 'ROB / RUB Coordination', 'Culverts, Steel & RCC Design'],
  },
  'survey-geospatial': {
    src: droneSurveyImg,
    alt: 'Surveying quadcopter UAV flying above a rail and road corridor',
    highlights: ['Drone / UAV, DGPS & Total Station', 'GIS Mapping & DTM', 'Satellite & Corridor Mapping'],
  },
}

export default function HomeOverview() {
  return (
    <>
      {/* Home Band 1: Six Core Engineering Services Grid */}
      <section
        id="home-services"
        data-station="01"
        className="relative bg-[#E6F7F2] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
                Multidisciplinary Scope
              </span>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
                End-to-End Engineering Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#333F6F]/85 sm:text-lg">
                From initial feasibility and field surveys through detailed engineering, Railway Authority approvals, and construction-ready packages.
              </p>
            </div>

            <Link
              to="/services/railway-engineering"
              data-magnetic="true"
              className="btn-pill-primary inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              <span>Explore all services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_NAV_ITEMS.map((service, idx) => {
              const info = SERVICE_IMAGES[service.slug]
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  data-home-card="true"
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#25A687]/25 bg-white shadow-[0_18px_40px_-24px_rgba(20,107,85,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#146B55]/50 hover:shadow-[0_26px_54px_-22px_rgba(20,107,85,0.34)]"
                >
                  <div
                    data-wipe-reveal="true"
                    className="relative h-52 w-full overflow-hidden bg-[#E6F7F2]"
                  >
                    <img
                      data-parallax-img="true"
                      src={info.src}
                      alt={info.alt}
                      className="h-full w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span className="font-display absolute top-4 left-4 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#146B55] shadow-xs backdrop-blur-xs">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#333F6F] transition-colors group-hover:text-[#146B55] sm:text-xl">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#333F6F]/80">
                        {service.shortDesc}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#25A687]/15 pt-4">
                        {info.highlights.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-center gap-2 text-xs font-semibold text-[#333F6F]/90"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#25A687]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#146B55] uppercase">
                      <span>View discipline details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Home Band 2: About Snapshot, Team & Visual Strip */}
      <section
        id="home-about"
        data-station="02"
        className="relative bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div
                data-wipe-reveal="true"
                className="group overflow-hidden rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2] shadow-[0_24px_50px_-22px_rgba(20,107,85,0.28)]"
              >
                <img
                  data-parallax-img="true"
                  src={aboutTeamImg}
                  alt="Engineering team reviewing railway alignment blueprints and CAD corridor models"
                  className="h-72 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-96"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
                Who We Are
              </span>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
                Built for Technical Scrutiny &amp; Timely Delivery
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#333F6F]/85">
                {WHO_WE_ARE.paragraphs[0]}
              </p>

              <div className="mt-6 rounded-2xl border border-[#25A687]/30 bg-[#E6F7F2]/60 p-5">
                <p className="text-xs font-bold tracking-[0.14em] text-[#146B55] uppercase">
                  {WHO_WE_ARE.commitmentTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[#333F6F]">
                  {WHO_WE_ARE.commitmentText}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {WHO_WE_ARE.teamRoles.map((role) => (
                  <div
                    key={role}
                    data-home-pill="true"
                    className="flex items-center gap-2.5 rounded-xl border border-[#25A687]/20 bg-[#E6F7F2]/40 px-3.5 py-2.5 text-xs font-bold text-[#333F6F]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#146B55]" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  data-magnetic="true"
                  className="btn-pill-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  <span>About &amp; Vision</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/why-us"
                  className="btn-pill-secondary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  <span>Why choose us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving Infrastructure Photo Strip */}
      <InfrastructureStrip />

      {/* Home Band 3: Interactive Engineering & Toolchain Highlights */}
      <section
        id="home-engineering"
        data-station="03"
        className="relative bg-[#E6F7F2] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
              Precision &amp; Compliance
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
              Standards-Driven Delivery Across Every Discipline
            </h2>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {/* Signal Aspect Interactive Preview -> Signalling */}
            <Link
              to="/services/signalling-telecom"
              className="group flex flex-col justify-between rounded-3xl border border-[#25A687]/25 bg-white p-7 shadow-xs transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#146B55] uppercase">
                    <ShieldCheck className="h-4 w-4" />
                    <span>S&amp;T Standards</span>
                  </span>
                  <div
                    data-home-signal="true"
                    aria-hidden="true"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#333F6F] px-3 py-1"
                  >
                    <span data-signal-red="true" className="h-3 w-3 rounded-full bg-[#EF4444] shadow-[0_0_8px_#EF4444]" />
                    <span data-signal-amber="true" className="h-3 w-3 rounded-full bg-[#F59E0B]/25" />
                    <span data-signal-green="true" className="h-3 w-3 rounded-full bg-[#25A687]/25" />
                  </div>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold text-[#333F6F]">
                  Railway Board Compliant S&amp;T
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#333F6F]/85">
                  {SIGNALLING_TELECOM.complianceNote}
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[#25A687]/20">
                <img
                  src={controlRoomImg}
                  alt="Railway interlocking signalling console room"
                  className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </Link>

            {/* Animated SVG Bridge Schematic -> Bridges */}
            <Link
              to="/services/bridges-structures"
              className="group flex flex-col justify-between rounded-3xl border border-[#25A687]/25 bg-white p-7 shadow-xs transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div>
                <span className="text-xs font-bold tracking-wider text-[#146B55] uppercase">
                  Structural &amp; ROB / RUB
                </span>
                <h3 className="font-display mt-3 text-xl font-bold text-[#333F6F]">
                  Bridge &amp; Culvert Engineering
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#333F6F]/85">
                  General Arrangement Drawings (GADs), substructure &amp; foundation schemes, box/pipe culverts, and steel &amp; RCC design.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-[#25A687]/25 bg-[#E6F7F2]/50 p-4">
                <svg data-bridge-svg="true" viewBox="0 0 360 100" className="h-28 w-full" fill="none" aria-hidden="true">
                  <path data-bridge-stroke="true" d="M10 88 H350" stroke="#25A687" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="5 5" />
                  <path data-bridge-stroke="true" d="M18 36 H342 M18 44 H342" stroke="#333F6F" strokeWidth="2.5" strokeLinecap="round" />
                  <path data-bridge-stroke="true" d="M52 88 C68 46, 132 46, 148 88 M148 88 C164 46, 216 46, 232 88 M232 88 C248 46, 304 46, 320 88" stroke="#146B55" strokeWidth="2.5" strokeLinecap="round" />
                  <path data-bridge-stroke="true" d="M48 44 V88 M148 44 V88 M232 44 V88 M320 44 V88" stroke="#333F6F" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </div>
            </Link>

            {/* Software & Track Engineering -> Software */}
            <Link
              to="/software"
              className="group flex flex-col justify-between rounded-3xl border border-[#25A687]/25 bg-white p-7 shadow-xs transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#146B55] uppercase">
                  <Layers className="h-4 w-4" />
                  <span>Design Platforms</span>
                </span>
                <h3 className="font-display mt-3 text-xl font-bold text-[#333F6F]">
                  {SOFTWARE_EXPERTISE.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SOFTWARE_EXPERTISE.platforms.map((p) => (
                    <span
                      key={p.name}
                      className="rounded-full bg-[#E6F7F2] px-3 py-1 text-xs font-bold text-[#146B55]"
                    >
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[#25A687]/20">
                <img
                  src={trackLayingImg}
                  alt="Curving railway track alignment designed in Civil 3D and OpenRail"
                  className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Home Band 4: Proposal CTA Strip */}
      <section
        id="home-cta"
        data-station="04"
        className="bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#146B55] p-8 text-white shadow-[0_24px_48px_-20px_rgba(20,107,85,0.42)] sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#9EE8D5] uppercase">
                Start a Technical Discussion
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                Ready to Plan Your Railway or Infrastructure Project?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
                {VISION_MISSION.proposalBanner}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                data-magnetic="true"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#146B55] transition-transform duration-200 hover:scale-105"
              >
                <span>Request a proposal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
