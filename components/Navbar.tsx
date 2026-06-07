'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/our-role', label: 'Our Role' },
  { href: '/conditions', label: 'Conditions' },
  { href: '/technologies', label: 'Technologies' },
  { href: '/hospitals', label: 'Hospitals' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const close = () => setMobileOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="nav-inner">
          {/* Logo */}
          <Link href="/" className="nav-logo" onClick={close}>
            <div className="nav-logo-mark">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C9 2 7 4 7 7c0 2 1 3.5 2.5 4.5L8 18h8l-1.5-6.5C16 10.5 17 9 17 7c0-3-2-5-5-5z" />
                <path d="M10 18v2a1 1 0 001 1h2a1 1 0 001-1v-2" />
                <circle cx="8.5" cy="8.5" r="1" />
                <circle cx="15.5" cy="8.5" r="1" />
              </svg>
            </div>
            <div className="nav-logo-text">
              <span className="nav-brand">NeuroRehab India</span>
              <span className="nav-sub">International Patient Platform</span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="nav-cta">
            <Link href="/contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.82rem' }}>
              Get Free Guidance
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              style={
                mobileOpen
                  ? { transform: 'rotate(45deg) translate(5px, 5px)' }
                  : undefined
              }
            />
            <span style={mobileOpen ? { opacity: 0 } : undefined} />
            <span
              style={
                mobileOpen
                  ? { transform: 'rotate(-45deg) translate(5px, -5px)' }
                  : undefined
              }
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`} id="mobileMenu">
        <Link href="/our-role" onClick={close}>Our Role</Link>
        <Link href="/conditions" onClick={close}>Conditions</Link>
        <Link href="/technologies" onClick={close}>Technologies</Link>
        <Link href="/hospitals" onClick={close}>Hospitals</Link>
        <Link
          href="/contact"
          onClick={close}
          className="btn-primary"
          style={{ textAlign: 'center', marginTop: '8px' }}
        >
          Get Free Guidance
        </Link>
      </div>
    </>
  )
}
