import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Navigation,
  ExternalLink,
  X,
  Compass,
} from 'lucide-react'
import logoImg from '../../assets/logo.png'
import heroCorridorImg from '../../assets/hero-rail-corridor.webp'
import { COMPANY_INFO, NAV_LINKS, VISION_MISSION } from '../data/siteContent'

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return Math.round(R * c * 10) / 10
}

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

  // Map & Directions Modal State
  const [selectedOffice, setSelectedOffice] = useState(null)
  const [originInput, setOriginInput] = useState('')
  const [activeOrigin, setActiveOrigin] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const [geoState, setGeoState] = useState({
    loading: false,
    error: '',
    coords: null,
    distanceKm: null,
  })

  useEffect(() => {
    if (!selectedOffice) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedOffice(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedOffice])

  const openOfficeMap = (office) => {
    setSelectedOffice(office)
    setGeoState((prev) => {
      if (!prev.coords) return { loading: false, error: '', coords: null, distanceKm: null }
      return {
        ...prev,
        error: '',
        distanceKm: calculateDistanceKm(
          prev.coords.lat,
          prev.coords.lng,
          office.coords.lat,
          office.coords.lng
        ),
      }
    })
  }

  const handleUseMyLocation = () => {
    if (!selectedOffice) return
    if (!navigator.geolocation) {
      setGeoState({
        loading: false,
        error: 'Location access is not supported in this browser. Enter your starting city below.',
        coords: null,
        distanceKm: null,
      })
      return
    }

    setGeoState((prev) => ({ ...prev, loading: true, error: '' }))
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude
        const lng = pos.coords.longitude
        const km = calculateDistanceKm(
          lat,
          lng,
          selectedOffice.coords.lat,
          selectedOffice.coords.lng
        )
        const coordString = `${lat.toFixed(5)},${lng.toFixed(5)}`
        setActiveOrigin(coordString)
        setOriginInput('My Current Location')
        setGeoState({
          loading: false,
          error: '',
          coords: { lat, lng },
          distanceKm: km,
        })
      },
      () => {
        setGeoState({
          loading: false,
          error:
            'Could not access your device location. Please enter your starting city or area below.',
          coords: null,
          distanceKm: null,
        })
      },
      { enableHighAccuracy: false, timeout: 8000 }
    )
  }

  const handleOriginSubmit = (event) => {
    event.preventDefault()
    const trimmed = originInput.trim()
    if (!trimmed || trimmed === 'My Current Location') return
    setActiveOrigin(trimmed)
    setGeoState((prev) => ({ ...prev, error: '', distanceKm: null }))
  }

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

  const embedUrl = selectedOffice
    ? activeOrigin
      ? `https://maps.google.com/maps?saddr=${encodeURIComponent(
          activeOrigin
        )}&daddr=${encodeURIComponent(selectedOffice.mapQuery)}&output=embed`
      : `https://maps.google.com/maps?q=${encodeURIComponent(
          selectedOffice.mapQuery
        )}&t=&z=15&ie=UTF8&iwloc=&output=embed`
    : ''

  const directionsUrl = selectedOffice
    ? activeOrigin
      ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
          activeOrigin
        )}&destination=${encodeURIComponent(selectedOffice.mapQuery)}&travelmode=driving`
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          selectedOffice.mapQuery
        )}&travelmode=driving`
    : ''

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

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3.5 px-1">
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

                <div className="flex items-start gap-3.5 px-1">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F7F2] text-[#146B55]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="pt-2">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-bold text-[#146B55] underline decoration-[#25A687]/60 underline-offset-4 hover:text-[#333F6F]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Clickable Office Locations -> opens Map, Distance (km) & Directions Modal */}
                <div className="space-y-3 pt-2">
                  {COMPANY_INFO.offices.map((office) => (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => openOfficeMap(office)}
                      className="group flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border border-[#25A687]/25 bg-[#E6F7F2]/40 p-3.5 text-left transition-all duration-200 hover:border-[#146B55] hover:bg-[#E6F7F2] hover:shadow-xs"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#146B55] shadow-2xs transition-colors group-hover:bg-[#146B55] group-hover:text-white">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold tracking-wider text-[#146B55] uppercase">
                            {office.label}
                          </p>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#146B55] shadow-2xs group-hover:bg-[#146B55] group-hover:text-white">
                            <Navigation className="h-3 w-3" />
                            <span>Map &amp; km</span>
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[#333F6F]/90">
                          {office.address}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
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
                onClick={(e) => {
                  if (location.pathname !== '/' && item.href !== '#contact') {
                    e.preventDefault()
                    navigate(`/${item.href}`)
                  }
                }}
                className="text-xs font-semibold text-[#146B55] transition-colors hover:text-[#333F6F]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Interactive Office Map & Directions Modal */}
      {selectedOffice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="office-map-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#333F6F]/45 p-4 backdrop-blur-xs"
          onClick={() => setSelectedOffice(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#25A687]/35 bg-white p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header & Switcher */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  {COMPANY_INFO.offices.map((office) => (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => openOfficeMap(office)}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                        selectedOffice.id === office.id
                          ? 'bg-[#146B55] text-white'
                          : 'bg-[#E6F7F2] text-[#146B55] hover:bg-[#25A687]/25'
                      }`}
                    >
                      {office.label}
                    </button>
                  ))}
                </div>

                <h3
                  id="office-map-title"
                  className="font-display mt-3 text-xl font-bold text-[#333F6F] sm:text-2xl"
                >
                  {selectedOffice.label}
                </h3>
                <p className="mt-1 text-sm text-[#333F6F]/85">{selectedOffice.address}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOffice(null)}
                aria-label="Close map modal"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E6F7F2] text-[#146B55] transition-colors hover:bg-[#146B55] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Embedded Live Map */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#25A687]/25 bg-[#E6F7F2]">
              <iframe
                title={`${selectedOffice.label} Map`}
                src={embedUrl}
                className="h-64 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Distance & Directions Controls */}
            <div className="mt-5 rounded-2xl border border-[#25A687]/25 bg-[#E6F7F2]/60 p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  disabled={geoState.loading}
                  className="btn-pill-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold sm:text-sm"
                >
                  <Compass className="h-4 w-4 shrink-0" />
                  <span>
                    {geoState.loading
                      ? 'Detecting your location...'
                      : 'Calculate Distance (km) from My Location'}
                  </span>
                </button>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-pill-secondary inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold sm:text-sm"
                >
                  <Navigation className="h-4 w-4 shrink-0 text-[#146B55]" />
                  <span>Open Directions &amp; Road km in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>

              {geoState.distanceKm !== null && (
                <div className="mt-4 rounded-xl border border-[#25A687]/35 bg-white px-4 py-3 text-sm font-semibold text-[#146B55]">
                  Straight-line distance from your location:{' '}
                  <span className="font-display font-bold text-[#333F6F]">
                    {geoState.distanceKm} km
                  </span>{' '}
                  — click{' '}
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    Open Directions &amp; Road km in Google Maps
                  </a>{' '}
                  for live driving route, road distance, and travel time.
                </div>
              )}

              {geoState.error && (
                <p className="mt-3 text-xs font-semibold text-[#333F6F]/80">
                  {geoState.error}
                </p>
              )}

              <form onSubmit={handleOriginSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={originInput}
                  onChange={(e) => setOriginInput(e.target.value)}
                  placeholder="Enter starting city, station, or area (e.g., Hyderabad, Delhi)..."
                  className="flex-1 rounded-full border border-[#25A687]/35 bg-white px-4 py-2 text-sm text-[#333F6F] focus:border-[#146B55] focus:outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#333F6F] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#146B55] sm:text-sm"
                >
                  Show Route on Map
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
