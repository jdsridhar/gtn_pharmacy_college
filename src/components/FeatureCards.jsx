import { GraduationCap, Microscope, Library, House, ArrowRight } from 'lucide-react'

const cards = [
  {
    icon: GraduationCap,
    title: 'Expert Faculty Guidance',
    description: 'Learn from experienced pharmacists, researchers, and academicians dedicated to your growth.',
    href: '#about',
  },
  {
    icon: Microscope,
    title: 'Advanced Research Labs',
    description: 'State-of-the-art laboratories equipped with modern instruments for pharmaceutical research.',
    href: '#infrastructure',
  },
  {
    icon: Library,
    title: 'Accessible Digital Resources',
    description: 'Comprehensive library with thousands of journals, e-books, and research databases.',
    href: '#infrastructure',
  },
  {
    icon: House,
    title: 'Enriching Student Journey',
    description: 'A vibrant campus life with hostels, sports, cultural activities, and student clubs.',
    href: '#courses',
  },
]

export default function FeatureCards() {
  return (
    <section style={{ backgroundColor: '#27442B' }} className="relative pt-0 pb-16">
      {/* Cards overlap from hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-16 relative z-20">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <a
                key={card.title}
                href={card.href}
                className="group bg-white rounded-xl p-6 flex flex-col gap-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300 group-hover:bg-[#567A5A]"
                  style={{ backgroundColor: '#9EBC82' }}
                >
                  <Icon size={24} style={{ color: '#27442B' }} className="group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-base mb-2 group-hover:text-[#27442B] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{card.description}</p>
                </div>
                <div className="flex justify-center mt-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 group-hover:bg-[#567A5A]"
                    style={{ backgroundColor: '#9EBC82' }}
                  >
                    <ArrowRight size={16} className="text-white transition-colors" />
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
