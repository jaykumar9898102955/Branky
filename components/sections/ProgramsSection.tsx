import Image from 'next/image'
import Link from 'next/link'
import { programs } from '@/lib/programs-data'

const altText: Record<string, string> = {
  'stem-foundations': 'Young child exploring early robotics and STEM activities at Branky STEM Labs Vadodara',
  'foundation-of-robotics': 'Student assembling a robot and learning electronics at Branky STEM Labs Vadodara',
  'core-robotics-coding': 'Teenager building and coding a robotics project at Branky STEM Labs Vadodara',
}

/** Three programs in one line. Each photo has a cut corner that holds the age group. */
export default function ProgramsSection() {
  return (
    <section id="programs" className="b-progs">
      <div className="b-wrap">
        <div className="tag tag-orange reveal">Programs</div>
        <h2 className="h-display reveal d1" style={{ fontSize:'clamp(1.8rem,3.5vw,2.8rem)', color:'var(--black)', marginBottom:12 }}>
          A Learning Journey for <span style={{ color:'var(--blue)' }}>Every Young Tech Explorer</span>
        </h2>
        <p className="reveal d2" style={{ fontSize:'1rem', color:'var(--gray)', lineHeight:1.7, maxWidth:560 }}>
          A progressive learning journey that grows with your child&apos;s skills, creativity and ambition.
        </p>

        <div className="b-progs-line" aria-hidden="true" />

        <div className="b-progs-row">
          {programs.map((p, i) => (
            <Link key={p.slug} href={`/programs/${p.slug}`} className={`b-prog reveal d${i + 1}`}>
              <div className="b-prog-photo">
                <Image src={p.photoFull} alt={altText[p.slug]} width={1000} height={800} />
                <span className="b-prog-age b-cut">{p.age}</span>
                {i === 1 && <span className="b-prog-low b-cut" aria-hidden="true" />}
              </div>
              <h3 className="h-display">{p.title}</h3>
              <p>{p.shortDescription}</p>
              <span className="b-prog-more">View More →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
