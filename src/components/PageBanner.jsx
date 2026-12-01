import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageBanner({ title, subtitle, category, bgImage }) {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden" style={{ backgroundColor: '#27442B' }}>
      <img
        src={bgImage || 'https://www.gtnartscollege.ac.in/images/slides/slider-mainbg-002.jpg'}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-25"
        onError={(e) => {
          e.currentTarget.src = '/images/image_2.webp'
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-white/75 mb-4">
          <Link to="/" className="hover:text-[#567A5A] transition-colors">
            Home
          </Link>
          {category && (
            <>
              <ChevronRight size={14} />
              <span>{category}</span>
            </>
          )}
          <ChevronRight size={14} />
          <span style={{ color: '#CBE0B9' }} className="font-semibold">
            {title}
          </span>
        </div>
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/80 max-w-2xl text-base sm:text-lg leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
