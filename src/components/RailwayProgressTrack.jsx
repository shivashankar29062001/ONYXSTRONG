import { useEffect, useState } from 'react'

const STATIONS = [
  { id: 'about', code: '01', label: 'About' },
  { id: 'services', code: '02', label: 'Railway' },
  { id: 'signalling', code: '03', label: 'S&T' },
  { id: 'ohe-roads', code: '04', label: 'OHE & Roads' },
  { id: 'bridges', code: '05', label: 'Bridges' },
  { id: 'survey', code: '06', label: 'Survey' },
  { id: 'software', code: '07', label: 'Software' },
  { id: 'why-us', code: '08', label: 'Why Us' },
  { id: 'vision', code: '09', label: 'Vision' },
  { id: 'contact', code: '10', label: 'Contact' },
]

export default function RailwayProgressTrack({
  progress = 0,
  activeIndex = -1,
  visible = true,
}) {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const clamped = Math.max(0, Math.min(1, progress))
  const trackLength = 600
  const dashOffset = reducedMotion ? 0 : trackLength * (1 - clamped)
  const trainY = 20 + clamped * (trackLength - 40)

  return (
    <>
      {/* Desktop Full-Height Scroll Railway Track & Moving Train */}
      <aside
        aria-label="Page scroll railway track"
        className={`pointer-events-none fixed left-2.5 top-24 bottom-6 z-40 hidden flex-col items-center justify-between transition-opacity duration-300 lg:flex xl:left-4 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex h-full flex-col items-center justify-between rounded-full border border-[#25A687]/35 bg-white/95 px-1.5 py-3 shadow-[0_14px_34px_-14px_rgba(20,107,85,0.28)] backdrop-blur-md">
          <svg
            viewBox="0 0 48 640"
            className="h-full w-9"
            preserveAspectRatio="none"
            fill="none"
          >
            {/* Sleeper ties */}
            {Array.from({ length: 34 }).map((_, idx) => {
              const y = 20 + idx * 18.18
              return (
                <line
                  key={idx}
                  x1="12"
                  y1={y}
                  x2="36"
                  y2={y}
                  stroke="#25A687"
                  strokeOpacity="0.34"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              )
            })}

            {/* Twin parallel rails (background) */}
            <line
              x1="19"
              y1="20"
              x2="19"
              y2="620"
              stroke="#333F6F"
              strokeOpacity="0.18"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="29"
              y1="20"
              x2="29"
              y2="620"
              stroke="#333F6F"
              strokeOpacity="0.18"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Twin parallel rails (drawn dynamically with scroll) */}
            <line
              x1="19"
              y1="20"
              x2="19"
              y2="620"
              stroke="#25A687"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray={trackLength}
              strokeDashoffset={dashOffset}
            />
            <line
              x1="29"
              y1="20"
              x2="29"
              y2="620"
              stroke="#146B55"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray={trackLength}
              strokeDashoffset={dashOffset}
            />

            {/* Station Nodes */}
            {STATIONS.map((station, idx) => {
              const y = 28 + (idx / (STATIONS.length - 1)) * 584
              const isLit = idx <= activeIndex
              const isCurrent = idx === activeIndex
              return (
                <g key={station.id}>
                  {isCurrent && (
                    <circle cx="24" cy={y} r="13" fill="#25A687" fillOpacity="0.24" />
                  )}
                  <circle
                    cx="24"
                    cy={y}
                    r={isCurrent ? 6.5 : 4.5}
                    fill={isLit ? '#146B55' : '#FFFFFF'}
                    stroke={isLit ? '#25A687' : '#333F6F'}
                    strokeOpacity={isLit ? 1 : 0.4}
                    strokeWidth="2"
                  />
                </g>
              )
            })}

            {/* Articulated Moving Train (Locomotive + Coach) */}
            {!reducedMotion && (
              <g transform={`translate(24, ${trainY})`}>
                {/* Coach */}
                <rect
                  x="-9"
                  y="-30"
                  width="18"
                  height="16"
                  rx="4"
                  fill="#25A687"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <rect x="-5" y="-26" width="10" height="6" rx="1.5" fill="#E6F7F2" />
                {/* Coupler */}
                <line x1="0" y1="-14" x2="0" y2="-10" stroke="#333F6F" strokeWidth="2.5" />
                {/* Locomotive */}
                <rect
                  x="-10"
                  y="-10"
                  width="20"
                  height="26"
                  rx="6"
                  fill="#333F6F"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <rect x="-6" y="-5" width="12" height="7" rx="2" fill="#25A687" />
                <circle cx="0" cy="9" r="3" fill="#9EE8D5" />
                {/* Headlight cone */}
                <polygon
                  points="-5,16 5,16 9,25 -9,25"
                  fill="#25A687"
                  fillOpacity="0.28"
                />
              </g>
            )}
          </svg>

          <span className="mt-1.5 rounded-full bg-[#146B55] px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase">
            {activeIndex >= 0 && STATIONS[activeIndex]
              ? STATIONS[activeIndex].code
              : '00'}
          </span>
        </div>
      </aside>

      {/* Mobile Slim Edge Railway Progress Track (< lg) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed right-1 top-24 bottom-8 z-40 flex w-2.5 flex-col items-center rounded-full border border-[#25A687]/30 bg-white/85 py-1.5 transition-opacity duration-300 lg:hidden ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="relative h-full w-1 overflow-hidden rounded-full bg-[#333F6F]/15">
          <div
            className="h-full w-full rounded-full bg-[#25A687]"
            style={{
              transformOrigin: 'top center',
              transform: `scaleY(${reducedMotion ? 1 : clamped})`,
            }}
          />
        </div>
        {!reducedMotion && (
          <div
            className="absolute left-1/2 h-3.5 w-2 -translate-x-1/2 rounded-full border border-white bg-[#333F6F] shadow-xs"
            style={{
              top: `calc(${clamped * 88 + 4}%)`,
            }}
          />
        )}
      </div>
    </>
  )
}
