import Link from 'next/link'

const categories = [
  {
    title: 'Amuse-Bouche',
    subtitle: 'Complimentary with every table',
    note: 'Chef\'s daily selection · Two bites',
    items: [],
    complimentary: true,
  },
  {
    title: 'Starters',
    subtitle: 'Les Entrées',
    note: null,
    items: [
      { name: 'Foie Gras Torchon', desc: 'Duck foie gras, brioche toasties, Sauternes gel, fig compote, fleur de sel', price: '$28', tag: 'Seasonal' },
      { name: 'Tuna Tartare', desc: 'Bluefin tuna, avocado, yuzu kosho, black sesame tuile, micro shiso', price: '$24' },
      { name: 'Burrata & Heirloom Tomato', desc: 'Stracciatella, aged 12-year balsamic, fresh basil oil, Maldon sea salt', price: '$21' },
      { name: 'French Onion Soup Gratinée', desc: 'Slow-caramelised onion, Cognac, 24-month Comté, house-baked crouton', price: '$18' },
      { name: 'Scallops Saint-Jacques', desc: 'Hand-dived scallops, cauliflower velouté, caviar, hazelnut butter', price: '$32', tag: 'Signature' },
    ],
  },
  {
    title: 'Main Courses',
    subtitle: 'Les Plats Principaux',
    note: null,
    items: [
      { name: 'Filet de Bœuf Rossini', desc: 'Wagyu beef tenderloin, seared foie gras, Périgueux truffle jus, pomme soufflé', price: '$68', tag: "Chef's Choice" },
      { name: 'Halibut en Papillote', desc: 'Wild Pacific halibut, saffron lobster bisque, seasonal vegetables, chive oil', price: '$54' },
      { name: 'Duck Confit à l\'Orange', desc: 'Slow-confit duck leg, bitter orange reduction, haricots verts, pomme purée', price: '$48' },
      { name: 'Risotto aux Champignons', desc: 'Aged Arborio, wild mushroom medley, 36-month Parmigiano-Reggiano, white truffle oil', price: '$42' },
      { name: 'Rack of Lamb Provençal', desc: 'Herb-crusted Colorado lamb, ratatouille tian, rosemary jus, Dijon breadcrumb', price: '$58' },
      { name: 'Sole Meunière', desc: 'Dover sole, brown butter, capers, preserved lemon, flat-leaf parsley', price: '$52' },
    ],
  },
  {
    title: 'Desserts',
    subtitle: 'Les Douceurs',
    note: null,
    items: [
      { name: 'Crème Brûlée Vanille', desc: 'Madagascar vanilla, caramelised sugar crust, fresh berries', price: '$16' },
      { name: 'Chocolate Coulant', desc: '72% Valrhona dark chocolate fondant, Madagascar vanilla bean ice cream', price: '$18', tag: 'Signature' },
      { name: 'Tarte Tatin', desc: 'Caramelised Granny Smith apple, crème fraîche, Calvados syrup', price: '$15' },
      { name: 'Mille-Feuille Étoile', desc: 'Feuilletée caramelisée, vanilla pastry cream, fresh raspberries, edible gold leaf', price: '$17', tag: 'House Special' },
      { name: 'Cheese Selection', desc: 'Five artisan French cheeses, honeycomb, candied walnuts, quince paste', price: '$22' },
    ],
  },
  {
    title: 'Wine & Cocktails',
    subtitle: 'Boissons',
    note: 'Our sommelier is pleased to assist with pairings',
    items: [
      { name: 'Kir Royale', desc: 'Piper-Heidsieck Champagne, Dijon blackcurrant cassis', price: '$18' },
      { name: 'Negroni Étoile', desc: 'Hendrick\'s Gin, Carpano Antica vermouth, Campari, orange zest', price: '$17' },
      { name: 'Sommelier\'s Wine Pairing', desc: 'Four-course curated pairing for tasting menus', price: 'MKT' },
      { name: 'Champagne by the Glass', desc: 'Selection rotates weekly — ask your server', price: 'From $28' },
      { name: 'Still or Sparkling Water', desc: 'Evian still · Perrier sparkling', price: '$8' },
    ],
  },
]

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-[#0c0a06]">
      {/* Header */}
      <div className="pt-36 pb-20 border-b border-[#2e2416] text-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(200,168,75,0.05),transparent)]" />
        <div className="relative">
          <p className="text-[10px] tracking-[0.6em] text-[#7a6530] uppercase mb-5">Maison Étoile</p>
          <h1 className="font-display text-5xl sm:text-7xl text-[#f5f0e8] mb-4">The Menu</h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c8a84b]/50" />
            <div className="w-1 h-1 rounded-full bg-[#c8a84b]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c8a84b]/50" />
          </div>
          <p className="text-sm text-[#6a5f48] tracking-widest">
            Seasonal · Market-Driven · Handcrafted
          </p>
        </div>
      </div>

      {/* Tasting menu note */}
      <div className="max-w-3xl mx-auto px-6 py-10 text-center border-b border-[#2e2416]">
        <p className="text-sm text-[#9a8c70] leading-relaxed">
          We offer a <span className="text-[#c8a84b]">5-course tasting menu at $145pp</span> and a <span className="text-[#c8a84b]">8-course chef&apos;s table at $220pp</span>, both available for the full table. Dietary requirements accommodated with advance notice.
        </p>
      </div>

      {/* Categories */}
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-20">
        {categories.map((cat) => (
          <div key={cat.title}>
            {/* Category header */}
            <div className="text-center mb-10">
              <p className="text-[9px] tracking-[0.6em] text-[#7a6530] uppercase mb-2">{cat.subtitle}</p>
              <h2 className="font-display text-3xl text-[#f5f0e8]">{cat.title}</h2>
              <div className="divider-gold mx-auto mt-4" />
              {cat.note && <p className="text-xs text-[#6a5f48] tracking-wide mt-4 italic">{cat.note}</p>}
            </div>

            {/* Items */}
            {cat.complimentary ? (
              <div className="border border-[#2e2416] p-8 text-center">
                <p className="font-display text-lg text-[#c8a84b] mb-2">Chef&apos;s Selection</p>
                <p className="text-sm text-[#6a5f48] italic">Offered with our compliments to every guest</p>
              </div>
            ) : (
              <div className="space-y-0">
                {cat.items.map((item, i) => (
                  <div
                    key={item.name}
                    className={`group flex items-start justify-between gap-6 py-7 border-b border-[#1e1810] hover:border-[#2e2416] transition-colors ${i === 0 ? 'border-t border-[#1e1810]' : ''}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5">
                        <h3 className="font-display text-lg text-[#f5f0e8] group-hover:text-[#e8d090] transition-colors">
                          {item.name}
                        </h3>
                        {'tag' in item && item.tag && (
                          <span className="text-[9px] tracking-[0.25em] text-[#c8a84b] border border-[#c8a84b]/40 px-2 py-0.5 uppercase shrink-0">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#6a5f48] leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="font-display text-lg text-[#c8a84b]">{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="border-t border-[#2e2416] py-10 text-center px-6">
        <p className="text-xs text-[#5a4f38] tracking-wide mb-6">
          A discretionary service charge of 20% will be added to your bill. All prices are in USD and inclusive of tax. Please inform us of any allergies or dietary requirements.
        </p>
        <Link
          href="/contact"
          className="inline-block px-10 py-4 bg-[#c8a84b] text-[#0c0a06] text-xs tracking-[0.25em] uppercase font-bold hover:bg-[#e8d090] transition-all duration-300"
        >
          Reserve Your Table
        </Link>
      </div>
    </div>
  )
}
