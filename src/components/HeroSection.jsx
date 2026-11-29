export default function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[500px] overflow-hidden">
      {/* Background image */}
      <img
        src="/images/hero_gtn_4.jpg"
        alt="GTN College of Pharmacy Campus"
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          e.currentTarget.src = '/images/image_2.webp'
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                style={{ fontFamily: 'Georgia, serif' }}>
              Shaping the Future of Pharmaceutical Care
            </h1>
            <p className="text-white/80 text-base sm:text-lg mb-8 max-w-lg">
              GTN College of Pharmacy welcomes its inaugural batch for 2026–27, offering B.Pharm (100 seats) 
              and D.Pharm (60 seats) with modern laboratories and clinical training.
            </p>
            <a
              href="#about"
              className="inline-flex items-center px-8 py-3 rounded font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: '#567A5A', color: '#ffffff' }}
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-white/50 animate-pulse" />
      </div>
    </section>
  )
}
