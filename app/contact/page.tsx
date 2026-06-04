import { ReservationForm } from '@/components/contact/ReservationForm'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0c0a06]">
      {/* Header */}
      <div className="pt-36 pb-20 border-b border-[#2e2416] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(200,168,75,0.05),transparent)]" />
        <div className="relative">
          <p className="text-[10px] tracking-[0.6em] text-[#7a6530] uppercase mb-5">Join Us</p>
          <h1 className="font-display text-5xl sm:text-7xl text-[#f5f0e8] mb-4">Reservations</h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c8a84b]/50" />
            <div className="w-1 h-1 rounded-full bg-[#c8a84b]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c8a84b]/50" />
          </div>
          <p className="text-sm text-[#6a5f48] tracking-widest">Tables are in high demand · We recommend booking 2–3 weeks ahead</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact cards */}
            {[
              { icon: Phone, label: 'Telephone', value: '(212) 555-0180', href: 'tel:+12125550180' },
              { icon: Mail, label: 'Email', value: 'dine@maisonetoile.com', href: 'mailto:dine@maisonetoile.com' },
              { icon: MapPin, label: 'Address', value: '42 West 57th Street\nNew York, NY 10019', href: null },
              { icon: Clock, label: 'Service Hours', value: 'Tue–Thu 6pm–10pm\nFri–Sat 5:30pm–11pm\nSun 5pm–9pm', href: null },
            ].map((item) => {
              const Icon = item.icon
              const content = (
                <div className="flex items-start gap-4 p-6 border border-[#2e2416] bg-[#0e0c08] hover:border-[#c8a84b]/30 transition-all duration-300 group">
                  <div className="w-10 h-10 border border-[#2e2416] group-hover:border-[#c8a84b]/30 flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4 text-[#c8a84b]" />
                  </div>
                  <div>
                    <p className="text-[9px] tracking-[0.4em] text-[#7a6530] uppercase mb-1">{item.label}</p>
                    <p className="text-sm text-[#9a8c70] whitespace-pre-line">{item.value}</p>
                  </div>
                </div>
              )
              return item.href ? (
                <a key={item.label} href={item.href}>{content}</a>
              ) : (
                <div key={item.label}>{content}</div>
              )
            })}

            {/* Map placeholder */}
            <div className="relative border border-[#2e2416] h-52 bg-gradient-to-br from-[#1a1408] to-[#0c0a06] flex flex-col items-center justify-center gap-2 text-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(200,168,75,0.04),transparent)]" />
              <MapPin className="w-6 h-6 text-[#c8a84b] relative z-10" />
              <p className="font-display text-sm text-[#f5f0e8] relative z-10">42 West 57th Street</p>
              <p className="text-xs text-[#7a6530] tracking-wide relative z-10">Midtown Manhattan</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#c8a84b] hover:text-[#e8d090] underline transition-colors relative z-10 mt-1"
              >
                Open in Google Maps
              </a>
            </div>

            {/* Private events note */}
            <div className="p-6 border border-[#c8a84b]/20 bg-[#1a1408]/50">
              <p className="text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Private Events</p>
              <p className="text-sm text-[#9a8c70] leading-relaxed">
                For parties of 9 or more, private dining in our Salon, or exclusive buyouts, please contact our events team at{' '}
                <a href="mailto:events@maisonetoile.com" className="text-[#c8a84b] hover:text-[#e8d090] transition-colors">
                  events@maisonetoile.com
                </a>
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <div className="border border-[#2e2416] p-8 sm:p-10 bg-[#0e0c08]">
              <p className="text-[9px] tracking-[0.5em] text-[#7a6530] uppercase mb-3">Reservation Request</p>
              <h2 className="font-display text-3xl text-[#f5f0e8] mb-2">Reserve Your Table</h2>
              <div className="divider-gold mb-8" />
              <ReservationForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
