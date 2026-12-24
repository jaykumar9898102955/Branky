import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageHeader from '@/components/ui/PageHeader'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FreeDemoStrip from '@/components/sections/FreeDemoStrip'
import TickList from '@/components/ui/TickList'
import Image from 'next/image'
import Link from 'next/link'
import { programs, getProgramBySlug } from '@/lib/programs-data'

export function generateStaticParams() {
  return programs.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const program = getProgramBySlug(slug)
  if (!program) return {}

  const title = `${program.title} (Ages ${program.age}) — Branky STEM Labs Vadodara`
  const description = program.shortDescription

  return {
    title,
    description,
    alternates: { canonical: `https://brankystemlab.com/programs/${program.slug}` },
    openGraph: {
      title,
      description,
      url: `/programs/${program.slug}`,
      images: [{ url: '/assets/brand-banner.png', width: 1200, height: 630, alt: `${program.title} — Branky STEM Labs Vadodara` }],
    },
    twitter: {
      title,
      description,
      images: ['/assets/brand-banner.png'],
    },
  }
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const program = getProgramBySlug(slug)
  if (!program) notFound()

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: program.title,
    description: program.description,
    url: `https://brankystemlab.com/programs/${program.slug}`,
    image: `https://brankystemlab.com${program.img}`,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Branky STEM Labs',
      url: 'https://brankystemlab.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'A-5, Shivangi Society, Opp. Time Square, Ashwamegh Nagar, Tandalja',
        addressLocality: 'Vadodara',
        addressRegion: 'Gujarat',
        postalCode: '390020',
        addressCountry: 'IN',
      },
    },
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'student',
      audienceType: `Children aged ${program.age}`,
    },
    timeRequired: program.durationISO,
    teaches: program.teaches,
    educationalLevel: program.age.startsWith('4') ? 'Beginner' : program.age.startsWith('7') ? 'Elementary' : 'Intermediate',
    inLanguage: 'en-IN',
    locationCreated: {
      '@type': 'Place',
      name: 'Branky STEM Labs',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vadodara',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://brankystemlab.com' },
      { '@type': 'ListItem', position: 2, name: 'Programs', item: 'https://brankystemlab.com/programs' },
      { '@type': 'ListItem', position: 3, name: program.title, item: `https://brankystemlab.com/programs/${program.slug}` },
    ],
  }

  const facts = [
    ['Age Group', program.age],
    ['Duration', program.duration],
    ['Batch Size', '8–12 Students'],
    ['Location', 'Tandalja, Vadodara'],
  ]

  return (
    <div className="b-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main>
        <PageHeader
          tag={`Ages ${program.age} · ${program.duration}`}
          title={program.title}
          text={program.description}
          image={{ src: program.photo, alt: program.photoAlt, width: 1000, height: 800 }}
          crumb={
            <nav aria-label="Breadcrumb" className="b-crumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-hidden="true">›</li>
                <li><Link href="/programs">Programs</Link></li>
                <li aria-hidden="true">›</li>
                <li aria-current="page">{program.title}</li>
              </ol>
            </nav>
          }
        >
          <Link href="/programs" className="btn btn-outline btn-lg">All Programs</Link>
        </PageHeader>

        {/* Curriculum */}
        <section className="b-sec">
          <div className="b-wrap b-two b-top" style={{ '--cols': 'minmax(0,1fr) minmax(0,1.5fr)' } as React.CSSProperties}>
            <div className="b-stack b-rv" style={{ '--g': '14px' } as React.CSSProperties}>
              <div className="b-tag">Curriculum</div>
              <h2 className="b-h2">What Students Learn &amp; Build</h2>
            </div>
            <ol className="b-rows">
              {program.curriculum.map((item, i) => (
                <li key={item} className="b-rv"><span className="b-n" aria-hidden="true">{i + 1}</span><span>{item}</span></li>
              ))}
            </ol>
          </div>
        </section>

        {/* Outcomes */}
        <section className="b-sec b-blue b-on-blue">
          <div className="b-wrap b-two">
            <div className="b-rv">
              <Image className="b-img" src={program.buildPhoto.src} alt={program.buildPhoto.alt} width={program.buildPhoto.width} height={program.buildPhoto.height} style={{ maxWidth: 460 }} />
            </div>
            <div className="b-stack b-rv" style={{ '--g': '26px' } as React.CSSProperties}>
              <div className="b-tag">Outcomes</div>
              <h2 className="b-h2">Skills Your Child Walks Away With</h2>
              <TickList items={program.outcomes} />
              <dl className="b-facts">
                {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="b-sec b-pale" style={{ paddingBlock: 'clamp(52px,6vw,80px)' }}>
          <div className="b-wrap b-stack b-rv">
            <h2 className="b-h2">Ready to get started?</h2>
            <p className="b-p" style={{ maxWidth: 700 }}>
              Book a free demo session at Branky STEM Labs in Vadodara and let your child experience hands-on robotics and technology learning firsthand.
            </p>
            <div className="b-btns">
              <Link href="/contact" className="b-btn b-btn-blue">Book Free Demo →</Link>
              <Link href="/programs" className="b-btn b-btn-line">Explore All Programs</Link>
            </div>
          </div>
        </section>

        <FreeDemoStrip />
      </main>
      <Footer />
    </div>
  )
}
