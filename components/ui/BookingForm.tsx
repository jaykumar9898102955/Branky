'use client'
import { useEffect, useRef, useState } from 'react'

const ageGroups = ['4–6 Years', '7–10 Years', '11–14 Years']
const programOptions = [
  'STEM Foundations (4–6 Years)',
  'Foundation of Robotics – Level 1 (7–10)',
  'Core Robotics & Coding (11–14)',
  'Not Sure – Need Guidance',
]
const timeSlots = ['Morning', 'Afternoon', 'Evening']

const empty = {
  childName:'', parentName:'', phone:'', schoolName:'',
  ageGroup:'', program:'', demoDate:'', timeSlot:'', city:'Vadodara', message:''
}
type Key = keyof typeof empty

// Required fields, in page order, with the message shown when one is wrong
const required: Partial<Record<Key, string>> = {
  childName: 'Please enter your child’s name.',
  parentName: 'Please enter your name.',
  phone: 'Please enter a 10-digit phone number.',
  ageGroup: 'Please choose an age group.',
  program: 'Please choose a program, or “Not Sure”.',
}
const isGood = (k: Key, v: string) => k === 'phone' ? v.replace(/\D/g, '').length >= 10 : v.trim().length > 0

export default function BookingForm() {
  const [form, setForm] = useState(empty)
  const [checked, setChecked] = useState<Partial<Record<Key, boolean>>>({})
  const [phase, setPhase] = useState<'idle' | 'wait' | 'sent'>('idle')
  const [error, setError] = useState('')
  const [today, setToday] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLDivElement>(null)

  // Set in the browser: the page itself is built once, so a date in the HTML would go stale
  useEffect(() => setToday(new Date().toLocaleDateString('en-CA')), [])

  // The long form is replaced by a short message, so bring that message into view
  useEffect(() => {
    if (phase !== 'sent') return
    sentRef.current?.scrollIntoView({ block:'center' })
    sentRef.current?.focus({ preventScroll:true })
  }, [phase])

  const set = (k: Key, v: string) => setForm(f => ({ ...f, [k]: v }))
  const check = (k: Key) => setChecked(c => ({ ...c, [k]: true }))
  const state = (k: Key) => !required[k] || !checked[k] ? undefined : isGood(k, form[k]) ? 'ok' : 'bad'

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (phase !== 'idle') return
    const keys = Object.keys(required) as Key[]
    setChecked(Object.fromEntries(keys.map(k => [k, true])))
    const bad = keys.find(k => !isGood(k, form[k]))
    if (bad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${bad}"]`)?.focus()
      return
    }
    setPhase('wait'); setError('')
    try {
      const res = await fetch('/api/registrations', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          studentName: form.childName,
          parentName: form.parentName,
          phone: form.phone,
          email: '',
          age: form.ageGroup,
          program: form.program,
          city: form.city.trim() || 'Vadodara', // the API needs a city
          source: 'Website',
          message: [
            form.schoolName ? `School: ${form.schoolName}` : '',
            form.demoDate ? `Demo Date: ${form.demoDate}` : '',
            form.timeSlot ? `Time Slot: ${form.timeSlot}` : '',
            form.message,
          ].filter(Boolean).join(' | ')
        })
      })
      if (res.ok) { setPhase('sent'); return }
      const d = await res.json()
      setError(d.error || 'Something went wrong. Please try again.')
    } catch { setError('Network error. Please try again.') }
    setPhase('idle')
  }

  if (phase === 'sent') {
    return (
      <div className="b-panel">
        <div ref={sentRef} tabIndex={-1} className="b-stack b-sent" role="status">
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
            <circle cx="48" cy="48" r="46" fill="var(--pale)" />
            <path d="M26 50 42 66 71 33" pathLength={1} stroke="var(--orange)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h2 className="b-h2">Demo Session Booked!</h2>
          <p className="b-p">Thank you! Our team will call you within 24 hours to confirm your Free Demo Session.</p>
          <button type="button" className="b-btn b-btn-line" onClick={() => { setForm(empty); setChecked({}); setPhase('idle') }}>Book for another child</button>
        </div>
      </div>
    )
  }

  const optional = <span> (optional)</span>
  const problem = (k: Key) => state(k) === 'bad' && <div id={`${k}-err`} className="b-err" role="alert">{required[k]}</div>
  const aria = (k: Key) => ({
    'aria-required': required[k] ? true : undefined,
    'aria-invalid': state(k) === 'bad' || undefined,
    'aria-describedby': state(k) === 'bad' ? `${k}-err` : undefined,
  })

  const text = (k: Key, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="b-fld" data-v={state(k)}>
      <label className="b-label" htmlFor={k}>{label}{!required[k] && optional}</label>
      <input id={k} name={k} value={form[k]} onChange={e => set(k, e.target.value)} onBlur={() => form[k] && check(k)} autoComplete="off" {...aria(k)} {...props} />
      {state(k) === 'ok' && (
        <svg className="b-ok" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M4 11.5 9 16.5 18 6" pathLength={1} stroke="#177245" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {problem(k)}
    </div>
  )

  const choices = (k: Key, label: string, options: string[]) => (
    <fieldset className="b-fld" data-v={state(k)} aria-describedby={state(k) === 'bad' ? `${k}-err` : undefined}>
      <legend className="b-label">{label}{!required[k] && optional}</legend>
      <div className="b-opts">
        {options.map(o => (
          <label key={o} className="b-opt">
            <input type="radio" name={k} value={o} checked={form[k] === o} onChange={() => set(k, o)} />{o}
          </label>
        ))}
      </div>
      {problem(k)}
    </fieldset>
  )

  return (
    <form ref={formRef} onSubmit={submit} className="b-panel b-form" noValidate>
      <h2 className="b-h2">Book Your Child&apos;s Free Demo Session</h2>
      <p className="b-p" style={{ fontSize:17 }}>
        Experience hands-on learning in AI, Robotics, Coding &amp; Future Technologies at Branky STEM Labs.
      </p>

      <div className="b-row">
        {text('childName', 'Child’s Name')}
        {text('parentName', 'Parent / Guardian Name', { autoComplete:'name' })}
      </div>
      <div className="b-row">
        {text('phone', 'Contact Number', { type:'tel', autoComplete:'tel', placeholder:'+91 XXXXX XXXXX' })}
        {text('schoolName', 'Child’s School Name')}
      </div>

      {choices('ageGroup', 'Child’s Age Group', ageGroups)}

      <div className="b-fld" data-v={state('program')}>
        <label className="b-label" htmlFor="program">Select Program Interested In</label>
        <select id="program" name="program" value={form.program} onChange={e => { set('program', e.target.value); check('program') }} {...aria('program')}>
          <option value="">Choose a program</option>
          {programOptions.map(o => <option key={o}>{o}</option>)}
        </select>
        {problem('program')}
      </div>

      <div className="b-row">
        {text('demoDate', 'Preferred Demo Date', { type:'date', min: today || undefined })}
        {text('city', 'City', { autoComplete:'address-level2', placeholder:'Vadodara' })}
      </div>

      {choices('timeSlot', 'Preferred Time Slot', timeSlots)}

      <div className="b-fld">
        <label className="b-label" htmlFor="message">Any Questions / Message?{optional}</label>
        <textarea id="message" name="message" rows={4} value={form.message} onChange={e => set('message', e.target.value)}
          placeholder="Tell us anything you'd like us to know — about your child's interests, current skills, questions etc." />
      </div>

      {error && <div className="b-err" role="alert">{error}</div>}

      <button type="submit" className="b-btn b-send" disabled={phase === 'wait'}>
        {phase === 'wait' && (
          <svg className="b-spin" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3a9 9 0 1 1-9 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        )}
        {phase === 'wait' ? 'Booking...' : 'Reserve My Child’s Free Demo Session →'}
      </button>
      <p className="b-p" style={{ fontSize:16 }}>Your information is safe. We never share your data.</p>
    </form>
  )
}
