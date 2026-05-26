'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Služby', href: '#solution' },
  { label: 'Ako to funguje', href: '#process' },
  { label: 'Realizácie', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
]

const TEL = '+421 900 000 000'

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
      style={{ height: 84, background: scrolled ? '#0d1626' : 'linear-gradient(to bottom, rgba(6,10,20,0.95), transparent)' }}
    >
      <div className="max-w-6xl mx-auto h-full px-8 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#1A9AD6] flex items-center justify-center font-black text-white text-sm">
            AK
          </div>
          <div>
            <div className="font-black text-white text-[15px] leading-tight">AK Hydroizol</div>
            <div className="text-[10px] text-white/40 font-[family-name:var(--font-inter)]">
              Podrezávanie & hydroizolácia
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}
              className="text-[13px] text-white/70 hover:text-white transition-colors font-[family-name:var(--font-inter)]">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="text-right">
            <div className="text-[10px] text-white/40 font-[family-name:var(--font-inter)]">Zavolajte nám</div>
            <a href={`tel:${TEL.replace(/\s/g, '')}`}
              className="text-[19px] font-black text-[#F5A623] leading-tight">
              {TEL}
            </a>
          </div>
          <a href="#contact"
            className="bg-[#1A9AD6] text-white px-5 py-2.5 rounded-lg text-[13px] font-bold shrink-0">
            Získať ponuku
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Zavrieť menu' : 'Otvoriť menu'}
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav aria-label="Mobilná navigácia" className="md:hidden bg-[#0d1626] border-t border-white/5 px-8 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-white/70 text-[15px] font-[family-name:var(--font-inter)]">
              {l.label}
            </a>
          ))}
          <a href={`tel:${TEL.replace(/\s/g, '')}`} className="text-[#F5A623] font-black text-xl">
            {TEL}
          </a>
        </nav>
      )}
    </header>
  )
}
