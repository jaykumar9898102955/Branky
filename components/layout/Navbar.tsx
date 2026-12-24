'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label:'Home', href:'/' },
  { label:'Programs', href:'/programs' },
  //{ label:'Bootcamp & Workshops', href:'/bootcamp-workshops' },
  { label:'Our Labs', href:'/our-labs' },
  { label:'About Us', href:'/about' },
  { label:'Contact Us', href:'/contact' },
]

// Pages whose header is blue, so the menu is white
const darkPages = ['/', '/contact']

export default function Navbar() {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const dark = darkPages.includes(pathname)
  const isOn = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div key={pathname} className="b-bar" aria-hidden="true" />
      <nav aria-label="Main" className={`b-nav${dark ? ' b-nav-dark' : ''}`} data-stuck={stuck}>
        <div className="b-nav-in">
          <Link href="/" className="b-logo">
            {dark
              ? <Image src="/assets/site/logo-white.webp" alt="Branky STEM Labs" width={500} height={197} loading="eager" />
              : <Image src="/assets/site/logo-blue.webp" alt="Branky STEM Labs" width={500} height={187} loading="eager" />}
          </Link>

          <div className="b-links">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} className="b-link" aria-current={isOn(l.href) ? 'page' : undefined}>{l.label}</Link>
            ))}
            <Link href="/contact" className={`b-btn${dark ? '' : ' b-btn-blue'}`}>Book Free Demo →</Link>
          </div>

          <button type="button" className="b-burger" aria-label="Menu" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(o => !o)}>
            <svg width="22" height="16" viewBox="0 0 22 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="M2 2h18" /><path d="M2 8h18" /><path d="M2 14h18" />
            </svg>
          </button>

          <div id="phone-menu" className="b-menu" data-open={open}>
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} aria-current={isOn(l.href) ? 'page' : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <Link href="/contact" className="b-btn" onClick={() => setOpen(false)}>Book Free Demo →</Link>
          </div>
        </div>
      </nav>
    </>
  )
}
