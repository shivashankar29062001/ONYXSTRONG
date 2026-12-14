import { useRef } from 'react'
import controlRoomImg from '../../assets/interlocking-control-room.webp'
import PageHero from '../components/PageHero'
import SoftwareExpertise from '../components/SoftwareExpertise'
import InfrastructureStrip from '../components/InfrastructureStrip'
import { SOFTWARE_EXPERTISE } from '../data/siteContent'
import { usePageAnimations } from '../hooks/usePageAnimations'

export default function SoftwarePage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef, 'software')

  return (
    <main ref={pageRef}>
      <PageHero
        eyebrow="Engineering Toolchain"
        title={SOFTWARE_EXPERTISE.title}
        description={SOFTWARE_EXPERTISE.intro}
        imageSrc={controlRoomImg}
        imageAlt="Digital engineering and railway interlocking control workstation"
      />
      <SoftwareExpertise />
      <InfrastructureStrip />
    </main>
  )
}
