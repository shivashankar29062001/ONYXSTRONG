import bridgeViaductImg from '../../assets/bridge-viaduct.webp'
import railwayBridgeArchImg from '../../assets/railway-bridge-arch.webp'
import heroPanoramicImg from '../../assets/hero-panoramic.webp'
import highwayCorridorImg from '../../assets/highway-corridor.webp'
import { BRIDGES_STRUCTURES } from '../data/siteContent'

const BRIDGE_CARD_MEDIA = [
  {
    src: railwayBridgeArchImg,
    alt: 'Steel truss and concrete pier railway bridge spanning a river valley',
  },
  {
    src: heroPanoramicImg,
    alt: 'Elevated concrete flyover bridge crossing next to multi-track railway corridor',
  },
  {
    src: highwayCorridorImg,
    alt: 'Lined cross-drainage channels and embankment drainage engineering',
  },
  {
    src: bridgeViaductImg,
    alt: 'Modern concrete-pier and steel-girder railway viaduct structure',
  },
]

export default function BridgesStructures() {
  return (
    <section
      id="bridges"
      data-station="05"
      data-station-label="Bridges & Structures"
      className="relative bg-[#E6F7F2] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & SVG Bridge Line-Drawing */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
              Structural Engineering
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
              {BRIDGES_STRUCTURES.title}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#333F6F]/85 sm:text-base">
              {BRIDGES_STRUCTURES.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Technical SVG Bridge Line-Drawing */}
            <div className="mt-7 rounded-3xl border border-[#25A687]/30 bg-white p-5 shadow-xs">
              <div className="mb-2 flex items-center justify-between text-[11px] font-bold tracking-[0.14em] text-[#146B55] uppercase">
                <span>Structural Span Schematic</span>
                <span>GAD / Substructure / Superstructure</span>
              </div>
              <svg
                data-bridge-svg="true"
                viewBox="0 0 640 150"
                className="h-36 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  data-bridge-stroke="true"
                  d="M16 132 H624"
                  stroke="#25A687"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <path
                  data-bridge-stroke="true"
                  d="M28 52 H612 M28 64 H612"
                  stroke="#333F6F"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  data-bridge-stroke="true"
                  d="M44 40 H596 M44 40 V52 M120 40 V52 M200 40 V52 M280 40 V52 M360 40 V52 M440 40 V52 M520 40 V52 M596 40 V52"
                  stroke="#25A687"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  data-bridge-stroke="true"
                  d="M90 132 C110 72, 230 72, 250 132 M250 132 C270 72, 370 72, 390 132 M390 132 C410 72, 530 72, 550 132"
                  stroke="#146B55"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  data-bridge-stroke="true"
                  d="M84 64 V132 M96 64 V132 M244 64 V132 M256 64 V132 M384 64 V132 M396 64 V132 M544 64 V132 M556 64 V132"
                  stroke="#333F6F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  data-bridge-stroke="true"
                  d="M44 52 L120 40 L200 52 L280 40 L360 52 L440 40 L520 52 L596 40"
                  stroke="#25A687"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Right Large Feature Bridge Image */}
          <div className="lg:col-span-6">
            <div
              data-wipe-reveal="true"
              className="group overflow-hidden rounded-3xl border border-[#25A687]/25 bg-white shadow-[0_24px_48px_-22px_rgba(20,107,85,0.28)]"
            >
              <img
                data-parallax-img="true"
                src={railwayBridgeArchImg}
                alt="Steel truss railway bridge spanning across a green river valley"
                className="h-72 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-96"
              />
            </div>
          </div>
        </div>

        {/* 4 Structural Cards — each with a large real photo */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRIDGES_STRUCTURES.cards.map((card, index) => {
            const media = BRIDGE_CARD_MEDIA[index % BRIDGE_CARD_MEDIA.length]
            return (
              <article
                key={card.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#25A687]/25 bg-white shadow-xs transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div
                  data-wipe-reveal="true"
                  className="h-44 w-full overflow-hidden bg-[#E6F7F2]"
                >
                  <img
                    data-parallax-img="true"
                    src={media.src}
                    alt={media.alt}
                    className="h-full w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-base font-bold text-[#333F6F] sm:text-lg">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#333F6F]/85">
                    {card.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
