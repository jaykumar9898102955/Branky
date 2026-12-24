'use client'
import { useState } from 'react'
import { Robot } from '@/components/ui/Robot'

const steps = [
  { label:'Foundations', sub:'Core STEM concepts' },
  { label:'Experimentation', sub:'Hands-on building' },
  { label:'Project Building', sub:'Real-world projects' },
  { label:'Tech Challenges', sub:'Competitive events' },
  { label:'Global Competitions', sub:'WRO, FLL & more' },
  { label:'Future Problem Solvers', sub:'Ready for tomorrow' },
]

// Six stations on a winding line, in the 1200 × 230 drawing.
// The robot's path in app/site.css (b-jx) was sampled from this same line.
const at = steps.map((_, i) => ({ x: 100 + 200 * i, y: i % 2 ? 164 : 66 }))
const road = 'M100 66 ' + at.slice(1).map((p, i) => `C${at[i].x + 90} ${at[i].y} ${p.x - 90} ${p.y} ${p.x} ${p.y}`).join(' ')

export default function ProgressStepsSection() {
  const [paused, setPaused] = useState(false)
  return (
    <section className="b-sec b-grid b-jr" data-off={paused ? '' : undefined}>
      <div className="b-wrap">
        <div className="b-stack" style={{ '--g': '16px' } as React.CSSProperties}>
          <div className="tag tag-blue" style={{ marginBottom: 0 }}>Learning Journey</div>
          <h2 className="b-h2" style={{ color: 'var(--black)' }}>From Curious Beginner to <span style={{ color: 'var(--blue)' }}>Future Problem Solver</span></h2>
          <div className="b-bars" aria-hidden="true"><i /><i /></div>
          <div className="b-jhead">
            <span className="b-pc" aria-hidden="true" />
            <button type="button" className="b-jbtn" onClick={() => setPaused(p => !p)}>{paused ? 'Play robot' : 'Pause robot'}</button>
          </div>
        </div>

        <div className="b-jroad">
          <div className="b-jmap" aria-hidden="true">
            <svg viewBox="0 0 1200 230" fill="none">
              <path d={road} stroke="var(--line)" strokeWidth="20" strokeLinecap="round" />
              <path className="b-jline" d={road} stroke="var(--orange)" strokeWidth="20" pathLength={1} />
              {at.map((p, i) => (
                <g key={i}>
                  <circle className={`b-js${i}`} cx={p.x} cy={p.y} r="34" fill="var(--orange)" stroke="var(--blue)" strokeWidth="9" />
                  <text x={p.x} y={p.y + 9} textAnchor="middle" fontFamily="'Neue Power',Karla,sans-serif" fontWeight="800" fontSize="26" fill="var(--ink)">{i + 1}</text>
                </g>
              ))}
            </svg>
            <div className="b-jbot"><div><span className="b-pc" /><Robot width={60} /></div></div>
          </div>

          <div className="b-jrail" aria-hidden="true" />
          <div className="b-jrail b-jlm" aria-hidden="true" />
          <ol className="b-jlist">
            {steps.map((s, i) => (
              <li key={s.label}>
                <span className={`b-jnum b-js${i}`} aria-hidden="true">{i + 1}</span>
                <div><h3 className="b-h3">{s.label}</h3><p>{s.sub}</p></div>
              </li>
            ))}
          </ol>
          <div className="b-jbm-wrap" aria-hidden="true"><div className="b-jbm"><div><Robot width={42} /></div></div></div>
        </div>
      </div>
    </section>
  )
}
