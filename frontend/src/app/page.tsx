import VerdaAgo from '@/components/ui/verdaago-agriculture-hero'
import { AboutSection } from '@/components/AboutSection'
import { AgriculturalSupportSection } from '@/components/AgriculturalSupportSection'
import { CaseStudiesSection } from '@/components/CaseStudiesSection'
import { FarmSolutionsSection } from '@/components/FarmSolutionsSection'
import { FieldToFutureSection } from '@/components/FieldToFutureSection'
import { FooterSection } from '@/components/FooterSection'
import { LatestNewsSection } from '@/components/LatestNewsSection'

export default function Page() {
  return (
    <VerdaAgo
      brand="VerdaAgo"
      logo={{
        src: '/verdaago-wordmark.png',
        alt: 'VerdaAgo',
        width: 600,
        height: 137,
      }}
      farmer={{
        src: '/farmer.png',
        alt: 'Farmer in the field',
        width: 260,
        height: 300,
        hoverSrc: '/farmer-hover.png',
      }}
      navLinks={[
        { label: 'Home', href: '#top' },
        { label: 'Pages', href: '#pages' },
        { label: 'Blog', href: '#blog' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Shop', href: '#shop' },
        { label: 'Contacts', href: '#contact' },
      ]}
      copy={{
        headline: ['Rooted in', 'the Land'],
        description: [
          'We are committed to growing more than crops —',
          "we're growing a better future for people, communities, and the planet.",
        ],
        navCta: { label: 'Get In Touch', href: '#contact' },
        primaryCta: { label: 'Explore Solutions', href: '#solutions' },
        secondaryCta: { label: 'Learn More', href: '#about' },
      }}
      footer={<FooterSection />}
    >
      <div id="pages" className="scroll-mt-20" />
      <AboutSection />
      <div id="shop" className="scroll-mt-20" />
      <FarmSolutionsSection />
      <FieldToFutureSection />
      <AgriculturalSupportSection />
      <div id="portfolio" className="scroll-mt-20" />
      <CaseStudiesSection />
      <LatestNewsSection />
    </VerdaAgo>
  )
}
