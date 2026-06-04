import Link from 'next/link'

export function ReservationCTA() {
  return (
    <section className="py-28 bg-[#0c0a06]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Ornamental border */}
        <div className="relative border border-[#2e2416] p-14 sm:p-20">
          <div className="absolute top-4 left-4 w-10 h-10 border-l border-t border-[#c8a84b]/40" />
          <div className="absolute top-4 right-4 w-10 h-10 border-r border-t border-[#c8a84b]/40" />
          <div className="absolute bottom-4 left-4 w-10 h-10 border-l border-b border-[#c8a84b]/40" />
          <div className="absolute bottom-4 right-4 w-10 h-10 border-r border-b border-[#c8a84b]/40" />

          {/* Radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(200,168,75,0.05),transparent)] pointer-events-none" />

          <p className="text-[10px] tracking-[0.6em] text-[#7a6530] uppercase mb-6">Join Us</p>
          <h2 className="font-display text-4xl sm:text-6xl text-[#f5f0e8] mb-4">
            Reserve Your Evening
          </h2>
          <p className="font-display text-lg text-[#9a8c70] italic mb-8">
            Tables book weeks in advance. Secure yours today.
          </p>
          <div className="divider-gold mx-auto mb-10" />

          <p className="text-sm text-[#6a5f48] tracking-widest mb-10">
            Tues – Sun &nbsp;·&nbsp; From 5:30 PM &nbsp;·&nbsp; 42 West 57th St, New York
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/contact"
              className="px-12 py-4 bg-[#c8a84b] text-[#0c0a06] text-xs tracking-[0.25em] uppercase font-bold hover:bg-[#e8d090] transition-all duration-300 shadow-lg shadow-[#c8a84b]/20"
            >
              Reserve a Table
            </Link>
            <a
              href="tel:+12125550180"
              className="text-xs tracking-[0.25em] text-[#c8a84b] uppercase font-medium hover:text-[#e8d090] transition-colors"
            >
              (212) 555-0180
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
