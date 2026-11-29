const facilities = [
  {
    title: 'Evergreen GTN Campus',
    subtitle: 'Old Karur Road, G.T.N. Nagar, Dindigul',
    image: 'https://www.gtnartscollege.ac.in/images/campus/01.jpg',
    fallback: '/images/image_2.webp',
  },
  {
    title: 'Central Library & Digital Hub',
    subtitle: 'Extensive pharmacy textbooks, journals & e-resources',
    image: 'https://images.unsplash.com/photo-1764173039323-04d1b1d85364?auto=format&fit=crop&w=1400&q=80',
    fallback: '/images/image_1.webp',
  },
  {
    title: 'Modern Laboratories',
    subtitle: 'Hands-on pharmaceutics, pharmacology & analysis labs',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=80',
    fallback: '/images/image_10.webp',
  },
  {
    title: 'Smart Classrooms',
    subtitle: 'Interactive audio-visual enabled lecture halls',
    image: 'https://gtnlawcollege.ac.in/assets/images/infrastructure/class-room.jpg',
    fallback: '/images/image_11.webp',
  },
  {
    title: 'Seminar & Conference Hall',
    subtitle: 'Dedicated venue for workshops and guest lectures',
    image: 'https://gtnlawcollege.ac.in/assets/images/infrastructure/seminar-room.jpg',
    fallback: '/images/image_7.webp',
  },
  {
    title: 'Hostel & Transport',
    subtitle: 'Safe residential facilities & fleet of college buses',
    image: 'https://gtnnursingcollege.ac.in/assets/img/banner/hostel.jpg',
    fallback: '/images/image_14.webp',
  },
]

export default function InfrastructureSection() {
  return (
    <section id="infrastructure" className="py-20" style={{ backgroundColor: '#9EBC82' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: '#9EBC82', color: '#27442B' }}
          >
            Campus &amp; Facilities
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}
          >
            World-Class Infrastructure
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            Explore the shared facilities and modern academic infrastructure across the G.T.N. Group of Institutions campus in Dindigul.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((item) => (
            <div
              key={item.title}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-56 overflow-hidden relative bg-[#27442B]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = item.fallback
                  }}
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-1" style={{ color: '#27442B' }}>
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
