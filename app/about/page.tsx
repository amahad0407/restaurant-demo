import Link from 'next/link'

const values = [
  { num: '01', title: 'Provenance', body: 'Every ingredient is sourced directly from producers we have visited, vetted, and built relationships with over years. If we cannot name the farm, it does not reach the table.' },
  { num: '02', title: 'Technique', body: 'Classical French training forms the backbone of everything we do. But technique exists to serve flavour — never to impose upon it. We apply craft only where it elevates.' },
  { num: '03', title: 'Seasonality', body: 'Our menu changes every eight weeks, following the natural rhythm of the seasons. This forces us to be inventive and ensures that every dish is at its absolute peak.' },
  { num: '04', title: 'Hospitality', body: 'The dining room is as important as the kitchen. We believe that great food is only one half of an unforgettable evening. The other half is the feeling of being genuinely welcomed.' },
]

const team = [
  {
    initials: 'JL',
    name: 'Jean-Luc Moreau',
    title: 'Executive Chef & Culinary Director',
    detail: 'Born in Lyon · Trained under Paul Bocuse · 25 years experience',
    bio: 'Chef Moreau\'s cooking is an autobiography written in flavour. Having trained across three continents, he returned to New York in 2012 to create a restaurant that would be his most personal statement yet.',
    grad: 'from-amber-700 to-stone-900',
  },
  {
    initials: 'CM',
    name: 'Claire Masson',
    title: 'Pastry Chef',
    detail: 'Trained at École Ferrandi Paris · 14 years experience',
    bio: 'Chef Masson joined Maison Étoile in 2015 and has redefined the dessert course entirely. Her work balances technical precision with unexpected whimsy — the signature Mille-Feuille Étoile is hers.',
    grad: 'from-rose-900 to-stone-900',
  },
  {
    initials: 'TS',
    name: 'Thomas Silveira',
    title: 'Sommelier & Wine Director',
    detail: 'Master Sommelier · 500+ label cellar',
    bio: 'Thomas has curated one of New York\'s most celebrated wine lists, spanning Old World classics and adventurous natural wines. His pairing menus are a journey in themselves.',
    grad: 'from-purple-900 to-stone-900',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0c0a06]">
      {/* Hero */}
      <div className="pt-36 pb-20 border-b border-[#2e2416] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(200,168,75,0.05),transparent)]" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <p className="text-[10px] tracking-[0.6em] text-[#7a6530] uppercase mb-5">Our Story</p>
          <h1 className="font-display text-5xl sm:text-7xl text-[#f5f0e8] mb-5">A Table With a Story</h1>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c8a84b]/50" />
            <div className="w-1 h-1 rounded-full bg-[#c8a84b]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c8a84b]/50" />
          </div>
          <p className="font-display text-xl text-[#9a8c70] italic max-w-2xl mx-auto leading-relaxed">
            &ldquo;A great meal is not simply what you eat. It is where you are, who you are with, and how you feel in that singular moment.&rdquo;
          </p>
          <p className="text-xs text-[#7a6530] tracking-widest mt-4">— Jean-Luc Moreau</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* The Story */}
        <div className="py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center border-b border-[#2e2416]">
          <div>
            <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-5">The Beginning</p>
            <h2 className="font-display text-4xl text-[#f5f0e8] mb-6">Born in Lyon,<br />Built in New York</h2>
            <div className="divider-gold mb-8" />
            <div className="space-y-5 text-[#9a8c70] leading-relaxed">
              <p>
                Chef Jean-Luc Moreau grew up watching his grandmother cook in the Lyonnais countryside — simple, unhurried meals built around what the market offered each morning. Those early memories became the philosophical foundation of everything he would eventually create.
              </p>
              <p>
                After two decades working in the kitchens of Paul Bocuse, Alain Ducasse, and René Redzepi, Moreau arrived in New York in 2010 with a singular vision: to open a restaurant that felt simultaneously timeless and alive — a place where French classicism met the restless creativity of the world&apos;s greatest city.
              </p>
              <p>
                Maison Étoile opened on a cold January evening in 2012. Within six months, it had earned its first Michelin star. Within three years, its second. Today, it is regarded as one of the essential dining experiences in the United States.
              </p>
            </div>
          </div>

          {/* Visual timeline */}
          <div className="space-y-4">
            {[
              { year: '2012', event: 'Maison Étoile opens on West 57th Street' },
              { year: '2013', event: 'First Michelin Star awarded' },
              { year: '2015', event: 'Pastry Chef Claire Masson joins the team' },
              { year: '2016', event: 'Second Michelin Star' },
              { year: '2019', event: 'Chef\'s Table introduced · 12 seats · 8 courses' },
              { year: '2024', event: 'Named #4 Best Restaurant in North America' },
            ].map((item) => (
              <div key={item.year} className="flex gap-6 items-start border-l-2 border-[#2e2416] hover:border-[#c8a84b]/40 transition-colors pl-5 py-1">
                <span className="font-display text-sm text-[#c8a84b] shrink-0 w-10">{item.year}</span>
                <span className="text-sm text-[#9a8c70]">{item.event}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="py-24 border-b border-[#2e2416]">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-4">What We Believe</p>
            <h2 className="font-display text-4xl text-[#f5f0e8]">Our Philosophy</h2>
            <div className="divider-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v) => (
              <div key={v.num} className="border border-[#2e2416] p-8 hover:border-[#c8a84b]/30 transition-all duration-500 group">
                <p className="font-display text-4xl text-[#c8a84b]/20 mb-4 group-hover:text-[#c8a84b]/40 transition-colors">{v.num}</p>
                <h3 className="font-display text-xl text-[#f5f0e8] mb-3">{v.title}</h3>
                <p className="text-sm text-[#9a8c70] leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ambience placeholders */}
        <div className="py-24 border-b border-[#2e2416]">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-4">The Space</p>
            <h2 className="font-display text-4xl text-[#f5f0e8]">Where Every Detail is Considered</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'The Dining Room', sub: '60 covers · Intimate & theatrical' },
              { label: "Chef's Table", sub: '12 seats · Front-row kitchen view' },
              { label: 'The Private Salon', sub: 'Up to 18 guests · Full menu available' },
            ].map((room) => (
              <div key={room.label} className="bg-gradient-to-br from-[#1a1408] to-[#0c0a06] border border-[#2e2416] h-52 flex flex-col items-center justify-center gap-2 relative overflow-hidden group hover:border-[#c8a84b]/30 transition-all duration-500">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(200,168,75,0.04),transparent)] group-hover:opacity-[2] transition-opacity" />
                <p className="font-display text-lg text-[#f5f0e8] relative z-10">{room.label}</p>
                <p className="text-xs text-[#7a6530] tracking-widest relative z-10">{room.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="py-24">
          <div className="text-center mb-14">
            <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-4">The Team</p>
            <h2 className="font-display text-4xl text-[#f5f0e8]">The Hands Behind Every Plate</h2>
            <div className="divider-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((m) => (
              <div key={m.name} className="border border-[#2e2416] overflow-hidden group hover:border-[#c8a84b]/30 transition-all duration-500">
                <div className={`h-44 bg-gradient-to-br ${m.grad} flex items-center justify-center relative`}>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,rgba(200,168,75,0.07),transparent)]" />
                  <div className="w-20 h-20 rounded-full border border-[#c8a84b]/30 bg-[#0c0a06]/50 flex items-center justify-center font-display text-2xl text-[#c8a84b] relative z-10">
                    {m.initials}
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl text-[#f5f0e8] mb-1">{m.name}</h3>
                  <p className="text-xs text-[#c8a84b] tracking-widest mb-1 uppercase">{m.title}</p>
                  <p className="text-[9px] text-[#5a4f38] tracking-wide mb-4">{m.detail}</p>
                  <div className="divider-gold mb-4" />
                  <p className="text-sm text-[#9a8c70] leading-relaxed">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="border-t border-[#2e2416] py-16 text-center">
        <Link
          href="/contact"
          className="inline-block px-12 py-4 bg-[#c8a84b] text-[#0c0a06] text-xs tracking-[0.25em] uppercase font-bold hover:bg-[#e8d090] transition-all duration-300"
        >
          Reserve a Table
        </Link>
      </div>
    </div>
  )
}
