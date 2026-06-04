const reviews = [
  {
    quote: "An evening at Maison Étoile is unlike anything else in New York. The tasting menu was a masterclass in restraint and flavour — each course more surprising than the last. We left speechless.",
    author: 'Alexandra R.',
    detail: 'New York Times Food Critic',
    initial: 'A',
  },
  {
    quote: "The service matched the food in every way — attentive, warm, and utterly professional. Chef Moreau came to our table and spoke with us about each dish. A memory we will treasure.",
    author: 'Marcus & Sophie T.',
    detail: 'Anniversary Dinner, 2024',
    initial: 'M',
  },
  {
    quote: "I have dined in three-Michelin-star restaurants across Europe, and Maison Étoile stands proudly among them. The Foie Gras Torchon alone was worth the flight from Paris.",
    author: 'Henri Lafont',
    detail: 'Gault & Millau contributor',
    initial: 'H',
  },
  {
    quote: "Every detail — the custom tableware, the floral arrangement, the hand-written menu card — spoke of intention and craft. This is not just a meal, it is theatre.",
    author: 'Priya N.',
    detail: 'Corporate Dinner Host',
    initial: 'P',
  },
]

export function Testimonials() {
  return (
    <section className="py-28 bg-[#0e0c08] border-y border-[#2e2416]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-4">What Guests Say</p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#f5f0e8] mb-5">
            Voices from Our Tables
          </h2>
          <div className="divider-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((r) => (
            <div
              key={r.author}
              className="relative p-8 border border-[#2e2416] bg-[#0c0a06] hover:border-[#c8a84b]/30 transition-all duration-500 group"
            >
              {/* Opening quote mark */}
              <span className="font-display text-6xl text-[#c8a84b]/15 absolute top-4 left-6 leading-none select-none">&ldquo;</span>

              <p className="text-[#9a8c70] leading-relaxed text-sm mb-8 relative z-10 pt-4 italic">
                &ldquo;{r.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-[#2e2416]">
                <div className="w-10 h-10 rounded-full bg-[#1a1408] border border-[#c8a84b]/20 flex items-center justify-center text-sm font-display text-[#c8a84b] shrink-0">
                  {r.initial}
                </div>
                <div>
                  <p className="text-sm font-medium text-[#f5f0e8]">{r.author}</p>
                  <p className="text-xs text-[#7a6530] tracking-wide">{r.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
