import { useRef } from 'react'
import heroCorridorImg from '../../assets/hero-rail-corridor.webp'
import PageHero from '../components/PageHero'
import WhoWeAre from '../components/WhoWeAre'
import VisionMission from '../components/VisionMission'
import { usePageAnimations } from '../hooks/usePageAnimations'

export default function AboutPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef, 'about')

  return (
    <main ref={pageRef}>
      <PageHero
        eyebrow="About Us"
        title="Multidisciplinary Railway & Infrastructure Consultancy"
        description="Delivering technically sound, economically viable, and standards-compliant engineering solutions across the full project lifecycle."
        imageSrc={heroCorridorImg}
        imageAlt="Modern multi-track railway corridor and industrial rail siding in morning daylight"
      />
      <WhoWeAre />
      <VisionMission />
    </main>
  )
}
