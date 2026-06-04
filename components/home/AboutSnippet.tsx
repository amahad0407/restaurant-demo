import Link from 'next/link'

export function AboutSnippet() {
  return (
    <section className="py-28 bg-[#0e0c08] border-y border-[#2e2416]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Visual */}
        <div className="relative order-2 lg:order-1">
          {/* Main visual block */}
          <div className="relative bg-[#1a1408] border border-[#2e2416] p-12 flex flex-col items-center justify-center min-h-80">
            <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-[#c8a84b]/30" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r border-t border-[#c8a84b]/30" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l border-b border-[#c8a84b]/30" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-[#c8a84b]/30" />
            <p className="font-display text-6xl text-gold-gradient mb-3">12</p>
            <p className="text-[10px] tracking-[0.4em] text-[#7a6530] uppercase">Years of Excellence</p>
          </div>

          {/* Floating stat */}
          <div className="absolute -bottom-6 -right-6 bg-[#1a1408] border border-[#c8a84b]/30 p-6">
            <p className="font-display text-3xl text-[#c8a84b]">4.9</p>
            <p className="text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mt-1">Michelin Guide</p>
          </div>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-5">Our Philosophy</p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#f5f0e8] mb-6 leading-tight">
            Where Tradition Meets<br />Imagination
          </h2>
          <div className="divider-gold mb-8" />
          <p className="text-[#9a8c70] leading-relaxed mb-5">
            At Maison Étoile, every plate is a conversation between the past and the present. Our cuisine honours the classical techniques of French gastronomy while embracing the bold, seasonal ingredients that define contemporary New York dining.
          </p>
          <p className="text-[#9a8c70] leading-relaxed mb-10">
            We source exclusively from farms and fisheries we trust — forging relationships over decades with producers who share our obsession with provenance, quality, and respect for the land.
          </p>

          <div className="grid grid-cols-3 gap-6 mb-10 pb-10 border-b border-[#2e2416]">
            {[
              { value: '5,000+', label: 'Guests per year' },
              { value: '3', label: 'Tasting menus' },
              { value: '200+', label: 'Wine labels' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl text-[#c8a84b] mb-1">{s.value}</p>
                <p className="text-[9px] tracking-[0.3em] text-[#7a6530] uppercase">{s.label}</p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="text-xs tracking-[0.3em] text-[#c8a84b] uppercase font-semibold hover:text-[#e8d090] transition-colors"
          >
            Our Full Story →
          </Link>
        </div>
      </div>
    </section>
  )
}
