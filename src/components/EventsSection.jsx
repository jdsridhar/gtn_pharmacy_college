import { MapPin, Calendar } from 'lucide-react'

const events = [
  {
    day: '01',
    month: 'AUG',
    year: '2026',
    title: 'Inaugural Batch Orientation 2026–27',
    location: 'GTN College of Pharmacy',
    description: 'Welcoming our first batch of B.Pharm (100 seats) and D.Pharm (60 seats) students to the GTN campus.',
  },
  {
    day: '15',
    month: 'JUN',
    year: '2026',
    title: 'Admissions Open for 2026–27 Academic Year',
    location: 'GTN College of Pharmacy Admissions Office',
    description: 'Applications invited for 4-Year B.Pharm and 2-Year D.Pharm programmes.',
  },
]

export default function EventsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Heading */}
          <div>
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
              style={{ backgroundColor: '#9EBC82', color: '#27442B' }}
            >
              Upcoming
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}
            >
              Events & Announcements
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Stay updated with the latest admissions, orientation, seminars, workshops, and announcements 
              from GTN College of Pharmacy.
            </p>
          </div>

          {/* Events list */}
          <div className="flex flex-col gap-4">
            {events.map((event, i) => (
              <div
                key={i}
                className="flex gap-4 p-4 border border-gray-100 rounded-xl hover:border-[#27442B]/30 hover:shadow-md transition-all duration-300"
              >
                {/* Date badge */}
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center text-white"
                  style={{ backgroundColor: '#27442B' }}
                >
                  <span className="text-xl font-bold leading-none">{event.day}</span>
                  <span className="text-xs font-medium mt-0.5" style={{ color: '#567A5A' }}>
                    {event.month}
                  </span>
                  <span className="text-xs opacity-70">{event.year}</span>
                </div>

                {/* Event info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 mb-1 truncate">{event.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                    <MapPin size={12} />
                    <span>{event.location}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{event.description}</p>
                </div>
              </div>
            ))}

            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
              style={{ color: '#27442B' }}
            >
              <Calendar size={16} />
              View All Events →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
