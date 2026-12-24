import type { Metadata } from 'next'
import PageHeader from '@/components/ui/PageHeader'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FacilitySection from '@/components/sections/FacilitySection'
import GallerySection from '@/components/sections/GallerySection'
import FreeDemoStrip from '@/components/sections/FreeDemoStrip'
import RevealObserver from '@/components/ui/RevealObserver'


export const metadata: Metadata = {
  title: 'Our Labs & Facilities — Branky STEM Labs Vadodara',
  description: 'Explore our dedicated robotics lab, AC classrooms, advanced robotics kits, electronics & coding setup, and Robo Soccer Arena in Vadodara.',
  alternates: { canonical: 'https://brankystemlab.com/our-labs' },
  openGraph: {
    title: 'Our Labs & Facilities — Branky STEM Labs Vadodara',
    description: 'Explore our dedicated robotics lab, AC classrooms, advanced robotics kits, electronics & coding setup, and Robo Soccer Arena in Vadodara.',
    url: '/our-labs',
    images: [{ url: '/assets/brand-banner.png', width: 1200, height: 630, alt: 'Branky STEM Labs Facilities and Robotics Lab Vadodara' }],
  },
  twitter: {
    title: 'Our Labs & Facilities — Branky STEM Labs Vadodara',
    description: 'Explore our dedicated robotics lab, AC classrooms, advanced robotics kits, electronics & coding setup, and Robo Soccer Arena in Vadodara.',
    images: ['/assets/brand-banner.png'],
  },
}

export default function OurLabsPage() {
  return (
    <div className="b-page">
      <RevealObserver />
      <Navbar />
      <main>
        <PageHeader
          tag="Our Labs & Facilities"
          title={<>Building the Next Generation of Tech Creators &amp; Innovators</>}
          image={{ src:'/assets/site/robotics-kits.webp', alt:'Open robotics kits on a blue table', width:1000, height:720 }}
        />

        <FacilitySection />
        <GallerySection />
        <FreeDemoStrip />
      </main>
      <Footer />

    </div>
  )
}
