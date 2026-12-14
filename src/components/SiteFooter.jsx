import { Link } from 'react-router-dom'
import logoImg from '../../assets/logo.png'
import { COMPANY_INFO } from '../data/siteContent'
import { SERVICES_NAV_ITEMS } from '../data/servicesData'

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#25A687]/20 bg-[#E6F7F2]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={logoImg}
                alt="ONYXSTRONG WORKS Logo"
                className="h-11 w-11 rounded-full object-contain"
              />
              <div>
                <span className="font-display block text-sm font-bold text-[#333F6F]">
                  {COMPANY_INFO.name}
                </span>
                <span className="block text-xs font-semibold text-[#146B55]">
                  Railways · Roads · Infrastructure
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#333F6F]/85 sm:text-sm">
              Engineering Consultancy delivering technically sound, cost-effective, and standards-compliant infrastructure solutions across India.
            </p>
          </div>

          {/* Pages */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider text-[#146B55] uppercase">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold text-[#333F6F]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#146B55]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#146B55]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/software" className="transition-colors hover:text-[#146B55]">
                  Software
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="transition-colors hover:text-[#146B55]">
                  Why Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#146B55]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-wider text-[#146B55] uppercase">
              Services
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm font-semibold text-[#333F6F] sm:grid-cols-2">
              {SERVICES_NAV_ITEMS.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#146B55]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#25A687]/20 pt-6 text-xs font-semibold text-[#333F6F]/80 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {COMPANY_INFO.name}
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-[#146B55]">
            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
              {COMPANY_INFO.email}
            </a>
            <span>{COMPANY_INFO.phones[0]}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
