'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { programs } from '@/lib/programs-data'
import ProgramsIntro from '@/components/sections/ProgramsIntro'

/** Three cards side by side on a computer, three age tabs on a phone. */
export default function ProgramsSection() {
  const [on, setOn] = useState(0)
  return (
    <section id="programs" className="b-sec">
      <div className="b-wrap">
        <ProgramsIntro />
        <div className="b-tabs" role="group" aria-label="Choose an age group">
          {programs.map((p, i) => (
            <button key={p.slug} type="button" className="b-tab" aria-pressed={i === on} onClick={() => setOn(i)}>{p.age}</button>
          ))}
        </div>
        <div className="b-cards">
          {programs.map((p, i) => (
            <Link key={p.slug} href={`/programs/${p.slug}`} className="b-card" data-on={i === on} style={{ '--i': i } as React.CSSProperties}>
              <Image className="b-img" src={p.photo} alt={p.photoAlt} width={1000} height={800} />
              <div className="b-age">{p.age.split(' ')[0]}<span> Years</span></div>
              <h3 className="b-h3">{p.title}</h3>
              <strong>{p.duration}</strong>
              <p className="b-p">{p.shortDescription}</p>
              <span className="b-more">Know More →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
