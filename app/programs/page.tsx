import type { Metadata } from 'next'
import PageHeader from '@/components/ui/PageHeader'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProgramsIntro from '@/components/sections/ProgramsIntro'
import ProgressStepsSection from '@/components/sections/ProgressStepsSection'
import FreeDemoStrip from '@/components/sections/FreeDemoStrip'
import RevealObserver from '@/components/ui/RevealObserver'
import Image from 'next/image'
import Link from 'next/link'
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

        <section id="programs" className="b-sec" style={{ paddingBottom:24 }}>
          <div className="b-wrap"><ProgramsIntro /></div>
        </section>
        {programs.map((p, i) => (
          <section key={p.slug} className="b-sec b-prow">
            <div className={`b-wrap b-two${i % 2 ? ' b-flip' : ''}`}>
              <div className="b-stack b-rv" style={{ '--g': '20px' } as React.CSSProperties}>
                <div className="b-age">{p.age.split(' ')[0]}<span> Years</span></div>
                <h2 className="b-h2">{p.title}</h2>
                <strong style={{ fontSize:18 }}>{p.duration}</strong>
                <p className="b-p">{p.shortDescription}</p>
                <Link href={`/programs/${p.slug}`} className="b-btn b-btn-line">Know More →</Link>
              </div>
              <div className="b-rv"><Image className="b-img" src={p.photo} alt={p.photoAlt} width={1000} height={800} /></div>
            </div>
          </section>
        ))}
        <ProgressStepsSection />
        <FreeDemoStrip />
      </main>
      <Footer />
    </div>
  )
}
