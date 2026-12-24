import type { Metadata } from 'next'
import { RobotLine } from '@/components/ui/Robot'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContactCards from '@/components/ui/ContactCards'
import BookingForm from '@/components/ui/BookingForm'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact Us & Book Free Demo — Branky STEM Labs Vadodara',
  description: 'Book a free demo session at Branky STEM Labs Vadodara. Visit A-5 Shivangi Society, Tandalja. Call +91 91044 01104.',
  alternates: { canonical: 'https://brankystemlab.com/contact' },
  openGraph: {
    title: 'Contact Us & Book Free Demo — Branky STEM Labs Vadodara',
    description: 'Book a free demo session at Branky STEM Labs Vadodara. Visit A-5 Shivangi Society, Tandalja. Call +91 91044 01104.',
    url: '/contact',
    images: [{ url: '/assets/brand-banner.png', width: 1200, height: 630, alt: 'Contact Branky STEM Labs Vadodara' }],
  },
  twitter: {
    title: 'Contact Us & Book Free Demo — Branky STEM Labs Vadodara',
    description: 'Book a free demo session at Branky STEM Labs Vadodara. Visit A-5 Shivangi Society, Tandalja. Call +91 91044 01104.',
    images: ['/assets/brand-banner.png'],
  },
}

export default function ContactPage() {
  return (
    <div className="b-page">
      <Navbar />
      <main>
        <header className="b-contact">
          <RobotLine className="b-contact-line" viewBox="0 0 520 320" width={24} stop={24} scale={.9}
            d="M-40 60 C120 40 180 180 320 150 C470 118 400 -20 300 40 C180 120 300 300 520 260" />
          <div className="b-contact-in">
            <div className="b-stack b-load b-on-blue" style={{ gridArea:'info' }}>
              <div className="b-tag">Get in Touch</div>
              <h1 className="b-h1">Start Your Child&apos;s Technology Journey</h1>
              <p className="b-p">For admissions, demos, programs &amp; general inquiries.</p>
            </div>
            <div className="b-photo" style={{ gridArea:'form' }}><BookingForm /></div>
            <div className="b-calls" style={{ gridArea:'calls' }}>
              <div>Call<a href="tel:+919104401104">+91 91044 01104</a></div>
              <div>Call<a href="tel:+917567878715">+91 75678 78715</a></div>
              <div>WhatsApp<a href="https://wa.me/919104401104" target="_blank" rel="noopener noreferrer">Message us</a></div>
              <div>Email<a href="mailto:brankystemlab@gmail.com">brankystemlab@gmail.com</a></div>
              <div>Address
                <a href="https://maps.app.goo.gl/h4HwoN54xdgM5zEL6" target="_blank" rel="noopener noreferrer">
                  A-5, Shivangi Society, Opp. Time Square, Ashwamegh Nagar, Tandalja, <span className="b-nowrap">Vadodara – 390020</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        <section id="demo" className="b-sec">
          <div className="b-wrap">
            <div className="b-map">
              <iframe
                title="Branky STEM Labs location — A-5 Shivangi Society, Tandalja, Vadodara"
                src="https://maps.google.com/maps?q=Branky+STEM+Labs+A-5+Shivangi+Society+Tandalja+Vadodara+390020&output=embed"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <ContactCards />
            <div className="b-strip"><span>Book a Free Demo</span><span>Visit Our Smart Labs</span><span>Explore Our Programs</span></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
