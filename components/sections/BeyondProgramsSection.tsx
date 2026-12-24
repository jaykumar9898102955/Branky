import Link from 'next/link'

const events = [
  { title:'Competition Training', desc:'WRO, FLL and national olympiad preparation' },
  { title:'Hackathons',           desc:'Time-bound innovation challenges' },
  { title:'Workshops',            desc:'Intensive skill-focused sessions' },
  { title:'Project Exhibitions',  desc:'Student showcases for parents & community' },
  { title:'Personalised Projects',desc:'Tailored builds for each student' },
  { title:'Demo Sessions',        desc:'Try before you join — free 45-min tasters' },
  { title:'Bootcamps',            desc:'Intensive multi-day deep-dive programs' },
]

export default function BeyondProgramsSection() {
  return (
    <section className="b-sec">
      <div className="b-wrap b-two b-top" style={{ '--cols': 'minmax(0,1fr) minmax(0,1.5fr)' } as React.CSSProperties}>
        <div className="b-stack b-rv">
          <div className="b-tag">Beyond Programs</div>
          <h2 className="b-h2">More Than a Classroom — A Complete Tech Ecosystem</h2>
          <Link href="/bootcamp-workshops" className="b-btn b-btn-blue">View All Events &amp; Workshops →</Link>
        </div>
        <ul className="b-rows b-events">
          {events.map(e => <li key={e.title} className="b-rv"><h3 className="b-h3">{e.title}</h3><span>{e.desc}</span></li>)}
        </ul>
      </div>
    </section>
  )
}
