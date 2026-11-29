export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{ height: '550px' }}
            >
              <img
                src="https://www.gtnartscollege.ac.in/images/about/college-profile.jpg"
                alt="GTN College of Pharmacy Campus"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/images/image_8.webp'
                }}
              />
            </div>
            {/* Decorative accent */}
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full opacity-20"
              style={{ backgroundColor: '#567A5A' }}
            />
            <div
              className="absolute -top-4 -left-4 w-20 h-20 rounded-full opacity-20"
              style={{ backgroundColor: '#27442B' }}
            />
          </div>

          {/* Right: Content */}
          <div className="flex flex-col gap-6">
            <div>
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: '#9EBC82', color: '#27442B' }}
              >
                About Us
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight mb-4"
                style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}
              >
                Welcome to GTN College of Pharmacy
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4 border-l-4 border-[#567A5A] pl-4">
                Established under the prestigious <strong>G.T. Narayanaswamy Naidu Charitable Trust</strong> (est. 1963)
                and part of the renowned <strong>G.T.N. Group of Institutions</strong> in Dindigul, Tamil Nadu,
                GTN College of Pharmacy carries forward over six decades of academic excellence.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Launching our <strong>inaugural batch in 2026–27</strong> with <strong>B.Pharm (100 seats)</strong> and{' '}
                <strong>D.Pharm (60 seats)</strong>, we are committed to nurturing skilled, ethical, and compassionate
                pharmacy professionals through modern laboratories, clinical training, and dedicated mentorship.
              </p>
            </div>

            {/* Recognition logos */}
            <div className="flex flex-col gap-4">
              {[
                { label: 'Recognized by', sub: 'Government of Tamil Nadu', img: '/images/image_3.webp' },
                { label: 'Approved by', sub: 'Pharmacy Council of India (PCI), New Delhi', img: '/images/image.webp' },
                { label: 'Affiliated to', sub: 'The Tamil Nadu Dr. M.G.R. Medical University, Chennai', img: '/images/image_4.webp' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <img
                    src={item.img}
                    alt={item.sub}
                    className="h-12 w-auto object-contain flex-shrink-0"
                  />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{item.label}:</p>
                    <p className="text-sm font-semibold text-gray-800">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <a
                href="#leadership"
                className="inline-flex items-center px-6 py-3 rounded font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: '#27442B', color: '#fff' }}
              >
                Explore Trust &amp; Leadership
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
