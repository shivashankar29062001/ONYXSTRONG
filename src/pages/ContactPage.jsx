import { useRef } from 'react'
import oheElectrificationImg from '../../assets/ohe-electrification.webp'
import PageHero from '../components/PageHero'
import ContactFooter from '../components/ContactFooter'
import { usePageAnimations } from '../hooks/usePageAnimations'

export default function ContactPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef, 'contact')

  return (
    <main ref={pageRef}>
      <PageHero
        eyebrow="Contact & Offices"
        title="Discuss Your Infrastructure Project"
        description="Connect with ONYXSTRONG WORKS PRIVATE LIMITED for railway sidings, industrial rail connectivity, S&T, OHE, roads, bridges, and geospatial survey proposals."
        imageSrc={oheElectrificationImg}
        imageAlt="25kV railway overhead electrification portal frames and ballasted tracks"
        showCta={false}
      />
      <ContactFooter />
    </main>
  )
}
