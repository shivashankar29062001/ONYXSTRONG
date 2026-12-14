import { CheckCircle2, Users } from 'lucide-react'
import aboutTeamImg from '../../assets/about-team-work.webp'
import { WHO_WE_ARE } from '../data/siteContent'

export default function WhoWeAre() {
  return (
    <section
      id="about"
      data-station="01"
      data-station-label="Who We Are"
      className="relative bg-[#E6F7F2] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Text + Large Team Engineering Photo */}
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
              About the Consultancy
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#333F6F] sm:text-4xl">
              {WHO_WE_ARE.title}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#333F6F]/90 sm:text-lg">
              {WHO_WE_ARE.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Large Team at Work Image with Wipe Reveal & Parallax */}
            <div
              data-wipe-reveal="true"
              className="group mt-8 overflow-hidden rounded-3xl border border-[#25A687]/30 bg-white shadow-[0_24px_48px_-22px_rgba(20,107,85,0.28)]"
            >
              <img
                data-parallax-img="true"
                src={aboutTeamImg}
                alt="Multidisciplinary engineers reviewing railway alignment blueprints and CAD corridor geometry"
                className="h-64 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-80"
              />
            </div>
          </div>

          {/* Right Column: Core Commitment & Team Composition */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#146B55] p-7 text-white shadow-[0_24px_48px_-20px_rgba(20,107,85,0.4)] sm:p-9">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#9EE8D5] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#25A687]" />
                <span>{WHO_WE_ARE.commitmentTitle}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/95 sm:text-base">
                {WHO_WE_ARE.commitmentText}
              </p>

              <div className="my-7 h-px w-full bg-white/20" />

              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-[#9EE8D5]" />
                <h3 className="font-display text-lg font-bold text-white">
                  {WHO_WE_ARE.teamTitle}
                </h3>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-1">
                {WHO_WE_ARE.teamRoles.map((role) => (
                  <li
                    key={role}
                    data-team-pill="true"
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-transform duration-200 hover:translate-x-1"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9EE8D5]" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
