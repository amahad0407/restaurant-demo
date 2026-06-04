'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-500',
          scrolled || menuOpen
            ? 'bg-[#0c0a06]/95 backdrop-blur-xl border-b border-[#2e2416]'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="font-display text-xl tracking-widest uppercase"
          >
            <span className="text-gold-gradient">Maison Étoile</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-200',
                  pathname === link.href
                    ? 'text-[#c8a84b]'
                    : 'text-[#9a8c70] hover:text-[#e8d090]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="px-6 py-2.5 text-xs tracking-[0.2em] uppercase font-semibold border border-[#c8a84b]/50 text-[#c8a84b] hover:bg-[#c8a84b] hover:text-[#0c0a06] transition-all duration-300"
            >
              Reserve
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#9a8c70] hover:text-[#e8d090] transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden px-6 pb-8 bg-[#0c0a06] border-t border-[#2e2416] space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'block py-3 text-xs tracking-[0.2em] uppercase font-medium border-b border-[#1e1810] transition-colors',
                  pathname === link.href ? 'text-[#c8a84b]' : 'text-[#9a8c70] hover:text-[#e8d090]'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center py-3 text-xs tracking-[0.2em] uppercase font-semibold border border-[#c8a84b]/50 text-[#c8a84b]"
              >
                Reserve a Table
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Sticky "Reserve" pill — appears after scrolling past hero */}
      <div
        className={cn(
          'fixed bottom-6 right-6 z-40 transition-all duration-500',
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        )}
      >
        <Link
          href="/contact"
          className="flex items-center gap-2 px-5 py-3 bg-[#c8a84b] text-[#0c0a06] text-xs tracking-[0.2em] uppercase font-bold shadow-2xl shadow-[#c8a84b]/30 hover:bg-[#e8d090] transition-colors"
        >
          Reserve a Table
        </Link>
      </div>
    </>
  )
}
