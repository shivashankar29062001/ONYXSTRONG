import { ShieldCheck } from 'lucide-react'
import signallingMastImg from '../../assets/signalling-mast.webp'
import signallingImg from '../../assets/signalling-interlocking.webp'
import controlRoomImg from '../../assets/interlocking-control-room.webp'
import aboutTeamImg from '../../assets/about-team-work.webp'
import { SIGNALLING_TELECOM } from '../data/siteContent'

const CARD_MEDIA = [
  {
    src: controlRoomImg,
    alt: 'Electronic interlocking signalling control room with track routing display',
  },
  {
    src: aboutTeamImg,
    alt: 'Engineers reviewing route locking and railway alignment CAD layouts',
  },
  {
    src: signallingImg,
    alt: 'Trackside railway signal mast and wayside equipment housing',
  },
  {
    src: signallingMastImg,
    alt: 'Galvanized railway signal gantry with glowing green and amber aspects',
  },
]

export default function SignallingTelecom() {
  return (
    <section
      id="signalling"
      data-station="03"
      data-station-label="Signalling & Telecom"
      className="relative bg-[#E6F7F2] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Large Mast Visual */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
              {SIGNALLING_TELECOM.subtitle}
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
              {SIGNALLING_TELECOM.title}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#333F6F]/85 sm:text-base">
              {SIGNALLING_TELECOM.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#25A687]/35 bg-white p-4 shadow-xs">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#146B55]" />
              <p className="text-sm font-semibold leading-relaxed text-[#146B55]">
                {SIGNALLING_TELECOM.complianceNote}
              </p>
            </div>

            <div
              data-wipe-reveal="true"
              className="group mt-6 overflow-hidden rounded-3xl border border-[#25A687]/25 bg-white shadow-sm"
            >
              <img
                data-parallax-img="true"
                src={signallingMastImg}
                alt="Tall galvanized railway signal mast with green and amber aspects"
                className="h-64 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-72"
              />
            </div>
          </div>

          {/* Right 2x2 Signal Cards with Image + Red -> Green Signal Aspect */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {SIGNALLING_TELECOM.cards.map((card, index) => {
              const media = CARD_MEDIA[index % CARD_MEDIA.length]
              return (
                <article
                  key={card.title}
                  data-signal-card={index}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#25A687]/25 bg-white shadow-[0_14px_34px_-22px_rgba(51,63,111,0.28)] transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div
                    data-wipe-reveal="true"
                    className="relative h-44 w-full overflow-hidden bg-[#E6F7F2]"
                  >
                    <img
                      data-parallax-img="true"
                      src={media.src}
                      alt={media.alt}
                      className="h-full w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    {/* Prominent 3-aspect signal housing: transitions Red -> Green */}
                    <div
                      aria-hidden="true"
                      className="absolute top-3 right-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#333F6F] px-3 py-1.5 shadow-lg"
                    >
                      <span
                        data-signal-red={index}
                        className="h-3.5 w-3.5 rounded-full bg-[#EF4444] shadow-[0_0_12px_#EF4444]"
                      />
                      <span
                        data-signal-amber={index}
                        className="h-3.5 w-3.5 rounded-full bg-[#F59E0B]/25"
                      />
                      <span
                        data-signal-green={index}
                        className="h-3.5 w-3.5 rounded-full bg-[#25A687]/25"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="font-display text-xs font-bold tracking-widest text-[#146B55]">
                        S&amp;T 0{index + 1}
                      </span>
                      <h3 className="font-display mt-2 text-lg font-bold text-[#333F6F] sm:text-xl">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#333F6F]/85">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-5 h-1 w-12 rounded-full bg-[#25A687]/40 transition-all duration-300 group-hover:w-20 group-hover:bg-[#146B55]" />
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
