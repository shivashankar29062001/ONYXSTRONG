import { useRef } from 'react'
import railwayBridgeImg from '../../assets/railway-bridge-arch.webp'
import PageHero from '../components/PageHero'
import WhyChooseUs from '../components/WhyChooseUs'
import { WHY_CHOOSE_US } from '../data/siteContent'
import { usePageAnimations } from '../hooks/usePageAnimations'

export default function WhyUsPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef, 'why-us')

  return (
    <main ref={pageRef}>
      <PageHero
        eyebrow="Consultancy Advantage"
        title={WHY_CHOOSE_US.title}
        description={WHY_CHOOSE_US.intro}
        imageSrc={railwayBridgeImg}
        imageAlt="Steel truss railway bridge spanning a river valley in morning daylight"
      />
      <WhyChooseUs />
    </main>
  )
}
