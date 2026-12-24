import type { Metadata } from 'next'
import PageHeader from '@/components/ui/PageHeader'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProgramsSection from '@/components/sections/ProgramsSection'
import ProgressStepsSection from '@/components/sections/ProgressStepsSection'
import FreeDemoStrip from '@/components/sections/FreeDemoStrip'
import RevealObserver from '@/components/ui/RevealObserver'
import { programs } from '@/lib/programs-data'

export const metadata: Metadata = {
  title: 'Programs & Courses — Branky STEM Labs Vadodara',
  description: 'Age-wise robotics, AI, coding and STEM programs for children aged 4–14 in Vadodara. 5 structured courses from beginner to advanced.',
  alternates: { canonical: 'https://brankystemlab.com/programs' },
  openGraph: {
    title: 'Programs & Courses — Branky STEM Labs Vadodara',
    description: 'Age-wise robotics, AI, coding and STEM programs for children aged 4–14 in Vadodara. 5 structured courses from beginner to advanced.',
    url: '/programs',
    images: [{ url: '/assets/brand-banner.png', width: 1200, height: 630, alt: 'Branky STEM Labs Programs — Robotics, AI & Coding for Kids in Vadodara' }],
  },
  twitter: {
    title: 'Programs & Courses — Branky STEM Labs Vadodara',
    description: 'Age-wise robotics, AI, coding and STEM programs for children aged 4–14 in Vadodara. 5 structured courses from beginner to advanced.',
    images: ['/assets/brand-banner.png'],
  },
}

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Robotics, AI & Coding Programs for Kids — Branky STEM Labs Vadodara',
  description: 'Age-wise STEM programs for children aged 4–14 in Vadodara covering robotics, AI, coding and IoT.',
  numberOfItems: programs.length,
  itemListElement: programs.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Course',
      name: p.title,
      description: p.shortDescription,
      url: `https://brankystemlab.com/programs/${p.slug}`,
      provider: {
        '@type': 'EducationalOrganization',
        name: 'Branky STEM Labs',
        url: 'https://brankystemlab.com',
      },
      audience: {
        '@type': 'EducationalAudience',
        audienceType: `Children aged ${p.age}`,
      },
    },
  })),
}

export default function ProgramsPage() {
  return (
    <div className="b-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <RevealObserver />
      <Navbar />
      <main>
        <PageHeader
          tag="Programs at Branky STEM Labs"
          title={<>Robotics, AI &amp; Coding Programs for Kids <span className="b-nowrap">(Ages 4–14)</span> in Vadodara</>}
          image={{ src:'/assets/site/lab-workbench.webp', alt:'Children building robots around a long blue workbench', width:1000, height:888 }}
        />

        <ProgramsSection />
        <ProgressStepsSection />
        <FreeDemoStrip />
      </main>
      <Footer />
    </div>
  )
}
