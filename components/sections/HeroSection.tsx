import Image from 'next/image'
import Link from 'next/link'
import { RobotLine } from '@/components/ui/Robot'

const words = 'Shaping the Next Generation of Tech Builders'.split(' ')

export default function HeroSection() {
  return (
    <header id="home" className="b-hero">
      <RobotLine className="b-hero-line" viewBox="0 0 1200 420" width={24} stop={45.5}
        d="M1280 90 C1120 10 960 44 780 50 C600 56 440 70 440 200 C440 310 570 330 650 260 C760 160 900 250 1000 290 C1100 330 1180 330 1280 310" />
      <RobotLine className="b-hero-line-m" viewBox="0 0 400 340" width={20} stop={14} scale={.72}
        d="M-30 110 C10 330 210 330 260 200 C310 80 150 20 130 160 C110 320 330 300 440 180" />

      <div className="b-hero-in">
        <div className="b-hero-copy b-stack b-load b-on-blue">
          <div className="b-tag">Vadodara&apos;s #1 STEM Learning Centre</div>
          <h1 className="b-h1 b-words">
            {words.map((w, i) => <span key={i}><span className="b-kw" style={{ '--i': i } as React.CSSProperties}>{w}</span>{' '}</span>)}
          </h1>
          <p className="b-p">
            A Full-Fledged AI, Robotics &amp; Coding Learning Hub for children aged <strong>4 to 14 years</strong>. Real labs. Expert mentors. Real results.
          </p>
          <div className="b-btns">
            <Link href="/contact" className="b-btn">Book Free Demo →</Link>
            <Link href="/programs" className="b-btn b-btn-white">Explore Programs</Link>
          </div>
        </div>
      </div>

      <Image className="b-hero-img" src="/assets/site/hero-student.webp" width={1264} height={843} preload fetchPriority="high"
        alt="Branky STEM student building a six-wheeled yellow robot at a white desk" />

      <div className="b-hero-facts">
        <div><strong>Ages 4 – 14 Years</strong><span>Vadodara, Gujarat</span></div>
        <div><strong>Admissions</strong><span>Open Now ✓</span></div>
      </div>
    </header>
  )
}
