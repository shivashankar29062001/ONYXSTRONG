import { useState } from 'react'
import { Mail, MapPin, Phone, Globe, Send } from 'lucide-react'
import logoImg from '../../assets/logo.png'
import heroCorridorImg from '../../assets/hero-rail-corridor.webp'
import { COMPANY_INFO, NAV_LINKS, VISION_MISSION } from '../data/siteContent'

export default function ContactFooter() {
  const [formState, setFormState] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    area: VISION_MISSION.areas[0],
    details: '',
  })
  const [submittedNotice, setSubmittedNotice] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      `Proposal Request: ${formState.area} — ${formState.organisation || formState.name}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${formState.name}`,
        `Organisation: ${formState.organisation || 'N/A'}`,
        `Email: ${formState.email}`,
        `Phone: ${formState.phone || 'N/A'}`,
        `Area of Interest: ${formState.area}`,
        '',
        'Project Requirements:',
        formState.details,
      ].join('\n')
    )

    setSubmittedNotice(true)
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`
  }

  return (
    <footer
      id="contact"
      data-station="10"
      data-station-label="Contact"
      className="bg-white pt-20 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pl-20 lg:pr-8 xl:pl-24 2xl:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Form */}
          <div className="rounded-3xl border border-[#25A687]/30 bg-[#E6F7F2]/55 p-7 sm:p-9 lg:col-span-7">
            <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#146B55] uppercase">
              Get in Touch
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#333F6F] sm:text-3xl">
              Request a Technical Proposal
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#333F6F]/85">
              Share your project scope below to prepare an enquiry for our engineering consultancy team.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-[#333F6F] uppercase">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#25A687]/35 bg-white px-4 py-2.5 text-sm text-[#333F6F] focus:border-[#146B55] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="organisation"
                    className="block text-xs font-bold text-[#333F6F] uppercase"
                  >
                    Organisation
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    value={formState.organisation}
                    onChange={handleChange}
                    placeholder="Company or agency"
                    className="mt-1.5 w-full rounded-xl border border-[#25A687]/35 bg-white px-4 py-2.5 text-sm text-[#333F6F] focus:border-[#146B55] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-[#333F6F] uppercase">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#25A687]/35 bg-white px-4 py-2.5 text-sm text-[#333F6F] focus:border-[#146B55] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-[#333F6F] uppercase">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="+91-..."
                    className="mt-1.5 w-full rounded-xl border border-[#25A687]/35 bg-white px-4 py-2.5 text-sm text-[#333F6F] focus:border-[#146B55] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="area" className="block text-xs font-bold text-[#333F6F] uppercase">
                  Area of Expertise
                </label>
                <select
                  id="area"
                  name="area"
                  value={formState.area}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-xl border border-[#25A687]/35 bg-white px-4 py-2.5 text-sm text-[#333F6F] focus:border-[#146B55] focus:outline-none"
                >
                  {VISION_MISSION.areas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="details" className="block text-xs font-bold text-[#333F6F] uppercase">
                  Project Requirements *
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  value={formState.details}
                  onChange={handleChange}
                  placeholder="Briefly describe your siding, corridor, survey, or structural engineering scope..."
                  className="mt-1.5 w-full rounded-xl border border-[#25A687]/35 bg-white px-4 py-2.5 text-sm text-[#333F6F] focus:border-[#146B55] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  data-magnetic="true"
                  className="btn-pill-primary inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>Open Email to {COMPANY_INFO.email}</span>
                </button>
                <p className="text-xs leading-snug font-medium text-[#146B55]">
                  Clicking this button opens your default email app with a pre-filled message to{' '}
                  <span className="font-bold">{COMPANY_INFO.email}</span>.
                </p>
              </div>

              {submittedNotice && (
                <p className="rounded-xl border border-[#25A687]/40 bg-white px-4 py-3 text-xs font-semibold text-[#146B55]">
                  Your email client should open with your pre-filled proposal request. If it did not open, please email{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="underline">
                    {COMPANY_INFO.email}
                  </a>{' '}
                  directly.
                </p>
              )}
            </form>
          </div>

          {/* Direct Contact Details */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#25A687]/25 bg-white p-7 sm:p-9 lg:col-span-5">
            <div>
              <div
                data-wipe-reveal="true"
                className="group mb-6 overflow-hidden rounded-2xl border border-[#25A687]/20 bg-[#E6F7F2]"
              >
                <img
                  data-parallax-img="true"
                  src={heroCorridorImg}
                  alt="Railway corridor and siding infrastructure"
                  className="h-40 w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-[#333F6F]">
                {COMPANY_INFO.name}
              </h3>
              <p className="mt-2 text-sm text-[#333F6F]/80">
                Engineering Consultancy for Railways, Roads &amp; Infrastructure across India.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F7F2] text-[#146B55]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="space-y-1 text-sm font-semibold text-[#333F6F]">
                    {COMPANY_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                        className="block transition-colors hover:text-[#146B55]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F7F2] text-[#146B55]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-bold text-[#146B55] underline decoration-[#25A687]/60 underline-offset-4 hover:text-[#333F6F]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F7F2] text-[#146B55]">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <a
                      href={`https://${COMPANY_INFO.website}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-[#146B55] underline decoration-[#25A687]/60 underline-offset-4 hover:text-[#333F6F]"
                    >
                      {COMPANY_INFO.website}
                    </a>
                  </div>
                </div>

                {COMPANY_INFO.offices.map((office) => (
                  <div key={office.label} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F7F2] text-[#146B55]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#146B55] uppercase">
                        {office.label}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#333F6F]/90">
                        {office.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-[#25A687]/20 bg-[#E6F7F2]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="ONYXSTRONG WORKS Logo"
              className="h-9 w-9 rounded-full object-contain"
            />
            <span className="text-xs font-semibold text-[#333F6F]">
              © {new Date().getFullYear()} {COMPANY_INFO.name}
            </span>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold text-[#146B55] transition-colors hover:text-[#333F6F]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
