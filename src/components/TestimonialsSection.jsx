import { useState, useEffect } from 'react'
import { CirclePlay, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const highlights = [
  {
    name: 'Vision — GTN College of Pharmacy',
    role: 'G.T.N. Group of Institutions, Dindigul',
    quote:
      'To promote practical wisdom tempered with an erudite futuristic attitude, preparing competent and ethical pharmacy professionals who contribute to healthcare excellence and societal well-being.',
  },
  {
    name: 'Mission — Academic & Clinical Excellence',
    role: 'B.Pharm (100 Seats) & D.Pharm (60 Seats)',
    quote:
      'To impart sound scientific principles, hands-on laboratory expertise, and patient-centered pharmaceutical care training through dedicated faculty mentorship and modern infrastructure.',
  },
  {
    name: '60+ Years of Educational Heritage',
    role: 'G.T. Narayanaswamy Naidu Charitable Trust (Est. 1963)',
    quote:
      'Building on over six decades of academic leadership across Arts & Science (NAAC A++), Engineering, Nursing, Naturopathy & Yoga, Law, and Agriculture, GTN Group proudly launches its inaugural Pharmacy batch in 2026–27.',
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % highlights.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent((c) => (c - 1 + highlights.length) % highlights.length)
  const next = () => setCurrent((c) => (c + 1) % highlights.length)

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background image */}
      <img
        src="https://gtnnursingcollege.ac.in/assets/img/banner/0S2A7788.JPG"
        alt="GTN Campus"
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          e.currentTarget.src = '/images/image_1.webp'
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Video tour */}
          <div className="flex flex-col items-center lg:items-start gap-6">
            <a
              href="https://youtu.be/QFEEwKysTGk"
              target="_blank"
              rel="noopener noreferrer"
              className="w-24 h-24 rounded-full border-4 border-white/50 flex items-center justify-center text-white hover:border-[#567A5A] hover:scale-110 transition-all duration-300"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              aria-label="Play GTN Campus Video Tour"
            >
              <CirclePlay size={48} className="text-white" />
            </a>
            <div className="text-center lg:text-left">
              <p className="text-white font-semibold text-lg">GTN Campus Video Tour</p>
              <p className="text-white/60 text-sm">Explore our Dindigul campus on YouTube</p>
            </div>
          </div>

          {/* Right: Vision & Heritage carousel */}
          <div className="relative">
            <div className="text-center lg:text-left mb-8">
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: 'rgba(86,122,90,0.40)', color: '#567A5A' }}
              >
                Vision &amp; Legacy
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-white"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Why GTN College of Pharmacy
              </h2>
            </div>

            {/* Card */}
            <div
              className="rounded-2xl p-6 sm:p-8 bg-white/10 backdrop-blur-sm border border-white/20"
              style={{ minHeight: '240px' }}
            >
              <Quote size={32} style={{ color: '#567A5A' }} className="mb-4 opacity-80" />
              <p className="text-white/90 leading-relaxed mb-6 text-sm sm:text-base">
                {highlights[current].quote}
              </p>
              <div>
                <p className="text-white font-semibold">{highlights[current].name}</p>
                <p className="text-white/60 text-sm">{highlights[current].role}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {highlights.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: i === current ? '#567A5A' : 'rgba(255,255,255,0.4)',
                      width: i === current ? '24px' : '8px',
                    }}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
