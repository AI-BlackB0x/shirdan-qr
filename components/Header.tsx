'use client'

import { useState, useEffect } from 'react'

const QRIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="7" height="7" rx="1" />
    <rect x="15" y="2" width="7" height="7" rx="1" />
    <rect x="2" y="15" width="7" height="7" rx="1" />
    <path d="M4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4z" fill="currentColor" stroke="none" />
    <path d="M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2zM17 17h2v2h-2z" fill="currentColor" stroke="none" />
  </svg>
)

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#features', label: 'תכונות' },
    { href: '#how-it-works', label: 'איך זה עובד' },
    { href: '#generator', label: 'יצירת QR' },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-navy-dark/90 backdrop-blur-xl border-b border-brand-purple/20 shadow-xl shadow-navy-dark/50'
          : 'py-5 bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">

        {/* Logo (right in RTL) */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-brand-purple to-brand-teal flex items-center justify-center shadow-lg shadow-brand-purple/30 group-hover:shadow-brand-teal/40 transition-all duration-300">
            <QRIcon />
          </div>
          <div className="leading-none">
            <span className="font-frank font-bold text-xl gradient-text block">שירדן</span>
            <span className="text-white/40 text-xs tracking-wider">שיווק דיגיטלי</span>
          </div>
        </a>

        {/* Desktop nav (left in RTL) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/60 hover:text-brand-teal text-sm font-medium transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 right-0 w-0 h-px bg-brand-teal group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href="#generator"
            className="btn-primary px-6 py-2.5 text-sm rounded-xl"
          >
            התחל עכשיו ←
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-white/70 hover:text-white hover:border-brand-teal/50 transition-all"
          aria-label="תפריט"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-navy-dark/95 backdrop-blur-xl border-t border-white/5 px-5 py-4 flex flex-col gap-4">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/70 hover:text-brand-teal py-2 text-base font-medium transition-colors border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#generator"
            onClick={() => setMenuOpen(false)}
            className="btn-primary px-6 py-3 text-center rounded-xl mt-1"
          >
            התחל עכשיו
          </a>
        </div>
      )}
    </header>
  )
}
