import Image from 'next/image'
import Link from 'next/link'

export default function FreeDemoStrip() {
  return (
    <section className="b-sec b-orange b-demo">
      <div className="b-wrap b-two" style={{ '--cols': 'minmax(0,1.2fr) minmax(0,1fr)' } as React.CSSProperties}>
        <div className="b-stack b-rv" style={{ '--g': '20px' } as React.CSSProperties}>
          <div className="b-tag" style={{ color:'var(--ink)' }}>Free Demo Session</div>
          <h2 className="b-h2">Not sure which program is right for your child?</h2>
          <p className="b-p" style={{ color:'var(--ink)', maxWidth:520 }}>
            Book a Free Demo Session — experience the lab, meet the mentors and let your child try a hands-on session before you decide anything.
          </p>
          <Link href="/contact" className="b-btn b-btn-ink">Book Free Demo — It&apos;s Completely Free</Link>
          <p style={{ fontSize:16, lineHeight:1.6 }}>Seats fill fast · Vadodara only · No commitment required</p>
        </div>
        <div className="b-rv">
          <Image className="b-img b-demo-img" src="/assets/site/kids-driving-robots.webp" width={1000} height={888}
            alt="Two children in Branky T-shirts driving small robots across a coloured mat" />
        </div>
      </div>
    </section>
  )
}
