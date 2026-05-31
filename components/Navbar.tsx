'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#conditions', label: 'Conditions' },
  { href: '#technologies', label: 'Technologies' },
  { href: '#hospitals', label: 'Compare Hospitals' },
  { href: '#why-india', label: 'Why India' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      // Active section tracking
      const sections = document.querySelectorAll('section[id]')
      let current = ''
      sections.forEach((section) => {
        if (window.scrollY >= (section as HTMLElement).offsetTop - 120) {
          current = section.id
        }
      })
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const close = () => setMobileOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="nav-inner">
          {/* Logo */}
          <Link href="#home" className="nav-logo" onClick={close}>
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
              <a
                key={link.href}
                href={link.href}
                className={activeSection === link.href.slice(1) ? 'active' : ''}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="nav-cta">
            <a href="#contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.82rem' }}>
              Get Free Guidance
            </a>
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
        <a href="#about" onClick={close}>About Platform</a>
        <a href="#conditions" onClick={close}>Conditions Treated</a>
        <a href="#technologies" onClick={close}>Technologies</a>
        <a href="#hospitals" onClick={close}>Compare Hospitals</a>
        <a href="#why-india" onClick={close}>Why India</a>
        <a href="#how-it-works" onClick={close}>How It Works</a>
        <a href="#cost" onClick={close}>Cost & Affordability</a>
        <a href="#faq" onClick={close}>FAQ</a>
        <a
          href="#contact"
          onClick={close}
          className="btn-primary"
          style={{ textAlign: 'center', marginTop: '8px' }}
        >
          Get Free Guidance
        </a>
      </div>
    </>
  )
}
