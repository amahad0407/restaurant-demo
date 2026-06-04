import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dark atmospheric background */}
      <div className="absolute inset-0 bg-[#0c0a06]" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(200,168,75,0.08),transparent)]" />

      {/* Top decorative lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c8a84b]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c8a84b]/20 to-transparent" />

      {/* Corner ornaments */}
      <div className="absolute top-24 left-8 w-16 h-16 border-l border-t border-[#c8a84b]/20" />
      <div className="absolute top-24 right-8 w-16 h-16 border-r border-t border-[#c8a84b]/20" />
      <div className="absolute bottom-12 left-8 w-16 h-16 border-l border-b border-[#c8a84b]/20" />
      <div className="absolute bottom-12 right-8 w-16 h-16 border-r border-b border-[#c8a84b]/20" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Pre-title */}
        <p className="animate-fade-up text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-8">
          New York · Est. 2012
        </p>

        {/* Restaurant name */}
        <h1 className="animate-fade-up-2 font-display text-6xl sm:text-8xl lg:text-9xl tracking-tight leading-none mb-6">
          <span className="text-gold-gradient">Maison</span>
          <br />
          <span className="text-[#f5f0e8]">Étoile</span>
        </h1>

        {/* Divider */}
        <div className="animate-fade-up-2 flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c8a84b]/50" />
          <div className="w-1 h-1 rounded-full bg-[#c8a84b]" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c8a84b]/50" />
        </div>

        {/* Tagline */}
        <p className="animate-fade-up-2 font-display text-xl sm:text-2xl text-[#9a8c70] italic mb-4 tracking-wide">
          Fine Dining Redefined
        </p>
        <p className="animate-fade-up-3 text-sm text-[#6a5f48] tracking-widest uppercase mb-12">
          Contemporary French cuisine · Seasonal tasting menus
        </p>

        {/* CTAs */}
        <div className="animate-fade-up-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/menu"
            className="px-10 py-4 bg-[#c8a84b] text-[#0c0a06] text-xs tracking-[0.25em] uppercase font-bold hover:bg-[#e8d090] transition-all duration-300 shadow-lg shadow-[#c8a84b]/20"
          >
            View Menu
          </Link>
          <Link
            href="/contact"
            className="px-10 py-4 border border-[#c8a84b]/40 text-[#c8a84b] text-xs tracking-[0.25em] uppercase font-semibold hover:border-[#c8a84b] hover:bg-[#c8a84b]/5 transition-all duration-300"
          >
            Reserve a Table
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#c8a84b]" />
          <p className="text-[9px] tracking-[0.4em] text-[#7a6530] uppercase">Scroll</p>
        </div>
      </div>
    </section>
  )
}
