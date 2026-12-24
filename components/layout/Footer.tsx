import Image from 'next/image'
import Link from 'next/link'

const quickLinks = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Programs & Courses', '/programs'],
  ['Our Labs & Facilities', '/our-labs'],
  ['AI & Robotics Bootcamp', '/bootcamp-workshops'],
  ['Contact Us', '/contact'],
]
const programs = [
  ['STEM Foundations', '(4–6 Yrs)', '/programs/stem-foundations'],
  ['Foundation of Robotics L1', '(7–10)', '/programs/foundation-of-robotics'],
  ['Core Robotics & Coding', '(11–14)', '/programs/core-robotics-coding'],
]

export default function Footer() {
  return (
    <footer className="b-foot">
      <div className="b-wrap">
        <div className="b-foot-grid">
          <div className="b-stack" style={{ '--g': '16px' } as React.CSSProperties}>
            <Image src="/assets/site/logo-white.webp" alt="Branky STEM Labs" width={500} height={197} style={{ width:160, height:'auto', marginLeft:-6 }} />
            <p className="b-p">
              Vadodara&apos;s full-fledged AI, Robotics &amp; Coding centre for ages 4–14, built around hands-on learning, smart labs and real technology exposure.
            </p>
            {/* TODO: add social links when accounts are live */}
            <a href="https://wa.me/919104401104" target="_blank" rel="noopener noreferrer" className="b-btn">WhatsApp Us</a>
          </div>

          <div>
            <h2>Quick Links</h2>
            <ul>{quickLinks.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
          </div>

          <div>
            <h2>Programs</h2>
            <ul>
              {programs.map(([label, age, href]) => <li key={href}><Link href={href}>{label} <span className="b-nowrap">{age}</span></Link></li>)}
              <li><Link href="/contact" className="b-foot-cta">Book Free Demo</Link></li>
            </ul>
          </div>

          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href="https://maps.app.goo.gl/h4HwoN54xdgM5zEL6" target="_blank" rel="noopener noreferrer">
                  A-5, Shivangi Society, Opp. Time Square, Ashwamegh Nagar, Tandalja, <span className="b-nowrap">Vadodara – 390020</span>
                </a>
              </li>
              <li><a href="tel:+919104401104">+91 91044 01104</a></li>
              <li><a href="tel:+917567878715">+91 75678 78715</a></li>
              <li><a href="mailto:brankystemlab@gmail.com">brankystemlab@gmail.com</a></li>
              <li><span>Mon–Sat 5PM – 7PM</span></li>
            </ul>
          </div>
        </div>
        <p className="b-copy">© 2026 Branky STEM Labs. All rights reserved.</p>
      </div>
    </footer>
  )
}
