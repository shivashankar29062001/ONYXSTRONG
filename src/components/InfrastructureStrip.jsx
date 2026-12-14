import heroPanoramicImg from '../../assets/hero-panoramic.webp'
import sidingYardImg from '../../assets/railway-siding-yard.webp'
import trackLayingImg from '../../assets/track-laying.webp'
import signallingMastImg from '../../assets/signalling-mast.webp'
import oheElectrificationImg from '../../assets/ohe-electrification.webp'
import highwayCorridorImg from '../../assets/highway-corridor.webp'
import railwayBridgeImg from '../../assets/railway-bridge-arch.webp'
import droneSurveyImg from '../../assets/drone-survey-terrain.webp'

const GALLERY_STRIP = [
  { src: heroPanoramicImg, label: 'Rail & Highway Corridors' },
  { src: sidingYardImg, label: 'Railway Siding Yards' },
  { src: trackLayingImg, label: 'Track Geometry & Alignment' },
  { src: signallingMastImg, label: 'Signalling & S&T Systems' },
  { src: oheElectrificationImg, label: '25kV OHE Electrification' },
  { src: highwayCorridorImg, label: 'Roads & Cross Drainage' },
  { src: railwayBridgeImg, label: 'Bridges & Viaducts' },
  { src: droneSurveyImg, label: 'UAV & Geospatial Surveys' },
]

export default function InfrastructureStrip() {
  return (
    <section
      aria-label="Engineering disciplines visual showcase"
      className="overflow-hidden border-y border-[#25A687]/20 bg-white py-10"
    >
      <div className="marquee-wrapper relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
        />

        <div className="marquee-track-images gap-5 px-4">
          {[...GALLERY_STRIP, ...GALLERY_STRIP].map((item, idx) => (
            <figure
              key={`${item.label}-${idx}`}
              className="group relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl border border-[#25A687]/25 bg-[#E6F7F2] sm:h-52 sm:w-84"
            >
              <img
                src={item.src}
                alt={item.label}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-white/92 px-3.5 py-2 text-xs font-bold text-[#333F6F] shadow-xs backdrop-blur-xs">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
