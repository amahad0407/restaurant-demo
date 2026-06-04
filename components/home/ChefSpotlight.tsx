export function ChefSpotlight() {
  return (
    <section className="py-28 bg-[#0c0a06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 border border-[#2e2416]">
          {/* Photo placeholder */}
          <div className="lg:col-span-2 bg-gradient-to-br from-[#1a1408] via-[#241c0c] to-[#0c0a06] min-h-96 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_40%,rgba(200,168,75,0.06),transparent)]" />
            <div className="text-center relative z-10">
              {/* Monogram */}
              <div className="w-28 h-28 rounded-full border border-[#c8a84b]/30 flex items-center justify-center mx-auto mb-5 bg-[#1a1408]">
                <span className="font-display text-3xl text-gold-gradient">JL</span>
              </div>
              <p className="text-[9px] tracking-[0.4em] text-[#7a6530] uppercase">Executive Chef</p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 p-10 lg:p-14 border-t lg:border-t-0 lg:border-l border-[#2e2416]">
            <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-5">Meet the Chef</p>
            <h2 className="font-display text-4xl text-[#f5f0e8] mb-2">Jean-Luc Moreau</h2>
            <p className="text-sm text-[#c8a84b] tracking-widest mb-6">Executive Chef & Culinary Director</p>
            <div className="divider-gold mb-8" />

            <p className="text-[#9a8c70] leading-relaxed mb-5">
              Born in Lyon and trained under the legendary Paul Bocuse, Chef Jean-Luc Moreau spent fifteen years honing his craft across the kitchens of Paris, Tokyo, and Copenhagen before arriving in New York to open Maison Étoile in 2012.
            </p>
            <p className="text-[#9a8c70] leading-relaxed mb-8">
              His cuisine is a dialogue — between classical French rigour and the boundless creativity of modern gastronomy. Each dish is conceived as a complete sensory experience, where texture, temperature, and aroma are as carefully considered as flavour itself.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Training', value: 'Institut Bocuse, Lyon' },
                { label: 'Recognition', value: '2× Michelin Star' },
                { label: 'Experience', value: '25+ years' },
                { label: 'Signature', value: 'Bœuf en Croûte Étoile' },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-[#c8a84b]/30 pl-4">
                  <p className="text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-0.5">{item.label}</p>
                  <p className="text-sm text-[#f5f0e8]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
