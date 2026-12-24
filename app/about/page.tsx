import type { Metadata } from 'next'
import PageHeader from '@/components/ui/PageHeader'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FacilitySection from '@/components/sections/FacilitySection'
import ProgressStepsSection from '@/components/sections/ProgressStepsSection'
import BeyondProgramsSection from '@/components/sections/BeyondProgramsSection'
import FreeDemoStrip from '@/components/sections/FreeDemoStrip'
import RevealObserver from '@/components/ui/RevealObserver'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us — Branky STEM Labs Vadodara',
  description: 'Learn about Branky STEM Labs — Vadodara\'s AI, Robotics & STEM learning centre for children aged 4–14. Our story, mission and facilities.',
  alternates: { canonical: 'https://brankystemlab.com/about' },
  openGraph: {
    title: 'About Us — Branky STEM Labs Vadodara',
    description: 'Learn about Branky STEM Labs — Vadodara\'s AI, Robotics & STEM learning centre for children aged 4–14. Our story, mission and facilities.',
    url: '/about',
    images: [{ url: '/assets/brand-banner.png', width: 1200, height: 630, alt: 'About Branky STEM Labs Vadodara' }],
  },
  twitter: {
    title: 'About Us — Branky STEM Labs Vadodara',
    description: 'Learn about Branky STEM Labs — Vadodara\'s AI, Robotics & STEM learning centre for children aged 4–14. Our story, mission and facilities.',
    images: ['/assets/brand-banner.png'],
  },
}

export default function AboutPage() {
  return (
    <div className="b-page">
      <RevealObserver />
      <Navbar />
      <main>
        <PageHeader
          tag="About Branky STEM Labs"
          title={<>Building the Next Generation of Tech Creators &amp; Innovators</>}
          image={{ src:'/assets/site/lab-building.webp', alt:'The Branky STEM Labs building in Tandalja, Vadodara', width:1000, height:1150 }}
        />

        {/* Our story */}
        <section className="b-sec">
          <div className="b-wrap b-two" style={{ '--cols': 'minmax(0,1.4fr) minmax(0,1fr)' } as React.CSSProperties}>
            <div className="b-stack b-rv">
              <div className="b-tag">Our Story</div>
              <h2 className="b-h2">Where Technology Meets Imagination</h2>
              <p className="b-p" style={{ color:'var(--ink)', maxWidth:660 }}>
                At Branky STEM Labs, we believe technology is best understood through building, experimenting and hands-on learning. As a newly launched AI, Robotics &amp; STEM learning centre in Vadodara, our mission is to transform curiosity into creation by giving students meaningful exposure to future technologies.
              </p>
              <p className="b-p" style={{ maxWidth:660 }}>
                Through structured programs, expert mentorship, project-based learning and dedicated smart labs, students explore robotics, coding, engineering, AI, electronics, drones, IoT and emerging technologies in an engaging, age-appropriate environment. With advanced equipment, AC smart classrooms, small inclusive batches and practical workspaces, Branky is more than a classroom — it&apos;s a place where children build confidence, solve problems, think creatively and innovate through real-world technology experiences.
              </p>
              <Link href="/contact" className="b-btn b-btn-blue">Book Free Demo →</Link>
            </div>
            <div className="b-rv">
              <Image className="b-img b-story-img" src="/assets/site/model-car.webp" alt="A yellow and green model car" width={900} height={900} />
              <div style={{ marginTop:16 }}>
                <strong style={{ display:'block', fontSize:19 }}>Vadodara&apos;s Newest</strong>
                <span style={{ fontSize:16, color:'var(--body)' }}>STEM Learning Centre</span>
              </div>
            </div>
          </div>
        </section>

        {/* Message for parents */}
        <section className="b-sec b-blue b-on-blue">
          <div className="b-stack b-rv b-letter">
            <div className="b-tag">A Message for Parents</div>
            <h2 className="b-h2">Dear Parents,</h2>
            <p className="b-p">
              Tomorrow&apos;s world will demand more than traditional learning — it will need creators, innovators and problem solvers. At Branky STEM Labs, students gain hands-on exposure to robotics, coding, engineering and future technologies while building creativity, logical thinking, confidence and real-world problem-solving skills.
            </p>
            <p className="b-p">
              Through projects, competitions, workshops and expert mentorship, we help students grow into capable builders, with opportunities to participate in robotics leagues, technology competitions and innovation platforms worldwide.
            </p>
            <p style={{ fontSize:19, lineHeight:1.5 }}><strong>Warm Regards,</strong><br />Team Branky STEM Labs</p>
          </div>
        </section>

        <ProgressStepsSection />
        <BeyondProgramsSection />
        <FacilitySection />
        <FreeDemoStrip />
      </main>
      <Footer />
    </div>
  )
}
