import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#060402] border-t border-[#2e2416]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-display text-xl tracking-widest uppercase mb-1">
              <span className="text-gold-gradient">Maison Étoile</span>
            </p>
            <p className="text-[10px] tracking-[0.3em] text-[#7a6530] uppercase mb-5">Fine Dining · Est. 2012</p>
            <p className="text-sm text-[#9a8c70] leading-relaxed">
              An unforgettable dining experience rooted in tradition, elevated by imagination.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] text-[#7a6530] uppercase mb-5">Navigate</h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/menu', label: 'Menu' },
                { href: '/about', label: 'Our Story' },
                { href: '/contact', label: 'Reservations' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[#9a8c70] hover:text-[#c8a84b] transition-colors tracking-wide">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] text-[#7a6530] uppercase mb-5">Hours</h3>
            <ul className="space-y-2.5 text-sm text-[#9a8c70]">
              <li className="flex items-center gap-2.5"><Clock className="w-3.5 h-3.5 text-[#c8a84b] shrink-0" /> Tue – Thu: 6pm – 10pm</li>
              <li className="flex items-center gap-2.5"><Clock className="w-3.5 h-3.5 text-[#c8a84b] shrink-0" /> Fri – Sat: 5:30pm – 11pm</li>
              <li className="flex items-center gap-2.5"><Clock className="w-3.5 h-3.5 text-[#c8a84b] shrink-0" /> Sunday: 5pm – 9pm</li>
              <li className="text-xs text-[#5a4f38] mt-1 pl-6">Closed Mon</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] text-[#7a6530] uppercase mb-5">Contact</h3>
            <ul className="space-y-3 text-sm text-[#9a8c70]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#c8a84b] shrink-0 mt-0.5" />
                <span>42 West 57th Street<br />New York, NY 10019</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#c8a84b] shrink-0" />
                <a href="tel:+12125550180" className="hover:text-[#c8a84b] transition-colors">(212) 555-0180</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#c8a84b] shrink-0" />
                <a href="mailto:dine@maisonetoile.com" className="hover:text-[#c8a84b] transition-colors">dine@maisonetoile.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#1e1810] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#5a4f38] tracking-wide">&copy; {new Date().getFullYear()} Maison Étoile. All rights reserved.</p>
          <p className="text-xs text-[#5a4f38] tracking-wide">Designed by My Portfolio Studio</p>
        </div>
      </div>
    </footer>
  )
}
