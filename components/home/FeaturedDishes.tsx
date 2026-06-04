import Link from 'next/link'

const dishes = [
  {
    category: 'Signature',
    name: 'Filet de Bœuf Rossini',
    description: 'Wagyu beef tenderloin, seared foie gras, black truffle jus, pomme soufflé',
    price: '$68',
    accent: 'from-amber-900/20 to-stone-900/40',
    label: 'Chef\'s Favourite',
  },
  {
    category: 'Seafood',
    name: 'Halibut en Papillote',
    description: 'Wild Pacific halibut, seasonal vegetables, saffron lobster bisque, micro herbs',
    price: '$54',
    accent: 'from-blue-900/20 to-stone-900/40',
    label: null,
  },
  {
    category: 'Vegetarian',
    name: 'Risotto aux Champignons',
    description: 'Aged Arborio, wild mushroom medley, 36-month Parmigiano-Reggiano, white truffle oil',
    price: '$42',
    accent: 'from-green-900/20 to-stone-900/40',
    label: null,
  },
  {
    category: 'Starter',
    name: 'Foie Gras Torchon',
    description: 'Duck foie gras, brioche toasties, Sauternes gel, fig compote, fleur de sel',
    price: '$28',
    accent: 'from-orange-900/20 to-stone-900/40',
    label: 'Seasonal',
  },
  {
    category: 'Mains',
    name: 'Rack of Lamb Provençal',
    description: 'Herb-crusted Colorado lamb, ratatouille tian, rosemary jus, Dijon crust',
    price: '$58',
    accent: 'from-red-900/20 to-stone-900/40',
    label: null,
  },
  {
    category: 'Dessert',
    name: 'Mille-Feuille Étoile',
    description: 'Feuilletée caramelisée, vanilla bean pastry cream, fresh raspberries, gold leaf',
    price: '$18',
    accent: 'from-rose-900/20 to-stone-900/40',
    label: 'Signature',
  },
]

export function FeaturedDishes() {
  return (
    <section className="py-28 bg-[#0c0a06]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] text-[#7a6530] uppercase mb-4">Culinary Highlights</p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#f5f0e8] mb-5">
            Seasonal Selections
          </h2>
          <div className="divider-gold mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className={`group relative p-7 border border-[#2e2416] bg-gradient-to-br ${dish.accent} hover:border-[#c8a84b]/40 transition-all duration-500 cursor-default`}
            >
              {/* Label badge */}
              {dish.label && (
                <span className="absolute top-5 right-5 text-[9px] tracking-[0.25em] text-[#c8a84b] uppercase border border-[#c8a84b]/40 px-2 py-0.5">
                  {dish.label}
                </span>
              )}

              <p className="text-[9px] tracking-[0.4em] text-[#7a6530] uppercase mb-3">{dish.category}</p>
              <h3 className="font-display text-xl text-[#f5f0e8] mb-3 group-hover:text-[#e8d090] transition-colors duration-300">
                {dish.name}
              </h3>
              <p className="text-sm text-[#6a5f48] leading-relaxed mb-6">{dish.description}</p>

              <div className="flex items-center justify-between pt-4 border-t border-[#2e2416]">
                <span className="font-display text-lg text-[#c8a84b]">{dish.price}</span>
                <div className="w-6 h-px bg-[#c8a84b]/40 group-hover:w-12 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-block px-10 py-4 border border-[#c8a84b]/40 text-[#c8a84b] text-xs tracking-[0.25em] uppercase font-semibold hover:border-[#c8a84b] hover:bg-[#c8a84b]/5 transition-all duration-300"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  )
}
