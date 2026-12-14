import { Compass, Layers, MapPin, Navigation } from 'lucide-react'
import droneSurveyImg from '../../assets/drone-survey-terrain.webp'
import trackLayingImg from '../../assets/track-laying.webp'
import sidingYardImg from '../../assets/railway-siding-yard.webp'
import aboutTeamImg from '../../assets/about-team-work.webp'
import heroPanoramicImg from '../../assets/hero-panoramic.webp'
import { SURVEY_GEOSPATIAL } from '../data/siteContent'

const FIELD_MEDIA = [
  {
    src: droneSurveyImg,
    alt: 'UAV quadcopter surveying above rail and highway corridor',
  },
  {
    src: trackLayingImg,
    alt: 'Corridor alignment ground control along newly laid railway track',
  },
  {
    src: sidingYardImg,
    alt: 'Topographic railway yard layout for boundary and track surveys',
  },
]

export default function SurveyGeospatial() {
  return (
    <section
      id="survey"
      data-station="06"
      data-station-label="Survey & Geospatial"
      className="relative bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
            Field Capture &amp; GIS Intelligence
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
            {SURVEY_GEOSPATIAL.title}
          </h2>
        </div>

        {/* Visual Band: Large Drone Image + Flying Drone & Contour Flight Canvas */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div
            data-wipe-reveal="true"
            className="group overflow-hidden rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2] lg:col-span-6"
          >
            <img
              data-parallax-img="true"
              src={droneSurveyImg}
              alt="Surveying quadcopter UAV flying above a rail and highway alignment corridor"
              className="h-72 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-80"
            />
          </div>

          <div
            data-survey-canvas="true"
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#25A687]/35 bg-[#E6F7F2]/75 p-6 lg:col-span-6"
          >
            <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.14em] text-[#146B55] uppercase">
              <span>UAV Flight &amp; Topographic Contours</span>
              <span>DGPS · Total Station</span>
            </div>

            <svg
              viewBox="0 0 560 220"
              className="mt-3 h-56 w-full"
              fill="none"
              aria-hidden="true"
            >
              {/* Topographic contour lines */}
              <path
                data-contour-path="true"
                d="M12 174 C95 126, 180 192, 280 144 C370 100, 455 152, 548 96"
                stroke="#25A687"
                strokeWidth="2.2"
              />
              <path
                data-contour-path="true"
                d="M12 138 C110 88, 200 154, 296 106 C390 62, 465 114, 548 64"
                stroke="#146B55"
                strokeOpacity="0.75"
                strokeWidth="2.2"
              />
              <path
                data-contour-path="true"
                d="M12 102 C125 58, 220 112, 315 70 C410 28, 475 76, 548 36"
                stroke="#25A687"
                strokeOpacity="0.55"
                strokeWidth="1.8"
              />
              {/* Alignment centreline */}
              <path
                data-contour-path="true"
                d="M24 194 Q260 124 536 52"
                stroke="#333F6F"
                strokeWidth="2.6"
                strokeDasharray="7 6"
              />

              {/* Survey Control Points */}
              {[
                { x: 96, y: 162 },
                { x: 196, y: 134 },
                { x: 304, y: 104 },
                { x: 418, y: 78 },
                { x: 492, y: 60 },
              ].map((pt, idx) => (
                <g key={idx} data-survey-point={idx}>
                  <circle cx={pt.x} cy={pt.y} r="11" fill="#25A687" fillOpacity="0.25" />
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill="#146B55" />
                </g>
              ))}

              {/* Large Flying UAV Drone with Scanning Cone */}
              <g data-survey-drone="true" transform="translate(445, 42)">
                <polygon
                  points="0,8 -38,95 38,95"
                  fill="#25A687"
                  fillOpacity="0.18"
                />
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
        </div>

        {/* Two Capability Columns */}
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Field Surveys (with image on every card) */}
          <div className="rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/40 p-7 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-[#333F6F]">
              {SURVEY_GEOSPATIAL.fieldSurveys.title}
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#333F6F]/85 sm:text-base">
              {SURVEY_GEOSPATIAL.fieldSurveys.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {SURVEY_GEOSPATIAL.fieldSurveys.items.map((item, idx) => {
                const Icons = [Navigation, MapPin, Compass]
                const Icon = Icons[idx % Icons.length]
                const media = FIELD_MEDIA[idx % FIELD_MEDIA.length]
                return (
                  <div
                    key={item.title}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#25A687]/20 bg-white sm:flex-row"
                  >
                    <div className="h-32 w-full shrink-0 overflow-hidden bg-[#E6F7F2] sm:h-auto sm:w-36">
                      <img
                        src={media.src}
                        alt={media.alt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    </div>
                    <div className="flex items-start gap-3.5 p-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6F7F2] text-[#146B55]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h4 className="font-display text-base font-bold text-[#333F6F]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#333F6F]/85">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Geospatial & Mapping */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#25A687]/25 bg-[#E6F7F2]/40 p-7 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <Layers className="h-6 w-6 text-[#146B55]" />
                <h3 className="font-display text-2xl font-bold text-[#333F6F]">
                  {SURVEY_GEOSPATIAL.geospatial.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#333F6F]/85 sm:text-base">
                {SURVEY_GEOSPATIAL.geospatial.intro}
              </p>

              <div
                data-wipe-reveal="true"
                className="group mt-6 overflow-hidden rounded-2xl border border-[#25A687]/20 bg-white"
              >
                <img
                  data-parallax-img="true"
                  src={aboutTeamImg}
                  alt="Geospatial and CAD mapping workstation with corridor alignment models"
                  className="h-48 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {SURVEY_GEOSPATIAL.geospatial.items.map((item) => (
                  <div
                    key={item.title}
                    className="group overflow-hidden rounded-2xl border border-[#25A687]/20 bg-white p-5 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <h4 className="font-display text-base font-bold text-[#333F6F]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#333F6F]/85">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="group mt-6 overflow-hidden rounded-2xl border border-[#25A687]/20 bg-white">
              <img
                src={heroPanoramicImg}
                alt="Aerial railway and highway corridor mapping view"
                className="h-36 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
