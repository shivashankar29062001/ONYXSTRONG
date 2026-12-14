import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  TrainTrack,
  Radio,
  Zap,
  Route,
  Landmark,
  Compass,
} from 'lucide-react'
import logoImg from '../../assets/logo.png'
import { NAV_LINKS } from '../data/siteContent'
import { SERVICES_NAV_ITEMS } from '../data/servicesData'

const SERVICE_ICONS = {
  TrainTrack,
  Radio,
  Zap,
  Route,
  Landmark,
  Compass,
}

export default function Navbar({ isScrolled = false, isHidden = false }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const closeTimerRef = useRef(null)
  const location = useLocation()

  const handleDesktopEnter = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setDesktopServicesOpen(true)
  }

  const handleDesktopLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setDesktopServicesOpen(false)
    }, 150)
  }

  const closeAllMenus = () => {
    setDesktopServicesOpen(false)
    setMobileServicesOpen(false)
    setMobileOpen(false)
  }

  const isServiceRoute = location.pathname.startsWith('/services/')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        isHidden && !mobileOpen && !desktopServicesOpen
          ? '-translate-y-full'
          : 'translate-y-0'
      } ${
        isScrolled || mobileOpen
          ? 'border-b border-[#25A687]/15 bg-white/95 shadow-[0_6px_28px_-12px_rgba(51,63,111,0.16)] backdrop-blur-md'
          : 'border-b border-transparent bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeAllMenus}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="ONYXSTRONG WORKS PRIVATE LIMITED Home"
        >
          <img
            src={logoImg}
            alt="ONYXSTRONG WORKS Logo"
            className="h-11 w-11 shrink-0 rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="font-display block text-xs font-bold tracking-wider text-[#333F6F] sm:text-sm">
              ONYXSTRONG WORKS
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#146B55] uppercase">
              Private Limited
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            if (item.label === 'Services') {
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={handleDesktopEnter}
                  onMouseLeave={handleDesktopLeave}
                >
                  <button
                    type="button"
                    aria-expanded={desktopServicesOpen}
                    aria-haspopup="true"
                    onClick={() => setDesktopServicesOpen((prev) => !prev)}
                    className={`nav-link-underline inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold transition-colors duration-200 ${
                      isServiceRoute || desktopServicesOpen
                        ? 'text-[#146B55] after:w-full'
                        : 'text-[#333F6F] hover:text-[#146B55]'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        desktopServicesOpen ? 'rotate-180 text-[#146B55]' : ''
                      }`}
                    />
                  </button>

                  {/* Desktop Hover Dropdown */}
                  <div
                    role="menu"
                    aria-label="Engineering Services"
                    className={`absolute top-full left-1/2 mt-4 w-[580px] -translate-x-1/2 rounded-3xl border border-[#25A687]/25 bg-white p-4 shadow-[0_28px_60px_-18px_rgba(51,63,111,0.28)] transition-all duration-200 ease-out ${
                      desktopServicesOpen
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES_NAV_ITEMS.map((service) => {
                        const Icon = SERVICE_ICONS[service.iconName] || TrainTrack
                        const active = location.pathname === `/services/${service.slug}`
                        return (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            role="menuitem"
                            onClick={closeAllMenus}
                            className={`group flex items-start gap-3.5 rounded-2xl p-3.5 transition-colors duration-200 ${
                              active
                                ? 'bg-[#E6F7F2] ring-1 ring-[#25A687]/40'
                                : 'hover:bg-[#E6F7F2]/75'
                            }`}
                          >
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                                active
                                  ? 'bg-[#146B55] text-white'
                                  : 'bg-[#E6F7F2] text-[#146B55] group-hover:bg-[#146B55] group-hover:text-white'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <span className="font-display block text-xs font-bold text-[#333F6F] group-hover:text-[#146B55]">
                                {service.name}
                              </span>
                              <span className="mt-1 block truncate text-xs text-[#333F6F]/75">
                                {service.shortDesc}
                              </span>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            }

            const isActive = location.pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeAllMenus}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link-underline text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#146B55] after:w-full'
                    : 'text-[#333F6F] hover:text-[#146B55]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            onClick={closeAllMenus}
            data-magnetic="true"
            className="btn-pill-primary hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold lg:inline-flex"
          >
            <span>Request a proposal</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25A687]/30 bg-[#E6F7F2] text-[#146B55] transition-colors hover:bg-[#25A687] hover:text-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#25A687]/15 bg-white px-4 pb-6 pt-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              if (item.label === 'Services') {
                return (
                  <div key={item.to} className="rounded-2xl bg-[#E6F7F2]/40">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-semibold transition-colors ${
                        isServiceRoute ? 'text-[#146B55]' : 'text-[#333F6F] hover:text-[#146B55]'
                      }`}
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#146B55] transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`grid overflow-hidden transition-all duration-300 ease-out ${
                        mobileServicesOpen
                          ? 'grid-rows-[1fr] pb-3 opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="min-h-0 space-y-1 px-2">
                        {SERVICES_NAV_ITEMS.map((service) => {
                          const Icon = SERVICE_ICONS[service.iconName] || TrainTrack
                          const active = location.pathname === `/services/${service.slug}`
                          return (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              onClick={closeAllMenus}
                              className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                                active
                                  ? 'bg-[#E6F7F2] ring-1 ring-[#25A687]/40'
                                  : 'bg-white/85 hover:bg-white'
                              }`}
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F2] text-[#146B55]">
                                <Icon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <span className="font-display block text-xs font-bold text-[#333F6F]">
                                  {service.name}
                                </span>
                                <span className="mt-0.5 block text-xs text-[#333F6F]/75">
                                  {service.shortDesc}
                                </span>
                              </div>
                            </Link>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )
              }

              const isActive = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeAllMenus}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#E6F7F2] text-[#146B55]'
                      : 'text-[#333F6F] hover:bg-[#E6F7F2] hover:text-[#146B55]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}

            <Link
              to="/contact"
              onClick={closeAllMenus}
              className="btn-pill-primary mt-3 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold"
            >
              <span>Request a proposal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
